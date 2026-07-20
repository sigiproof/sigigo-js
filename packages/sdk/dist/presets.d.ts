import type { EmitFailurePolicy } from "./types.js";
/** Client option ids — keep short for `industryPreset: "financial_services"`. */
export type IndustryPresetId = "financial_services" | "hiring" | "healthcare";
export type SovereigntyProfileId = "eu_high_risk_ai" | "eu_strict" | "global_standard";
export type PrivacyMode = "standard" | "commitment";
export type AnchorPolicy = "disabled" | "public_chain" | "private_witness" | "rfc3161_tsa";
/**
 * Bundled sovereignty profile (Epic 7.4 starter on the client).
 * Server tenant retention enforcement remains Epic 7.16.
 */
export interface SovereigntyProfile {
    id: SovereigntyProfileId;
    retentionDays: number;
    privacyMode: PrivacyMode;
    /** Default for EU high-risk: off — crypto + transparency log first. */
    anchorPolicy: AnchorPolicy;
    emitFailurePolicy: EmitFailurePolicy;
}
/**
 * Industry preset — composes sovereignty + completion policy + ai_act defaults.
 * Epic 7.27.
 */
export interface IndustryPreset {
    id: IndustryPresetId;
    /** Completion / pack policy id (`industry.*`). */
    policyId: string;
    label: string;
    sovereigntyProfileId: SovereigntyProfileId;
    emitFailurePolicy: EmitFailurePolicy;
    /** Metadata stamped when unset on emit. */
    defaultMetadata: {
        regime: "eu_ai_act";
        annex_iii_category: string;
    };
    /**
     * Core inference chain for completion (aligns with high_risk_inference_v1).
     * Industry extras (human_review, action_executed) are optionalSteps.
     */
    requiredSteps: string[];
    /** Recommended oversight / decision steps for this vertical. */
    optionalSteps: string[];
}
export declare const EU_HIGH_RISK_AI: SovereigntyProfile;
export declare const EU_STRICT: SovereigntyProfile;
export declare const GLOBAL_STANDARD: SovereigntyProfile;
export declare const SOVEREIGNTY_PROFILES: Record<SovereigntyProfileId, SovereigntyProfile>;
export declare const INDUSTRY_PRESETS: Record<IndustryPresetId, IndustryPreset>;
export declare function resolveIndustryPreset(id: IndustryPresetId): IndustryPreset;
export declare function resolveSovereigntyProfile(id: string): SovereigntyProfile | undefined;
/** Resolved client defaults after applying an industry preset. */
export interface ResolvedPresetDefaults {
    industryPreset?: IndustryPreset;
    sovereigntyProfileId?: string;
    emitFailurePolicy: EmitFailurePolicy;
    policyId?: string;
    defaultMetadata: Record<string, unknown>;
}
/**
 * Compose industry + sovereignty options into effective client defaults.
 * Explicit caller options always win over preset defaults.
 */
export declare function resolveClientPresetDefaults(options: {
    industryPreset?: IndustryPresetId;
    sovereigntyProfile?: string;
    emitFailurePolicy?: EmitFailurePolicy;
}): ResolvedPresetDefaults;
//# sourceMappingURL=presets.d.ts.map