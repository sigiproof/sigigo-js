import type { CaptureHealthFaultReason, SubmitEventRequest, SubmitEventResponse } from "@sigigo/schemas";
import type { IndustryPresetId } from "./presets.js";
export type EmitFailurePolicy = "fail_open" | "fail_closed";
export type { CaptureHealthFaultReason, IndustryPresetId };
export interface SigigoClientOptions {
    /** API key in `keyId.secret` form (Bearer). */
    apiKey: string;
    /** API origin, e.g. `https://eu-api.sigigo.com` or `http://localhost:3000`. */
    baseUrl: string;
    /** Optional tenant hint for idempotency / metadata (API auth still uses the key). */
    tenantId?: string;
    /** Optional system id for capture-health snapshots (Epic 7.29). */
    systemId?: string;
    /**
     * Sovereignty profile id — stamped on metadata when set.
     * When omitted and `industryPreset` is set, defaults to the preset's profile
     * (usually `eu_high_risk_ai`).
     */
    sovereigntyProfile?: string;
    /**
     * Industry preset — applies sovereignty + completion policy + ai_act defaults
     * (Epic 7.27). Explicit options above always win.
     */
    industryPreset?: IndustryPresetId;
    /**
     * Behavior when emit cannot reach the API after retries.
     * Industry high-risk presets default to `fail_closed`.
     */
    emitFailurePolicy?: EmitFailurePolicy;
    /** Max buffered events before flush is forced. Default 32. */
    maxBufferSize?: number;
    /** Injectible fetch for tests. */
    fetch?: typeof globalThis.fetch;
    /** Clock override for tests. */
    now?: () => Date;
}
export interface StartSessionInput {
    systemId: string;
    sessionId: string;
    /** Defaults to `sessionId`. */
    completionKey?: string;
    decisionId?: string;
    policyId?: string;
    actor?: SubmitEventRequest["actor"];
}
export interface CaptureHealth {
    enabled: boolean;
    lastSuccessfulEmitAt: string | null;
    pendingBufferDepth: number;
    lastError: string | null;
    emitFailurePolicy: EmitFailurePolicy;
}
export interface CaptureHealthReportResult {
    ok: boolean;
    statusCode?: number;
    error?: string;
}
export interface EmitResult {
    response: SubmitEventResponse;
    canonicalHash: string;
}
export type { SubmitEventRequest, SubmitEventResponse };
//# sourceMappingURL=types.d.ts.map