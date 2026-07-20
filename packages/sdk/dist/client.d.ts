import { type SubmitEventRequest } from "@sigigo/schemas";
import { type IndustryPreset } from "./presets.js";
import { SigigoSession } from "./session.js";
import type { CaptureHealth, CaptureHealthFaultReason, CaptureHealthReportResult, EmitResult, SigigoClientOptions, StartSessionInput } from "./types.js";
export declare const SIGIGO_SDK_VERSION = "0.1.0";
export declare class SigigoEmitError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
export declare class SigigoClient {
    private readonly apiKey;
    private readonly baseUrl;
    private readonly tenantId;
    private readonly systemId;
    private readonly sovereigntyProfile;
    private readonly industryPresetId;
    private readonly industryPreset;
    private readonly defaultPolicyId;
    private readonly presetDefaultMetadata;
    private readonly emitFailurePolicy;
    private readonly maxBufferSize;
    private readonly fetchImpl;
    private readonly now;
    private buffer;
    private lastSuccessfulEmitAt;
    private lastError;
    private enabled;
    private reportingHealth;
    constructor(options: SigigoClientOptions);
    /** Process-wide singleton for wrappers that share one client. */
    static init(options: SigigoClientOptions): SigigoClient;
    static getDefault(): SigigoClient;
    /** Test helper — clear process singleton. */
    static resetDefault(): void;
    /** Resolved industry preset, if configured. */
    getIndustryPreset(): IndustryPreset | undefined;
    /**
     * Default completion policy id from the industry preset.
     * Used by L2 wrappers when `policyId` is not passed explicitly.
     */
    getDefaultPolicyId(): string | undefined;
    startSession(input: StartSessionInput): SigigoSession;
    /** Hash sensitive payload for commitments / `input_hash` / `output_hash`. */
    commitment(value: unknown): string;
    getCaptureHealth(): CaptureHealth;
    /** Soft-disable capture (ops / feature flag). Flushing still drains buffer. */
    setEnabled(enabled: boolean): void;
    /**
     * Epic 7.29 — POST /v1/capture-health/heartbeat (flush ack / periodic health).
     * Best-effort: never throws into the caller.
     */
    reportHeartbeat(): Promise<CaptureHealthReportResult>;
    /**
     * Epic 7.29 — POST /v1/capture-health/fault.
     * Required for fail_open high-risk overrides; also used when SDK is disabled.
     * Best-effort: never throws into the caller.
     */
    reportFault(reason: CaptureHealthFaultReason, detail?: string): Promise<CaptureHealthReportResult>;
    emit(event: SubmitEventRequest): Promise<EmitResult>;
    /** Retry buffered events after a transient failure. */
    flush(): Promise<{
        sent: number;
        failed: number;
    }>;
    private prepareEvent;
    private buildIdempotencyKey;
    private postEvent;
    private handleEmitFailure;
    private healthPayload;
    private postCaptureHealth;
    private isAuthFailure;
}
//# sourceMappingURL=client.d.ts.map