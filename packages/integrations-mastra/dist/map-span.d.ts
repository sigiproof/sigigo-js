/** Span type strings from Mastra `SpanType` enum (string values). */
export declare const AGENT_ROOT_TYPES: Set<string>;
export declare const MODEL_TYPES: Set<string>;
export declare const TOOL_TYPES: Set<string>;
/** Noisy streaming chunks — never emit evidence per chunk. */
export declare const SKIP_TYPES: Set<string>;
export declare function isAgentRoot(type: string | undefined): boolean;
export declare function isModelSpan(type: string | undefined): boolean;
export declare function isToolSpan(type: string | undefined): boolean;
export declare function shouldSkip(type: string | undefined): boolean;
export declare function resolveSessionId(span: {
    traceId?: string;
    id?: string;
    spanId?: string;
}): string;
export declare function extractModelId(attributes: Record<string, unknown> | undefined): string | undefined;
export declare function extractProvider(attributes: Record<string, unknown> | undefined, fallback: string): string;
export declare function extractToolName(span: {
    name?: string;
    attributes?: Record<string, unknown>;
}): string;
export declare function latencyMs(span: {
    startTime?: Date | string | number;
    endTime?: Date | string | number;
}): number | undefined;
//# sourceMappingURL=map-span.d.ts.map