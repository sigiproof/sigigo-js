import { z } from "zod";
import { submitEventRequestSchema, } from "./submit-event.js";
/**
 * EU AI Act evidence event catalog (`ai_act.*`).
 * Maps to Article 12 automatic logging for high-risk systems, plus
 * oversight / incident / transparency helpers. Integrity (signatures,
 * offline verify) is a Sigigo product capability — not an Art. 12 mandate.
 *
 * @see docs-internal/foundation/15-eu-ai-act-analysis.md
 */
export const AI_ACT_EVENT_TYPE = "ai_act";
export const AI_ACT_REGIME = "eu_ai_act";
export const aiActInferenceActions = [
    "ai_act.system_deployed",
    "ai_act.system_decommissioned",
    "ai_act.substantial_modification",
    "ai_act.inference_started",
    "ai_act.input_received",
    "ai_act.context_retrieved",
    "ai_act.output_generated",
    "ai_act.action_executed",
    "ai_act.inference_completed",
];
export const aiActOversightActions = [
    "ai_act.oversight_assigned",
    "ai_act.human_review_requested",
    "ai_act.human_review_completed",
    "ai_act.human_override",
    "ai_act.use_suspended",
];
export const aiActMonitoringActions = [
    "ai_act.operation_monitored",
    "ai_act.risk_signal_detected",
    "ai_act.post_market_review",
    "ai_act.serious_incident_reported",
    "ai_act.transparency_disclosure",
    "ai_act.explanation_provided",
    "ai_act.fria_completed",
];
export const aiActBiometricActions = [
    "ai_act.biometric_use_started",
    "ai_act.biometric_use_ended",
    "ai_act.biometric_reference_db",
    "ai_act.biometric_match_input",
    "ai_act.biometric_verification",
];
export const aiActActions = [
    ...aiActInferenceActions,
    ...aiActOversightActions,
    ...aiActMonitoringActions,
    ...aiActBiometricActions,
];
export const aiActActionSchema = z.enum(aiActActions);
export const humanReviewDecisionSchema = z.enum([
    "approved",
    "rejected",
    "modified",
]);
/** Preferred metadata keys for Art. 12 / completion linking. */
export const aiActMetadataBaseSchema = z
    .object({
    regime: z.literal(AI_ACT_REGIME).default(AI_ACT_REGIME),
    evidence_type: z.literal(AI_ACT_EVENT_TYPE).default(AI_ACT_EVENT_TYPE),
    system_id: z.string().min(1).optional(),
    session_id: z.string().min(1).optional(),
    decision_id: z.string().min(1).optional(),
    completion_key: z.string().min(1).optional(),
    step: aiActActionSchema.optional(),
    policy_id: z.string().min(1).optional(),
    annex_iii_category: z.string().min(1).optional(),
    gpai_model_id: z.string().min(1).optional(),
    gpai_model_version: z.string().min(1).optional(),
    gpai_provider: z.string().min(1).optional(),
    deployer_id: z.string().min(1).optional(),
    provider_id: z.string().min(1).optional(),
    input_ref: z.string().min(1).optional(),
    input_hash: z.string().min(1).optional(),
    output_hash: z.string().min(1).optional(),
    status: z.string().min(1).optional(),
    latency_ms: z.number().int().nonnegative().optional(),
    overseer_id: z.string().min(1).optional(),
    decision: humanReviewDecisionSchema.optional(),
    integration_layer: z.string().min(1).optional(),
    capture_mode: z.enum(["capture", "certify_only"]).optional(),
    idempotency_key: z.string().min(1).optional(),
})
    .passthrough();
export const aiActSubmitEventSchema = submitEventRequestSchema.extend({
    event_type: z.literal(AI_ACT_EVENT_TYPE),
    action: aiActActionSchema,
    metadata: aiActMetadataBaseSchema.optional(),
});
export function isAiActAction(action) {
    return aiActActions.includes(action);
}
/**
 * Build a `POST /v1/events` body for an `ai_act.*` action.
 * Sets `event_type: "ai_act"` and stamps regime / step metadata.
 */
export function buildAiActSubmitEvent(input) {
    const timestamp = input.timestamp ?? new Date().toISOString();
    const metadataIn = input.metadata ?? {};
    const metadata = aiActMetadataBaseSchema.parse({
        ...metadataIn,
        regime: AI_ACT_REGIME,
        evidence_type: AI_ACT_EVENT_TYPE,
        step: metadataIn.step ?? input.action,
    });
    const event = {
        event_type: AI_ACT_EVENT_TYPE,
        action: input.action,
        timestamp,
        metadata,
    };
    if (input.actor !== undefined) {
        event.actor = input.actor;
    }
    if (input.resource !== undefined) {
        event.resource = input.resource;
    }
    return aiActSubmitEventSchema.parse(event);
}
//# sourceMappingURL=ai-act.js.map