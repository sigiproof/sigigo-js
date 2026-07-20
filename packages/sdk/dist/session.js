/**
 * Correlates a decision lifecycle (`session_id` / `completion_key`) for emits.
 */
export class SigigoSession {
    deps;
    systemId;
    sessionId;
    completionKey;
    decisionId;
    policyId;
    actor;
    constructor(deps, input) {
        this.deps = deps;
        this.systemId = input.systemId;
        this.sessionId = input.sessionId;
        this.completionKey = input.completionKey ?? input.sessionId;
        this.decisionId = input.decisionId;
        this.policyId = input.policyId;
        this.actor = input.actor;
    }
    /** Merge session correlation into an event, then emit. */
    async emit(event) {
        const metadata = {
            ...(event.metadata ?? {}),
            system_id: event.metadata?.system_id ?? this.systemId,
            session_id: event.metadata?.session_id ?? this.sessionId,
            completion_key: event.metadata?.completion_key ??
                this.completionKey,
        };
        if (this.decisionId !== undefined && metadata.decision_id === undefined) {
            metadata.decision_id = this.decisionId;
        }
        if (this.policyId !== undefined && metadata.policy_id === undefined) {
            metadata.policy_id = this.policyId;
        }
        const merged = {
            ...event,
            metadata,
        };
        if (this.actor !== undefined && merged.actor === undefined) {
            merged.actor = this.actor;
        }
        if (merged.resource === undefined) {
            merged.resource = { id: this.sessionId, type: "ai_session" };
        }
        return this.deps.emit(merged);
    }
}
//# sourceMappingURL=session.js.map