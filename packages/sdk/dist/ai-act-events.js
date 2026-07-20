import { buildAiActSubmitEvent, } from "@sigigo/schemas";
function fieldsToMetadata(fields) {
    const metadata = { ...(fields.metadata ?? {}) };
    if (fields.systemId !== undefined)
        metadata.system_id = fields.systemId;
    if (fields.sessionId !== undefined)
        metadata.session_id = fields.sessionId;
    if (fields.completionKey !== undefined) {
        metadata.completion_key = fields.completionKey;
    }
    if (fields.decisionId !== undefined)
        metadata.decision_id = fields.decisionId;
    if (fields.policyId !== undefined)
        metadata.policy_id = fields.policyId;
    return metadata;
}
function build(action, fields) {
    const input = {
        action,
        metadata: fieldsToMetadata(fields),
    };
    if (fields.timestamp !== undefined)
        input.timestamp = fields.timestamp;
    if (fields.actor !== undefined)
        input.actor = fields.actor;
    if (fields.resource !== undefined) {
        input.resource = fields.resource;
    }
    else if (fields.sessionId !== undefined) {
        input.resource = { id: fields.sessionId, type: "ai_session" };
    }
    return buildAiActSubmitEvent(input);
}
/** Typed helpers for `ai_act.*` → `POST /v1/events` bodies. */
export const AiActEvent = {
    inferenceStarted: (fields) => build("ai_act.inference_started", fields),
    inputReceived: (fields) => build("ai_act.input_received", fields),
    contextRetrieved: (fields) => build("ai_act.context_retrieved", fields),
    outputGenerated: (fields) => build("ai_act.output_generated", fields),
    actionExecuted: (fields) => build("ai_act.action_executed", fields),
    inferenceCompleted: (fields) => build("ai_act.inference_completed", fields),
    humanReviewRequested: (fields) => build("ai_act.human_review_requested", fields),
    humanReviewCompleted: (fields) => build("ai_act.human_review_completed", fields),
    humanOverride: (fields) => build("ai_act.human_override", fields),
    systemDeployed: (fields) => build("ai_act.system_deployed", fields),
};
//# sourceMappingURL=ai-act-events.js.map