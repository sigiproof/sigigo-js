import type { SigigoClient, SubmitEventRequest } from "@sigigo/sdk";
/** Mastra tracing event types we handle (duck-typed). */
export type MastraTracingEventType = "span_started" | "span_updated" | "span_ended";
/** Minimal exported span shape from Mastra Observability. */
export interface MastraExportedSpan {
    id?: string;
    spanId?: string;
    traceId?: string;
    name?: string;
    type?: string;
    input?: unknown;
    output?: unknown;
    error?: unknown;
    startTime?: Date | string | number;
    endTime?: Date | string | number;
    attributes?: Record<string, unknown>;
    metadata?: Record<string, unknown>;
}
export interface MastraTracingEvent {
    type: MastraTracingEventType | string;
    exportedSpan: MastraExportedSpan;
}
export interface SigigoExporterOptions {
    /** Defaults to `SigigoClient.getDefault()`. */
    sigigo?: SigigoClient;
    /** High-risk / product system id stamped on every emit. */
    systemId: string;
    actor?: SubmitEventRequest["actor"];
    /** Optional policy id for completion assertions. */
    policyId?: string;
    /**
     * Provider label when the span does not expose one.
     * Default: `mastra`.
     */
    gpaiProvider?: string;
    /**
     * When true, skip emitting (useful for local dry-runs).
     * Default: false.
     */
    disabled?: boolean;
}
export interface SigigoCommitmentProcessorOptions {
    /**
     * Field names on span.input / span.output objects to replace with
     * commitment hashes. Defaults cover common prompt/message keys.
     */
    sensitiveKeys?: string[];
}
//# sourceMappingURL=types.d.ts.map