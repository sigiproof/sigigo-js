/**
 * Reference: @sigigo/integrations-mastra
 * SigigoExporter span stream → ai_act.* → pack → verify
 */
import { SigigoExporter } from "@sigigo/integrations-mastra";
import {
  parseCliOutDir,
  printReferenceResult,
  runIntegrationReference,
  type ReferenceResult,
} from "../shared/harness.js";

export async function runMastraReference(options: {
  keepPackDir?: boolean;
  outDir?: string;
} = {}): Promise<ReferenceResult> {
  return runIntegrationReference({
    integration: "mastra",
    systemId: "support-agent-v1",
    packId: "pack_ref_mastra",
    minEmits: 5,
    keepPackDir: options.keepPackDir,
    ...(options.outDir ? { outDir: options.outDir } : {}),
    run: async ({ client }) => {
      const exporter = new SigigoExporter({
        sigigo: client,
        systemId: "support-agent-v1",
        actor: { id: "mastra-agent", type: "service" },
      });

      const traceId = "trace-ref-mastra";

      await exporter.exportTracingEvent({
        type: "span_started",
        exportedSpan: {
          id: "span_agent",
          traceId,
          type: "agent_run",
          name: "support-agent",
        },
      });

      await exporter.exportTracingEvent({
        type: "span_ended",
        exportedSpan: {
          id: "span_model",
          traceId,
          type: "model_generation",
          name: "generate",
          input: { prompt: "Handle ticket T-99182" },
          output: { text: "Looking up ticket…" },
          attributes: { model: "gpt-4o", provider: "openai" },
        },
      });

      await exporter.exportTracingEvent({
        type: "span_ended",
        exportedSpan: {
          id: "span_tool",
          traceId,
          type: "tool_call",
          name: "lookup_ticket",
          attributes: { toolName: "lookup_ticket" },
          input: { id: "T-99182" },
          output: { status: "open" },
        },
      });

      await exporter.exportTracingEvent({
        type: "span_ended",
        exportedSpan: {
          id: "span_agent",
          traceId,
          type: "agent_run",
          name: "support-agent",
          startTime: "2026-07-14T10:00:00.000Z",
          endTime: "2026-07-14T10:00:01.250Z",
        },
      });
    },
  });
}

async function main(): Promise<void> {
  const cli = parseCliOutDir(process.argv);
  process.stdout.write(
    "\nSigigo reference — @sigigo/integrations-mastra\n",
  );
  printReferenceResult(
    await runMastraReference({
      keepPackDir: cli.keep,
      ...(cli.outDir ? { outDir: cli.outDir } : {}),
    }),
  );
}

const entry = process.argv[1] ?? "";
if (/[/\\]mastra[/\\]run\.(ts|js)$/.test(entry)) {
  main().catch((err: unknown) => {
    process.stderr.write(
      `mastra reference failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
}
