import { type OpenAICompatible, type WrapOpenAIOptions } from "./types.js";
/**
 * Thin L2 wrapper: instruments `chat.completions.create` with an Article 12
 * inference event chain. Mutates and returns the same client instance.
 *
 * Compatible with OpenAI and Azure OpenAI (set `baseURL` / API version on the
 * OpenAI SDK client; pass `gpaiProvider: "azure_openai"` for metadata).
 */
export declare function wrapOpenAI<T extends OpenAICompatible>(client: T, options: WrapOpenAIOptions): T;
//# sourceMappingURL=wrap-openai.d.ts.map