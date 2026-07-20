import { submitEventResponseSchema, } from "@sigigo/schemas";
import { buildCanonicalEventPayload } from "./canonicalize.js";
import { sha256Canonical, sha256Utf8 } from "./hash.js";
import { resolveClientPresetDefaults, } from "./presets.js";
import { SigigoSession } from "./session.js";
export const SIGIGO_SDK_VERSION = "0.1.0";
export class SigigoEmitError extends Error {
    cause;
    constructor(message, cause) {
        super(message);
        this.cause = cause;
        this.name = "SigigoEmitError";
    }
}
let defaultClient;
export class SigigoClient {
    apiKey;
    baseUrl;
    tenantId;
    systemId;
    sovereigntyProfile;
    industryPresetId;
    industryPreset;
    defaultPolicyId;
    presetDefaultMetadata;
    emitFailurePolicy;
    maxBufferSize;
    fetchImpl;
    now;
    buffer = [];
    lastSuccessfulEmitAt = null;
    lastError = null;
    enabled = true;
    reportingHealth = false;
    constructor(options) {
        if (!options.apiKey) {
            throw new Error("SigigoClient requires apiKey");
        }
        if (!options.baseUrl) {
            throw new Error("SigigoClient requires baseUrl");
        }
        const resolved = resolveClientPresetDefaults({
            ...(options.industryPreset !== undefined
                ? { industryPreset: options.industryPreset }
                : {}),
            ...(options.sovereigntyProfile !== undefined
                ? { sovereigntyProfile: options.sovereigntyProfile }
                : {}),
            ...(options.emitFailurePolicy !== undefined
                ? { emitFailurePolicy: options.emitFailurePolicy }
                : {}),
        });
        this.apiKey = options.apiKey;
        this.baseUrl = options.baseUrl.replace(/\/$/, "");
        this.tenantId = options.tenantId;
        this.systemId = options.systemId;
        this.industryPresetId = options.industryPreset;
        this.industryPreset = resolved.industryPreset;
        this.sovereigntyProfile = resolved.sovereigntyProfileId;
        this.defaultPolicyId = resolved.policyId;
        this.presetDefaultMetadata = resolved.defaultMetadata;
        this.emitFailurePolicy = resolved.emitFailurePolicy;
        this.maxBufferSize = options.maxBufferSize ?? 32;
        this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis);
        this.now = options.now ?? (() => new Date());
    }
    /** Process-wide singleton for wrappers that share one client. */
    static init(options) {
        defaultClient = new SigigoClient(options);
        return defaultClient;
    }
    static getDefault() {
        if (!defaultClient) {
            throw new Error("SigigoClient.init() has not been called");
        }
        return defaultClient;
    }
    /** Test helper — clear process singleton. */
    static resetDefault() {
        defaultClient = undefined;
    }
    /** Resolved industry preset, if configured. */
    getIndustryPreset() {
        return this.industryPreset;
    }
    /**
     * Default completion policy id from the industry preset.
     * Used by L2 wrappers when `policyId` is not passed explicitly.
     */
    getDefaultPolicyId() {
        return this.defaultPolicyId;
    }
    startSession(input) {
        const withPolicy = { ...input };
        if (withPolicy.policyId === undefined && this.defaultPolicyId !== undefined) {
            withPolicy.policyId = this.defaultPolicyId;
        }
        return new SigigoSession({ emit: (event) => this.emit(event) }, withPolicy);
    }
    /** Hash sensitive payload for commitments / `input_hash` / `output_hash`. */
    commitment(value) {
        return sha256Canonical(value);
    }
    getCaptureHealth() {
        return {
            enabled: this.enabled,
            lastSuccessfulEmitAt: this.lastSuccessfulEmitAt,
            pendingBufferDepth: this.buffer.length,
            lastError: this.lastError,
            emitFailurePolicy: this.emitFailurePolicy,
        };
    }
    /** Soft-disable capture (ops / feature flag). Flushing still drains buffer. */
    setEnabled(enabled) {
        this.enabled = enabled;
        if (!enabled) {
            void this.reportFault("sdk_disabled", "Sigigo SDK capture is disabled");
        }
    }
    /**
     * Epic 7.29 — POST /v1/capture-health/heartbeat (flush ack / periodic health).
     * Best-effort: never throws into the caller.
     */
    async reportHeartbeat() {
        return this.postCaptureHealth("/v1/capture-health/heartbeat", {
            ...this.healthPayload(),
        });
    }
    /**
     * Epic 7.29 — POST /v1/capture-health/fault.
     * Required for fail_open high-risk overrides; also used when SDK is disabled.
     * Best-effort: never throws into the caller.
     */
    async reportFault(reason, detail) {
        return this.postCaptureHealth("/v1/capture-health/fault", {
            ...this.healthPayload(),
            fault_reason: reason,
            ...(detail !== undefined ? { fault_detail: detail } : {}),
        });
    }
    async emit(event) {
        if (!this.enabled) {
            const error = new SigigoEmitError("Sigigo SDK capture is disabled");
            void this.reportFault("sdk_disabled", error.message);
            return this.handleEmitFailure(error, "sdk_disabled");
        }
        const prepared = this.prepareEvent(event);
        try {
            const response = await this.postEvent(prepared);
            this.lastSuccessfulEmitAt = this.now().toISOString();
            this.lastError = null;
            return {
                response,
                canonicalHash: sha256Utf8(buildCanonicalEventPayload(prepared)),
            };
        }
        catch (err) {
            this.buffer.push(prepared);
            let bufferExhausted = false;
            if (this.buffer.length > this.maxBufferSize) {
                this.buffer.shift();
                bufferExhausted = true;
            }
            const reason = this.isAuthFailure(err)
                ? "auth_failure"
                : bufferExhausted
                    ? "buffer_exhausted"
                    : "emit_failing";
            return this.handleEmitFailure(err, reason);
        }
    }
    /** Retry buffered events after a transient failure. */
    async flush() {
        const pending = [...this.buffer];
        this.buffer = [];
        let sent = 0;
        let failed = 0;
        for (const event of pending) {
            try {
                await this.postEvent(event);
                this.lastSuccessfulEmitAt = this.now().toISOString();
                this.lastError = null;
                sent += 1;
            }
            catch (err) {
                failed += 1;
                this.lastError = err instanceof Error ? err.message : String(err);
                this.buffer.push(event);
            }
        }
        if (failed > 0) {
            void this.reportFault("flush_failing", `flush failed for ${failed} buffered event(s)`);
        }
        else if (sent > 0) {
            void this.reportHeartbeat();
        }
        return { sent, failed };
    }
    prepareEvent(event) {
        const metadata = { ...(event.metadata ?? {}) };
        if (this.tenantId !== undefined && metadata.tenant_id === undefined) {
            metadata.tenant_id = this.tenantId;
        }
        if (this.sovereigntyProfile !== undefined &&
            metadata.sovereignty_profile === undefined) {
            metadata.sovereignty_profile = this.sovereigntyProfile;
        }
        if (this.industryPresetId !== undefined &&
            metadata.industry_preset === undefined) {
            metadata.industry_preset = this.industryPresetId;
        }
        for (const [key, value] of Object.entries(this.presetDefaultMetadata)) {
            if (metadata[key] === undefined) {
                metadata[key] = value;
            }
        }
        if (metadata.integration_layer === undefined) {
            metadata.integration_layer = "sdk";
        }
        if (metadata.capture_mode === undefined) {
            metadata.capture_mode = "capture";
        }
        if (metadata.sdk_version === undefined) {
            metadata.sdk_version = SIGIGO_SDK_VERSION;
        }
        if (metadata.idempotency_key === undefined) {
            metadata.idempotency_key = this.buildIdempotencyKey(event, metadata);
        }
        return {
            ...event,
            timestamp: event.timestamp || this.now().toISOString(),
            metadata,
        };
    }
    buildIdempotencyKey(event, metadata) {
        return sha256Utf8([
            this.tenantId ?? "",
            String(metadata.session_id ?? ""),
            String(metadata.completion_key ?? ""),
            event.action,
            String(metadata.step ?? event.action),
            String(metadata.integration_layer ?? "sdk"),
            event.timestamp,
        ].join("|"));
    }
    async postEvent(event) {
        const url = `${this.baseUrl}/v1/events`;
        const response = await this.fetchImpl(url, {
            method: "POST",
            headers: {
                "content-type": "application/json",
                authorization: `Bearer ${this.apiKey}`,
                "idempotency-key": String(event.metadata?.idempotency_key ?? ""),
                "user-agent": `sigigo-sdk/${SIGIGO_SDK_VERSION}`,
            },
            body: JSON.stringify(event),
        });
        if (!response.ok) {
            const body = await response.text().catch(() => "");
            throw new SigigoEmitError(`Emit failed with HTTP ${response.status}: ${body}`);
        }
        const json = await response.json();
        return submitEventResponseSchema.parse(json);
    }
    async handleEmitFailure(err, reason = "emit_failing") {
        const message = err instanceof Error ? err.message : String(err);
        this.lastError = message;
        // Always report faults for ops visibility; mandatory for fail_open (7.28).
        if (reason !== "sdk_disabled") {
            void this.reportFault(reason, message);
        }
        if (this.emitFailurePolicy === "fail_closed") {
            throw err instanceof SigigoEmitError
                ? err
                : new SigigoEmitError(message, err);
        }
        // fail_open — return a synthetic receipt so callers can continue
        return {
            response: {
                event_id: `local_buffered_${this.now().getTime()}`,
                status: "received",
                received_at: this.now().toISOString(),
                receipt: { canonical_hash_pending: true },
            },
            canonicalHash: "sha256:pending",
        };
    }
    healthPayload() {
        const payload = {
            enabled: this.enabled,
            last_successful_emit_at: this.lastSuccessfulEmitAt,
            pending_buffer_depth: this.buffer.length,
            last_error: this.lastError,
            emit_failure_policy: this.emitFailurePolicy,
            sdk_version: SIGIGO_SDK_VERSION,
        };
        if (this.systemId !== undefined) {
            payload.system_id = this.systemId;
        }
        return payload;
    }
    async postCaptureHealth(path, body) {
        if (this.reportingHealth) {
            return { ok: false, error: "nested health report skipped" };
        }
        this.reportingHealth = true;
        try {
            const response = await this.fetchImpl(`${this.baseUrl}${path}`, {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    authorization: `Bearer ${this.apiKey}`,
                    "user-agent": `sigigo-sdk/${SIGIGO_SDK_VERSION}`,
                },
                body: JSON.stringify(body),
            });
            if (!response.ok) {
                return {
                    ok: false,
                    statusCode: response.status,
                    error: `HTTP ${response.status}`,
                };
            }
            return { ok: true, statusCode: response.status };
        }
        catch (err) {
            return {
                ok: false,
                error: err instanceof Error ? err.message : String(err),
            };
        }
        finally {
            this.reportingHealth = false;
        }
    }
    isAuthFailure(err) {
        const message = err instanceof Error ? err.message : String(err);
        return /HTTP 401|HTTP 403|Unauthorized|Forbidden/i.test(message);
    }
}
//# sourceMappingURL=client.js.map