import type { SigigoClient, SubmitEventRequest } from "@sigigo/sdk";
export type CaptureMode = "capture" | "off";
export interface WrapOpenAIOptions {
    /** Defaults to `SigigoClient.getDefault()`. */
    sigigo?: SigigoClient;
    /** High-risk / product system id stamped on every emit. */
    systemId: string;
    actor?: SubmitEventRequest["actor"];
    /** Default `capture`. Set `off` to leave the client unwrapped for emit. */
    mode?: CaptureMode;
    /**
     * Provider label for metadata (`openai` | `azure_openai` | …).
     * Default: `openai`. Use `azure_openai` for Azure OpenAI EU endpoints.
     */
    gpaiProvider?: string;
    /** Optional session id factory; default is `crypto.randomUUID()`. */
    sessionId?: () => string;
    /** Optional policy id for completion assertions. */
    policyId?: string;
}
/** Minimal OpenAI surface we wrap — duck-typed so tests need no live SDK. */
export interface OpenAICompatible {
    chat: {
        completions: {
            create: (...args: unknown[]) => unknown;
        };
    };
}
export declare const SIGIGO_OPENAI_WRAPPED: unique symbol;
//# sourceMappingURL=types.d.ts.map