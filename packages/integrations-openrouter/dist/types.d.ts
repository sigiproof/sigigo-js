import type { SigigoClient, SubmitEventRequest } from "@sigigo/sdk";
export type CaptureMode = "capture" | "off";
export interface WrapOpenRouterOptions {
    /** Defaults to `SigigoClient.getDefault()`. */
    sigigo?: SigigoClient;
    /** High-risk / product system id stamped on every emit. */
    systemId: string;
    actor?: SubmitEventRequest["actor"];
    /** Default `capture`. Set `off` to leave the client unwrapped for emit. */
    mode?: CaptureMode;
    /**
     * Provider label for metadata. Default: `openrouter`.
     * Override only when a gateway sits in front of OpenRouter.
     */
    gpaiProvider?: string;
    /** Optional session id factory; default is `crypto.randomUUID()`. */
    sessionId?: () => string;
    /** Optional policy id for completion assertions. */
    policyId?: string;
}
/**
 * Minimal OpenAI-compatible surface OpenRouter exposes — duck-typed so tests
 * need no live SDK. Point `openai` at `https://openrouter.ai/api/v1`.
 */
export interface OpenRouterCompatible {
    chat: {
        completions: {
            create: (...args: unknown[]) => unknown;
        };
    };
}
export declare const SIGIGO_OPENROUTER_WRAPPED: unique symbol;
//# sourceMappingURL=types.d.ts.map