import { type SubmitEventRequest } from "@sigigo/schemas";
export interface AiActEventFields {
    systemId?: string;
    sessionId?: string;
    completionKey?: string;
    decisionId?: string;
    policyId?: string;
    timestamp?: string;
    actor?: SubmitEventRequest["actor"];
    resource?: SubmitEventRequest["resource"];
    metadata?: Record<string, unknown>;
}
/** Typed helpers for `ai_act.*` → `POST /v1/events` bodies. */
export declare const AiActEvent: {
    inferenceStarted: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    inputReceived: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    contextRetrieved: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    outputGenerated: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    actionExecuted: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    inferenceCompleted: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    humanReviewRequested: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    humanReviewCompleted: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    humanOverride: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
    systemDeployed: (fields: AiActEventFields) => {
        event_type: string;
        action: string;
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
        metadata?: Record<string, unknown> | undefined;
    };
};
//# sourceMappingURL=ai-act-events.d.ts.map