/** Span type strings from Mastra `SpanType` enum (string values). */
export const AGENT_ROOT_TYPES = new Set(["agent_run", "workflow_run"]);
export const MODEL_TYPES = new Set([
    "model_generation",
    "model_inference",
    "model_step",
]);
export const TOOL_TYPES = new Set([
    "tool_call",
    "mcp_tool_call",
    "client_tool_call",
    "provider_tool_call",
]);
/** Noisy streaming chunks — never emit evidence per chunk. */
export const SKIP_TYPES = new Set(["model_chunk"]);
export function isAgentRoot(type) {
    return type !== undefined && AGENT_ROOT_TYPES.has(type);
}
export function isModelSpan(type) {
    return type !== undefined && MODEL_TYPES.has(type);
}
export function isToolSpan(type) {
    return type !== undefined && TOOL_TYPES.has(type);
}
export function shouldSkip(type) {
    return type !== undefined && SKIP_TYPES.has(type);
}
export function resolveSessionId(span) {
    if (typeof span.traceId === "string" && span.traceId.length > 0) {
        return span.traceId;
    }
    const id = span.id ?? span.spanId;
    if (typeof id === "string" && id.length > 0)
        return id;
    return crypto.randomUUID();
}
export function extractModelId(attributes) {
    if (!attributes)
        return undefined;
    for (const key of ["responseModel", "model", "modelId", "model_id"]) {
        const value = attributes[key];
        if (typeof value === "string" && value.length > 0)
            return value;
    }
    return undefined;
}
export function extractProvider(attributes, fallback) {
    if (attributes) {
        const provider = attributes.provider;
        if (typeof provider === "string" && provider.length > 0)
            return provider;
    }
    return fallback;
}
export function extractToolName(span) {
    const attrs = span.attributes ?? {};
    for (const key of ["toolName", "tool_name", "name"]) {
        const value = attrs[key];
        if (typeof value === "string" && value.length > 0)
            return value;
    }
    if (typeof span.name === "string" && span.name.length > 0)
        return span.name;
    return "tool";
}
export function latencyMs(span) {
    const start = toEpoch(span.startTime);
    const end = toEpoch(span.endTime);
    if (start === undefined || end === undefined)
        return undefined;
    return Math.max(0, end - start);
}
function toEpoch(value) {
    if (value === undefined)
        return undefined;
    if (typeof value === "number")
        return value;
    if (value instanceof Date)
        return value.getTime();
    const parsed = Date.parse(value);
    return Number.isNaN(parsed) ? undefined : parsed;
}
//# sourceMappingURL=map-span.js.map