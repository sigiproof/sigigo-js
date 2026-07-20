import type { SubmitEventRequest } from "@sigigo/schemas";
import type { EmitResult, StartSessionInput } from "./types.js";
export interface SessionContextDeps {
    emit: (event: SubmitEventRequest) => Promise<EmitResult>;
}
/**
 * Correlates a decision lifecycle (`session_id` / `completion_key`) for emits.
 */
export declare class SigigoSession {
    private readonly deps;
    readonly systemId: string;
    readonly sessionId: string;
    readonly completionKey: string;
    readonly decisionId: string | undefined;
    readonly policyId: string | undefined;
    readonly actor: SubmitEventRequest["actor"];
    constructor(deps: SessionContextDeps, input: StartSessionInput);
    /** Merge session correlation into an event, then emit. */
    emit(event: SubmitEventRequest): Promise<EmitResult>;
}
//# sourceMappingURL=session.d.ts.map