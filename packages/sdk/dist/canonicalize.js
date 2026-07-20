/**
 * Client-side canonicalize — mirrors `@sigigo/core` so the SDK never
 * depends on server packages. Keep algorithms in sync.
 */
export function canonicalizeJson(value) {
    const normalized = normalizeValue(value);
    return JSON.stringify(normalized);
}
function normalizeValue(value) {
    if (value === null || typeof value === "boolean" || typeof value === "number") {
        return value;
    }
    if (typeof value === "string") {
        return value;
    }
    if (Array.isArray(value)) {
        return value.map((item) => normalizeValue(item));
    }
    if (typeof value === "object") {
        const record = value;
        const sortedKeys = Object.keys(record).sort((a, b) => a.localeCompare(b));
        const normalized = {};
        for (const key of sortedKeys) {
            const child = record[key];
            if (child === undefined) {
                continue;
            }
            normalized[key] = normalizeField(key, child);
        }
        return normalized;
    }
    throw new Error("Payload must be JSON-serializable");
}
function normalizeField(key, value) {
    if (typeof value === "string" &&
        (key === "timestamp" || key.endsWith("_at") || key.endsWith("At"))) {
        return normalizeTimestamp(value);
    }
    return normalizeValue(value);
}
function normalizeTimestamp(value) {
    const parsed = Date.parse(value);
    if (Number.isNaN(parsed)) {
        throw new Error(`Invalid timestamp: ${value}`);
    }
    return new Date(parsed).toISOString();
}
export function buildCanonicalEventPayload(payload) {
    return canonicalizeJson(payload);
}
//# sourceMappingURL=canonicalize.js.map