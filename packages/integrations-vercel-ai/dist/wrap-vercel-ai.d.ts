import { type VercelAICompatible, type WrapVercelAIOptions } from "./types.js";
/**
 * Thin L2/L3 wrapper: instruments Vercel AI SDK `generateText` / `streamText`
 * with an Article 12 inference event chain (plus `action_executed` for tools).
 *
 * Returns a new object with wrapped functions — does not mutate the `ai`
 * module namespace (ESM bindings are often read-only).
 */
export declare function wrapVercelAI<T extends VercelAICompatible>(ai: T, options: WrapVercelAIOptions): T;
//# sourceMappingURL=wrap-vercel-ai.d.ts.map