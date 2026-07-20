import { z } from "zod";
import { submitEventActorSchema, submitEventResourceSchema, type SubmitEventRequest } from "./submit-event.js";
/**
 * EU AI Act evidence event catalog (`ai_act.*`).
 * Maps to Article 12 automatic logging for high-risk systems, plus
 * oversight / incident / transparency helpers. Integrity (signatures,
 * offline verify) is a Sigigo product capability — not an Art. 12 mandate.
 *
 * @see docs-internal/foundation/15-eu-ai-act-analysis.md
 */
export declare const AI_ACT_EVENT_TYPE: "ai_act";
export declare const AI_ACT_REGIME: "eu_ai_act";
export declare const aiActInferenceActions: readonly ["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed"];
export declare const aiActOversightActions: readonly ["ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended"];
export declare const aiActMonitoringActions: readonly ["ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed"];
export declare const aiActBiometricActions: readonly ["ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"];
export declare const aiActActions: readonly ["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"];
export type AiActAction = (typeof aiActActions)[number];
export declare const aiActActionSchema: z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>;
export declare const humanReviewDecisionSchema: z.ZodEnum<["approved", "rejected", "modified"]>;
export type HumanReviewDecision = z.infer<typeof humanReviewDecisionSchema>;
/** Preferred metadata keys for Art. 12 / completion linking. */
export declare const aiActMetadataBaseSchema: z.ZodObject<{
    regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
    evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
    system_id: z.ZodOptional<z.ZodString>;
    session_id: z.ZodOptional<z.ZodString>;
    decision_id: z.ZodOptional<z.ZodString>;
    completion_key: z.ZodOptional<z.ZodString>;
    step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
    policy_id: z.ZodOptional<z.ZodString>;
    annex_iii_category: z.ZodOptional<z.ZodString>;
    gpai_model_id: z.ZodOptional<z.ZodString>;
    gpai_model_version: z.ZodOptional<z.ZodString>;
    gpai_provider: z.ZodOptional<z.ZodString>;
    deployer_id: z.ZodOptional<z.ZodString>;
    provider_id: z.ZodOptional<z.ZodString>;
    input_ref: z.ZodOptional<z.ZodString>;
    input_hash: z.ZodOptional<z.ZodString>;
    output_hash: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    latency_ms: z.ZodOptional<z.ZodNumber>;
    overseer_id: z.ZodOptional<z.ZodString>;
    decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
    integration_layer: z.ZodOptional<z.ZodString>;
    capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
    idempotency_key: z.ZodOptional<z.ZodString>;
}, "passthrough", z.ZodTypeAny, z.objectOutputType<{
    regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
    evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
    system_id: z.ZodOptional<z.ZodString>;
    session_id: z.ZodOptional<z.ZodString>;
    decision_id: z.ZodOptional<z.ZodString>;
    completion_key: z.ZodOptional<z.ZodString>;
    step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
    policy_id: z.ZodOptional<z.ZodString>;
    annex_iii_category: z.ZodOptional<z.ZodString>;
    gpai_model_id: z.ZodOptional<z.ZodString>;
    gpai_model_version: z.ZodOptional<z.ZodString>;
    gpai_provider: z.ZodOptional<z.ZodString>;
    deployer_id: z.ZodOptional<z.ZodString>;
    provider_id: z.ZodOptional<z.ZodString>;
    input_ref: z.ZodOptional<z.ZodString>;
    input_hash: z.ZodOptional<z.ZodString>;
    output_hash: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    latency_ms: z.ZodOptional<z.ZodNumber>;
    overseer_id: z.ZodOptional<z.ZodString>;
    decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
    integration_layer: z.ZodOptional<z.ZodString>;
    capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
    idempotency_key: z.ZodOptional<z.ZodString>;
}, z.ZodTypeAny, "passthrough">, z.objectInputType<{
    regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
    evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
    system_id: z.ZodOptional<z.ZodString>;
    session_id: z.ZodOptional<z.ZodString>;
    decision_id: z.ZodOptional<z.ZodString>;
    completion_key: z.ZodOptional<z.ZodString>;
    step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
    policy_id: z.ZodOptional<z.ZodString>;
    annex_iii_category: z.ZodOptional<z.ZodString>;
    gpai_model_id: z.ZodOptional<z.ZodString>;
    gpai_model_version: z.ZodOptional<z.ZodString>;
    gpai_provider: z.ZodOptional<z.ZodString>;
    deployer_id: z.ZodOptional<z.ZodString>;
    provider_id: z.ZodOptional<z.ZodString>;
    input_ref: z.ZodOptional<z.ZodString>;
    input_hash: z.ZodOptional<z.ZodString>;
    output_hash: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodString>;
    latency_ms: z.ZodOptional<z.ZodNumber>;
    overseer_id: z.ZodOptional<z.ZodString>;
    decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
    integration_layer: z.ZodOptional<z.ZodString>;
    capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
    idempotency_key: z.ZodOptional<z.ZodString>;
}, z.ZodTypeAny, "passthrough">>;
export type AiActMetadata = z.infer<typeof aiActMetadataBaseSchema>;
export declare const aiActSubmitEventSchema: z.ZodObject<{
    actor: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["user", "system", "admin", "service"]>;
        email: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    }, {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    }>>;
    resource: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: string;
    }, {
        id: string;
        type: string;
    }>>;
    timestamp: z.ZodString;
} & {
    event_type: z.ZodLiteral<"ai_act">;
    action: z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>;
    metadata: z.ZodOptional<z.ZodObject<{
        regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
        evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
        system_id: z.ZodOptional<z.ZodString>;
        session_id: z.ZodOptional<z.ZodString>;
        decision_id: z.ZodOptional<z.ZodString>;
        completion_key: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
        policy_id: z.ZodOptional<z.ZodString>;
        annex_iii_category: z.ZodOptional<z.ZodString>;
        gpai_model_id: z.ZodOptional<z.ZodString>;
        gpai_model_version: z.ZodOptional<z.ZodString>;
        gpai_provider: z.ZodOptional<z.ZodString>;
        deployer_id: z.ZodOptional<z.ZodString>;
        provider_id: z.ZodOptional<z.ZodString>;
        input_ref: z.ZodOptional<z.ZodString>;
        input_hash: z.ZodOptional<z.ZodString>;
        output_hash: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        latency_ms: z.ZodOptional<z.ZodNumber>;
        overseer_id: z.ZodOptional<z.ZodString>;
        decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
        integration_layer: z.ZodOptional<z.ZodString>;
        capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
        idempotency_key: z.ZodOptional<z.ZodString>;
    }, "passthrough", z.ZodTypeAny, z.objectOutputType<{
        regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
        evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
        system_id: z.ZodOptional<z.ZodString>;
        session_id: z.ZodOptional<z.ZodString>;
        decision_id: z.ZodOptional<z.ZodString>;
        completion_key: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
        policy_id: z.ZodOptional<z.ZodString>;
        annex_iii_category: z.ZodOptional<z.ZodString>;
        gpai_model_id: z.ZodOptional<z.ZodString>;
        gpai_model_version: z.ZodOptional<z.ZodString>;
        gpai_provider: z.ZodOptional<z.ZodString>;
        deployer_id: z.ZodOptional<z.ZodString>;
        provider_id: z.ZodOptional<z.ZodString>;
        input_ref: z.ZodOptional<z.ZodString>;
        input_hash: z.ZodOptional<z.ZodString>;
        output_hash: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        latency_ms: z.ZodOptional<z.ZodNumber>;
        overseer_id: z.ZodOptional<z.ZodString>;
        decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
        integration_layer: z.ZodOptional<z.ZodString>;
        capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
        idempotency_key: z.ZodOptional<z.ZodString>;
    }, z.ZodTypeAny, "passthrough">, z.objectInputType<{
        regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
        evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
        system_id: z.ZodOptional<z.ZodString>;
        session_id: z.ZodOptional<z.ZodString>;
        decision_id: z.ZodOptional<z.ZodString>;
        completion_key: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
        policy_id: z.ZodOptional<z.ZodString>;
        annex_iii_category: z.ZodOptional<z.ZodString>;
        gpai_model_id: z.ZodOptional<z.ZodString>;
        gpai_model_version: z.ZodOptional<z.ZodString>;
        gpai_provider: z.ZodOptional<z.ZodString>;
        deployer_id: z.ZodOptional<z.ZodString>;
        provider_id: z.ZodOptional<z.ZodString>;
        input_ref: z.ZodOptional<z.ZodString>;
        input_hash: z.ZodOptional<z.ZodString>;
        output_hash: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        latency_ms: z.ZodOptional<z.ZodNumber>;
        overseer_id: z.ZodOptional<z.ZodString>;
        decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
        integration_layer: z.ZodOptional<z.ZodString>;
        capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
        idempotency_key: z.ZodOptional<z.ZodString>;
    }, z.ZodTypeAny, "passthrough">>>;
}, "strip", z.ZodTypeAny, {
    event_type: "ai_act";
    action: "ai_act.system_deployed" | "ai_act.system_decommissioned" | "ai_act.substantial_modification" | "ai_act.inference_started" | "ai_act.input_received" | "ai_act.context_retrieved" | "ai_act.output_generated" | "ai_act.action_executed" | "ai_act.inference_completed" | "ai_act.oversight_assigned" | "ai_act.human_review_requested" | "ai_act.human_review_completed" | "ai_act.human_override" | "ai_act.use_suspended" | "ai_act.operation_monitored" | "ai_act.risk_signal_detected" | "ai_act.post_market_review" | "ai_act.serious_incident_reported" | "ai_act.transparency_disclosure" | "ai_act.explanation_provided" | "ai_act.fria_completed" | "ai_act.biometric_use_started" | "ai_act.biometric_use_ended" | "ai_act.biometric_reference_db" | "ai_act.biometric_match_input" | "ai_act.biometric_verification";
    timestamp: string;
    actor?: {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    } | undefined;
    resource?: {
        id: string;
        type: string;
    } | undefined;
    metadata?: z.objectOutputType<{
        regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
        evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
        system_id: z.ZodOptional<z.ZodString>;
        session_id: z.ZodOptional<z.ZodString>;
        decision_id: z.ZodOptional<z.ZodString>;
        completion_key: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
        policy_id: z.ZodOptional<z.ZodString>;
        annex_iii_category: z.ZodOptional<z.ZodString>;
        gpai_model_id: z.ZodOptional<z.ZodString>;
        gpai_model_version: z.ZodOptional<z.ZodString>;
        gpai_provider: z.ZodOptional<z.ZodString>;
        deployer_id: z.ZodOptional<z.ZodString>;
        provider_id: z.ZodOptional<z.ZodString>;
        input_ref: z.ZodOptional<z.ZodString>;
        input_hash: z.ZodOptional<z.ZodString>;
        output_hash: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        latency_ms: z.ZodOptional<z.ZodNumber>;
        overseer_id: z.ZodOptional<z.ZodString>;
        decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
        integration_layer: z.ZodOptional<z.ZodString>;
        capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
        idempotency_key: z.ZodOptional<z.ZodString>;
    }, z.ZodTypeAny, "passthrough"> | undefined;
}, {
    event_type: "ai_act";
    action: "ai_act.system_deployed" | "ai_act.system_decommissioned" | "ai_act.substantial_modification" | "ai_act.inference_started" | "ai_act.input_received" | "ai_act.context_retrieved" | "ai_act.output_generated" | "ai_act.action_executed" | "ai_act.inference_completed" | "ai_act.oversight_assigned" | "ai_act.human_review_requested" | "ai_act.human_review_completed" | "ai_act.human_override" | "ai_act.use_suspended" | "ai_act.operation_monitored" | "ai_act.risk_signal_detected" | "ai_act.post_market_review" | "ai_act.serious_incident_reported" | "ai_act.transparency_disclosure" | "ai_act.explanation_provided" | "ai_act.fria_completed" | "ai_act.biometric_use_started" | "ai_act.biometric_use_ended" | "ai_act.biometric_reference_db" | "ai_act.biometric_match_input" | "ai_act.biometric_verification";
    timestamp: string;
    actor?: {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    } | undefined;
    resource?: {
        id: string;
        type: string;
    } | undefined;
    metadata?: z.objectInputType<{
        regime: z.ZodDefault<z.ZodLiteral<"eu_ai_act">>;
        evidence_type: z.ZodDefault<z.ZodLiteral<"ai_act">>;
        system_id: z.ZodOptional<z.ZodString>;
        session_id: z.ZodOptional<z.ZodString>;
        decision_id: z.ZodOptional<z.ZodString>;
        completion_key: z.ZodOptional<z.ZodString>;
        step: z.ZodOptional<z.ZodEnum<["ai_act.system_deployed", "ai_act.system_decommissioned", "ai_act.substantial_modification", "ai_act.inference_started", "ai_act.input_received", "ai_act.context_retrieved", "ai_act.output_generated", "ai_act.action_executed", "ai_act.inference_completed", "ai_act.oversight_assigned", "ai_act.human_review_requested", "ai_act.human_review_completed", "ai_act.human_override", "ai_act.use_suspended", "ai_act.operation_monitored", "ai_act.risk_signal_detected", "ai_act.post_market_review", "ai_act.serious_incident_reported", "ai_act.transparency_disclosure", "ai_act.explanation_provided", "ai_act.fria_completed", "ai_act.biometric_use_started", "ai_act.biometric_use_ended", "ai_act.biometric_reference_db", "ai_act.biometric_match_input", "ai_act.biometric_verification"]>>;
        policy_id: z.ZodOptional<z.ZodString>;
        annex_iii_category: z.ZodOptional<z.ZodString>;
        gpai_model_id: z.ZodOptional<z.ZodString>;
        gpai_model_version: z.ZodOptional<z.ZodString>;
        gpai_provider: z.ZodOptional<z.ZodString>;
        deployer_id: z.ZodOptional<z.ZodString>;
        provider_id: z.ZodOptional<z.ZodString>;
        input_ref: z.ZodOptional<z.ZodString>;
        input_hash: z.ZodOptional<z.ZodString>;
        output_hash: z.ZodOptional<z.ZodString>;
        status: z.ZodOptional<z.ZodString>;
        latency_ms: z.ZodOptional<z.ZodNumber>;
        overseer_id: z.ZodOptional<z.ZodString>;
        decision: z.ZodOptional<z.ZodEnum<["approved", "rejected", "modified"]>>;
        integration_layer: z.ZodOptional<z.ZodString>;
        capture_mode: z.ZodOptional<z.ZodEnum<["capture", "certify_only"]>>;
        idempotency_key: z.ZodOptional<z.ZodString>;
    }, z.ZodTypeAny, "passthrough"> | undefined;
}>;
export type AiActSubmitEvent = z.infer<typeof aiActSubmitEventSchema>;
export declare function isAiActAction(action: string): action is AiActAction;
export interface BuildAiActEventInput {
    action: AiActAction;
    timestamp?: string;
    actor?: z.infer<typeof submitEventActorSchema>;
    resource?: z.infer<typeof submitEventResourceSchema>;
    metadata?: Record<string, unknown>;
}
/**
 * Build a `POST /v1/events` body for an `ai_act.*` action.
 * Sets `event_type: "ai_act"` and stamps regime / step metadata.
 */
export declare function buildAiActSubmitEvent(input: BuildAiActEventInput): SubmitEventRequest;
//# sourceMappingURL=ai-act.d.ts.map