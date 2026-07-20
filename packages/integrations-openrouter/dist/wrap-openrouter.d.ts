import { type OpenRouterCompatible, type WrapOpenRouterOptions } from "./types.js";
/**
 * Thin L2 wrapper: instruments OpenRouter (OpenAI-compatible)
 * `chat.completions.create` with an Article 12 inference event chain.
 * Mutates and returns the same client instance.
 *
 * Point the OpenAI SDK at OpenRouter:
 * `baseURL: "https://openrouter.ai/api/v1"`.
 *
 * Evidence includes the **routed** `gpai_model_id` from the response when
 * OpenRouter resolves a slug / fallback to a concrete upstream model.
 */
export declare function wrapOpenRouter<T extends OpenRouterCompatible>(client: T, options: WrapOpenRouterOptions): T;
//# sourceMappingURL=wrap-openrouter.d.ts.map