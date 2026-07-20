/**
 * Reference: @sigigo/integrations-vercel-ai
 * wrapVercelAI(generateText) → tool action_executed → pack → verify
 */
import { wrapVercelAI } from "@sigigo/integrations-vercel-ai";
import {
  parseCliOutDir,
  printReferenceResult,
  runIntegrationReference,
  type ReferenceResult,
} from "../shared/harness.js";

export async function runVercelAIReference(options: {
  keepPackDir?: boolean;
  outDir?: string;
} = {}): Promise<ReferenceResult> {
  return runIntegrationReference({
    integration: "vercel-ai",
    systemId: "web-agent-v1",
    packId: "pack_ref_vercel_ai",
    minEmits: 5,
    keepPackDir: options.keepPackDir,
    ...(options.outDir ? { outDir: options.outDir } : {}),
    run: async ({ client }) => {
      const { generateText } = wrapVercelAI(
        {
          generateText: async () => ({
            text: "Ticket summarized.",
            toolCalls: [
              { toolName: "lookup_ticket", toolCallId: "call_ref_1" },
            ],
          }),
        },
        {
          sigigo: client,
          systemId: "web-agent-v1",
          sessionId: () => "sess-ref-vercel-ai",
          actor: { id: "edge-route", type: "service" },
        },
      );

      await generateText({
        model: { modelId: "gpt-4o", provider: "openai.chat" },
        prompt: "Summarize ticket T-99182",
      });
    },
  });
}

async function main(): Promise<void> {
  const cli = parseCliOutDir(process.argv);
  process.stdout.write(
    "\nSigigo reference — @sigigo/integrations-vercel-ai\n",
  );
  printReferenceResult(
    await runVercelAIReference({
      keepPackDir: cli.keep,
      ...(cli.outDir ? { outDir: cli.outDir } : {}),
    }),
  );
}

const entry = process.argv[1] ?? "";
if (/[/\\]vercel-ai[/\\]run\.(ts|js)$/.test(entry)) {
  main().catch((err: unknown) => {
    process.stderr.write(
      `vercel-ai reference failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
}
