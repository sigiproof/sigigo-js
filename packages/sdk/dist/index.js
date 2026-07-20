export { SIGIGO_SDK_VERSION, SigigoClient, SigigoEmitError } from "./client.js";
export { AiActEvent } from "./ai-act-events.js";
export { SigigoSession } from "./session.js";
export { canonicalizeJson, buildCanonicalEventPayload, } from "./canonicalize.js";
export { sha256Canonical, sha256Utf8 } from "./hash.js";
export { EU_HIGH_RISK_AI, EU_STRICT, GLOBAL_STANDARD, INDUSTRY_PRESETS, SOVEREIGNTY_PROFILES, resolveClientPresetDefaults, resolveIndustryPreset, resolveSovereigntyProfile, } from "./presets.js";
/** @deprecated Use SigigoEmitError — kept briefly for stub callers. */
export class SigigoNotImplementedError extends Error {
    constructor(feature = "Sigigo SDK") {
        super(`${feature} stub API was removed in 0.1.0 — use SigigoClient / AiActEvent`);
        this.name = "SigigoNotImplementedError";
    }
}
//# sourceMappingURL=index.js.map