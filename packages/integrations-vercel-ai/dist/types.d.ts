import type { SigigoClient, SubmitEventRequest } from "@sigigo/sdk";
export type CaptureMode = "capture" | "off";
export interface WrapVercelAIOptions {
    /** Defaults to `SigigoClient.getDefault()`. */
    sigigo?: SigigoClient;
    /** High-risk / product system id stamped on every emit. */
    systemId: string;
    actor?: SubmitEventRequest["actor"];
    /** Default `capture`. Set `off` to return the input functions unwrapped. */
    mode?: CaptureMode;
    /**
     * Provider label for metadata when the model object does not expose one.
     * Default: `vercel_ai`.
     */
    gpaiProvider?: string;
    /** Optional session id factory; default is `crypto.randomUUID()`. */
    sessionId?: () => string;
    /** Optional policy id for completion assertions. */
    policyId?: string;
}
/**
 * Minimal Vercel AI SDK surface we wrap — duck-typed so tests need no live
 * model provider. Pass `{ generateText, streamText }` from `ai`.
 */
export interface VercelAICompatible {
    generateText: (...args: unknown[]) => unknown;
    streamText?: (...args: unknown[]) => unknown;
}
export declare const SIGIGO_VERCEL_AI_WRAPPED: unique symbol;
//# sourceMappingURL=types.d.ts.map