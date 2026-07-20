/**
 * Reference: @sigigo/integrations-openai
 * wrapOpenAI → ai_act.* → pack → verify PASS → tamper FAIL
 */
import {
  wrapOpenAI,
  type OpenAICompatible,
} from "@sigigo/integrations-openai";
import {
  parseCliOutDir,
  printReferenceResult,
  runIntegrationReference,
  type ReferenceResult,
} from "../shared/harness.js";

export async function runOpenAIReference(options: {
  keepPackDir?: boolean;
  outDir?: string;
} = {}): Promise<ReferenceResult> {
  return runIntegrationReference({
    integration: "openai",
    systemId: "credit-scoring-v3",
    packId: "pack_ref_openai",
    keepPackDir: options.keepPackDir,
    ...(options.outDir ? { outDir: options.outDir } : {}),
    run: async ({ client }) => {
      const openai: OpenAICompatible = {
        chat: {
          completions: {
            create: async () => ({
              id: "chatcmpl_ref_openai",
              choices: [
                {
                  message: {
                    role: "assistant",
                    content: JSON.stringify({ decision: "approve", score: 0.82 }),
                  },
                },
              ],
            }),
          },
        },
      };

      wrapOpenAI(openai, {
        sigigo: client,
        systemId: "credit-scoring-v3",
        gpaiProvider: "azure_openai",
        sessionId: () => "sess-ref-openai",
        actor: { id: "credit-engine", type: "service" },
      });

      await openai.chat.completions.create({
        model: "gpt-4o-eu",
        messages: [
          {
            role: "user",
            content: "Credit decision for applicant-app-99182 (reference).",
          },
        ],
      });
    },
  });
}

async function main(): Promise<void> {
  const cli = parseCliOutDir(process.argv);
  process.stdout.write(
    "\nSigigo reference — @sigigo/integrations-openai\n",
  );
  printReferenceResult(
    await runOpenAIReference({
      keepPackDir: cli.keep,
      ...(cli.outDir ? { outDir: cli.outDir } : {}),
    }),
  );
}

const entry = process.argv[1] ?? "";
if (/[/\\]openai[/\\]run\.(ts|js)$/.test(entry)) {
  main().catch((err: unknown) => {
    process.stderr.write(
      `openai reference failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
}
