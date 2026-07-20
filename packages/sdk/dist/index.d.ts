export { SIGIGO_SDK_VERSION, SigigoClient, SigigoEmitError } from "./client.js";
export { AiActEvent, type AiActEventFields } from "./ai-act-events.js";
export { SigigoSession } from "./session.js";
export { canonicalizeJson, buildCanonicalEventPayload, } from "./canonicalize.js";
export { sha256Canonical, sha256Utf8 } from "./hash.js";
export { EU_HIGH_RISK_AI, EU_STRICT, GLOBAL_STANDARD, INDUSTRY_PRESETS, SOVEREIGNTY_PROFILES, resolveClientPresetDefaults, resolveIndustryPreset, resolveSovereigntyProfile, type AnchorPolicy, type IndustryPreset, type IndustryPresetId, type PrivacyMode, type ResolvedPresetDefaults, type SovereigntyProfile, type SovereigntyProfileId, } from "./presets.js";
export type { CaptureHealth, CaptureHealthFaultReason, CaptureHealthReportResult, EmitFailurePolicy, EmitResult, SigigoClientOptions, StartSessionInput, SubmitEventRequest, SubmitEventResponse, } from "./types.js";
/** @deprecated Use SigigoEmitError — kept briefly for stub callers. */
export declare class SigigoNotImplementedError extends Error {
    constructor(feature?: string);
}
//# sourceMappingURL=index.d.ts.map