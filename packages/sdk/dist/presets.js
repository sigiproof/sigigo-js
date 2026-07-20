export const EU_HIGH_RISK_AI = {
    id: "eu_high_risk_ai",
    retentionDays: 180,
    privacyMode: "commitment",
    anchorPolicy: "disabled",
    emitFailurePolicy: "fail_closed",
};
export const EU_STRICT = {
    id: "eu_strict",
    retentionDays: 2555,
    privacyMode: "commitment",
    anchorPolicy: "disabled",
    emitFailurePolicy: "fail_closed",
};
export const GLOBAL_STANDARD = {
    id: "global_standard",
    retentionDays: 90,
    privacyMode: "standard",
    anchorPolicy: "disabled",
    emitFailurePolicy: "fail_open",
};
export const SOVEREIGNTY_PROFILES = {
    eu_high_risk_ai: EU_HIGH_RISK_AI,
    eu_strict: EU_STRICT,
    global_standard: GLOBAL_STANDARD,
};
const INFERENCE_CHAIN = [
    "ai_act.inference_started",
    "ai_act.input_received",
    "ai_act.output_generated",
    "ai_act.inference_completed",
];
export const INDUSTRY_PRESETS = {
    financial_services: {
        id: "financial_services",
        policyId: "industry.financial_services",
        label: "Financial services",
        sovereigntyProfileId: "eu_high_risk_ai",
        emitFailurePolicy: "fail_closed",
        defaultMetadata: {
            regime: "eu_ai_act",
            annex_iii_category: "credit_scoring",
        },
        requiredSteps: [...INFERENCE_CHAIN],
        optionalSteps: [
            "ai_act.human_review_requested",
            "ai_act.human_review_completed",
            "ai_act.action_executed",
        ],
    },
    hiring: {
        id: "hiring",
        policyId: "industry.hiring",
        label: "Hiring & employment",
        sovereigntyProfileId: "eu_high_risk_ai",
        emitFailurePolicy: "fail_closed",
        defaultMetadata: {
            regime: "eu_ai_act",
            annex_iii_category: "employment",
        },
        requiredSteps: [...INFERENCE_CHAIN],
        optionalSteps: [
            "ai_act.human_review_requested",
            "ai_act.human_review_completed",
            "ai_act.action_executed",
        ],
    },
    healthcare: {
        id: "healthcare",
        policyId: "industry.healthcare",
        label: "Healthcare",
        sovereigntyProfileId: "eu_high_risk_ai",
        emitFailurePolicy: "fail_closed",
        defaultMetadata: {
            regime: "eu_ai_act",
            annex_iii_category: "medical_device_adjacent",
        },
        requiredSteps: [...INFERENCE_CHAIN],
        optionalSteps: [
            "ai_act.human_review_requested",
            "ai_act.human_review_completed",
            "ai_act.action_executed",
        ],
    },
};
export function resolveIndustryPreset(id) {
    return INDUSTRY_PRESETS[id];
}
export function resolveSovereigntyProfile(id) {
    return SOVEREIGNTY_PROFILES[id];
}
/**
 * Compose industry + sovereignty options into effective client defaults.
 * Explicit caller options always win over preset defaults.
 */
export function resolveClientPresetDefaults(options) {
    const industry = options.industryPreset !== undefined
        ? resolveIndustryPreset(options.industryPreset)
        : undefined;
    const sovereigntyProfileId = options.sovereigntyProfile ?? industry?.sovereigntyProfileId;
    const sovereignty = sovereigntyProfileId
        ? resolveSovereigntyProfile(sovereigntyProfileId)
        : undefined;
    const emitFailurePolicy = options.emitFailurePolicy ??
        industry?.emitFailurePolicy ??
        sovereignty?.emitFailurePolicy ??
        "fail_closed";
    const defaultMetadata = {};
    if (industry) {
        defaultMetadata.regime = industry.defaultMetadata.regime;
        defaultMetadata.annex_iii_category =
            industry.defaultMetadata.annex_iii_category;
        defaultMetadata.policy_id = industry.policyId;
    }
    return {
        ...(industry !== undefined ? { industryPreset: industry } : {}),
        ...(sovereigntyProfileId !== undefined
            ? { sovereigntyProfileId }
            : {}),
        emitFailurePolicy,
        ...(industry !== undefined ? { policyId: industry.policyId } : {}),
        defaultMetadata,
    };
}
//# sourceMappingURL=presets.js.map