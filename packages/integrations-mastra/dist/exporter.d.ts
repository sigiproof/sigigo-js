import type { MastraTracingEvent, SigigoExporterOptions } from "./types.js";
/**
 * Mastra Observability exporter: maps agent / model / tool spans to signed
 * `ai_act.*` evidence via `@sigigo/sdk`.
 *
 * Duck-typed against Mastra's `ObservabilityExporter` — pass into
 * `Observability({ configs: { default: { exporters: [new SigigoExporter(...)] } } })`.
 */
export declare class SigigoExporter {
    readonly name = "sigigo";
    private readonly options;
    private readonly sigigo;
    /** traceId → open agent/workflow sessions */
    private readonly openRoots;
    constructor(options: SigigoExporterOptions);
    /** Bus-compatible alias used by newer Mastra Observability routing. */
    onTracingEvent(event: MastraTracingEvent): Promise<void>;
    exportTracingEvent(event: MastraTracingEvent): Promise<void>;
    flush(): Promise<void>;
    shutdown(): Promise<void>;
    private startSession;
    private baseMeta;
    private emitStarted;
    private emitModelIO;
    private emitTool;
    private emitCompleted;
}
//# sourceMappingURL=exporter.d.ts.map