import { AiActEvent, SigigoClient } from "@sigigo/sdk";
import { extractModelId, extractProvider, extractToolName, isAgentRoot, isModelSpan, isToolSpan, latencyMs, resolveSessionId, shouldSkip, } from "./map-span.js";
const INTEGRATION_LAYER = "mastra";
/**
 * Mastra Observability exporter: maps agent / model / tool spans to signed
 * `ai_act.*` evidence via `@sigigo/sdk`.
 *
 * Duck-typed against Mastra's `ObservabilityExporter` — pass into
 * `Observability({ configs: { default: { exporters: [new SigigoExporter(...)] } } })`.
 */
export class SigigoExporter {
    name = "sigigo";
    options;
    sigigo;
    /** traceId → open agent/workflow sessions */
    openRoots = new Set();
    constructor(options) {
        this.options = options;
        this.sigigo = options.sigigo ?? SigigoClient.getDefault();
    }
    /** Bus-compatible alias used by newer Mastra Observability routing. */
    onTracingEvent(event) {
        return this.exportTracingEvent(event);
    }
    async exportTracingEvent(event) {
        if (this.options.disabled)
            return;
        const span = event.exportedSpan;
        if (!span || shouldSkip(span.type))
            return;
        const sessionId = resolveSessionId(span);
        if (event.type === "span_started" && isAgentRoot(span.type)) {
            await this.emitStarted(sessionId, span);
            this.openRoots.add(sessionId);
            return;
        }
        if (event.type !== "span_ended")
            return;
        if (isModelSpan(span.type)) {
            if (!this.openRoots.has(sessionId)) {
                await this.emitStarted(sessionId, span);
                this.openRoots.add(sessionId);
            }
            await this.emitModelIO(sessionId, span);
            return;
        }
        if (isToolSpan(span.type)) {
            if (!this.openRoots.has(sessionId)) {
                await this.emitStarted(sessionId, span);
                this.openRoots.add(sessionId);
            }
            await this.emitTool(sessionId, span);
            return;
        }
        if (isAgentRoot(span.type)) {
            if (!this.openRoots.has(sessionId)) {
                await this.emitStarted(sessionId, span);
            }
            await this.emitCompleted(sessionId, span);
            this.openRoots.delete(sessionId);
        }
    }
    async flush() {
        // Emits are awaited per event; nothing buffered.
    }
    async shutdown() {
        this.openRoots.clear();
    }
    startSession(sessionId) {
        const input = {
            systemId: this.options.systemId,
            sessionId,
            completionKey: sessionId,
        };
        if (this.options.actor !== undefined)
            input.actor = this.options.actor;
        if (this.options.policyId !== undefined) {
            input.policyId = this.options.policyId;
        }
        return this.sigigo.startSession(input);
    }
    baseMeta(span) {
        const attributes = span.attributes ?? {};
        const meta = {
            integration_layer: INTEGRATION_LAYER,
            capture_mode: "capture",
            gpai_provider: extractProvider(attributes, this.options.gpaiProvider ?? "mastra"),
            mastra_span_type: span.type,
        };
        const modelId = extractModelId(attributes);
        if (modelId !== undefined)
            meta.gpai_model_id = modelId;
        if (typeof span.name === "string")
            meta.mastra_span_name = span.name;
        if (typeof span.id === "string")
            meta.mastra_span_id = span.id;
        else if (typeof span.spanId === "string")
            meta.mastra_span_id = span.spanId;
        return meta;
    }
    async emitStarted(sessionId, span) {
        const session = this.startSession(sessionId);
        await session.emit(AiActEvent.inferenceStarted({
            systemId: this.options.systemId,
            sessionId,
            metadata: this.baseMeta(span),
        }));
    }
    async emitModelIO(sessionId, span) {
        const session = this.startSession(sessionId);
        const meta = this.baseMeta(span);
        await session.emit(AiActEvent.inputReceived({
            systemId: this.options.systemId,
            sessionId,
            metadata: {
                ...meta,
                input_hash: this.sigigo.commitment(span.input ?? null),
            },
        }));
        await session.emit(AiActEvent.outputGenerated({
            systemId: this.options.systemId,
            sessionId,
            metadata: {
                ...meta,
                output_hash: this.sigigo.commitment(span.output ?? null),
            },
        }));
    }
    async emitTool(sessionId, span) {
        const session = this.startSession(sessionId);
        await session.emit(AiActEvent.actionExecuted({
            systemId: this.options.systemId,
            sessionId,
            metadata: {
                ...this.baseMeta(span),
                tool_name: extractToolName(span),
                input_hash: this.sigigo.commitment(span.input ?? null),
                output_hash: this.sigigo.commitment(span.output ?? null),
            },
        }));
    }
    async emitCompleted(sessionId, span) {
        const session = this.startSession(sessionId);
        const meta = this.baseMeta(span);
        const latency = latencyMs(span);
        if (latency !== undefined)
            meta.latency_ms = latency;
        meta.status = span.error ? "failed" : "completed";
        if (span.error !== undefined && span.error !== null) {
            meta.error =
                span.error instanceof Error
                    ? span.error.name
                    : typeof span.error === "object" &&
                        span.error !== null &&
                        "name" in span.error &&
                        typeof span.error.name === "string"
                        ? span.error.name
                        : "span_error";
        }
        await session.emit(AiActEvent.inferenceCompleted({
            systemId: this.options.systemId,
            sessionId,
            metadata: meta,
        }));
    }
}
//# sourceMappingURL=exporter.js.map