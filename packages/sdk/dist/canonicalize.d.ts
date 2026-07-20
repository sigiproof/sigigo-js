/**
 * Client-side canonicalize — mirrors `@sigigo/core` so the SDK never
 * depends on server packages. Keep algorithms in sync.
 */
export declare function canonicalizeJson(value: unknown): string;
export declare function buildCanonicalEventPayload(payload: Record<string, unknown>): string;
//# sourceMappingURL=canonicalize.d.ts.map