/**
 * Reference: @sigigo/integrations-openrouter
 * wrapOpenRouter → routed gpai_model_id → pack → verify
 */
import {
  wrapOpenRouter,
  type OpenRouterCompatible,
} from "@sigigo/integrations-openrouter";
import {
  parseCliOutDir,
  printReferenceResult,
  runIntegrationReference,
  type ReferenceResult,
} from "../shared/harness.js";

export async function runOpenRouterReference(options: {
  keepPackDir?: boolean;
  outDir?: string;
} = {}): Promise<ReferenceResult> {
  return runIntegrationReference({
    integration: "openrouter",
    systemId: "routing-demo-v1",
    packId: "pack_ref_openrouter",
    keepPackDir: options.keepPackDir,
    ...(options.outDir ? { outDir: options.outDir } : {}),
    run: async ({ client }) => {
      const openrouter: OpenRouterCompatible = {
        chat: {
          completions: {
            create: async () => ({
              id: "gen_ref_openrouter",
              model: "anthropic/claude-3.5-sonnet",
              provider: "Anthropic",
              choices: [
                {
                  message: {
                    role: "assistant",
                    content: "Routed response OK",
                  },
                },
              ],
            }),
          },
        },
      };

      wrapOpenRouter(openrouter, {
        sigigo: client,
        systemId: "routing-demo-v1",
        sessionId: () => "sess-ref-openrouter",
        actor: { id: "router-app", type: "service" },
      });

      await openrouter.chat.completions.create({
        model: "openrouter/auto",
        messages: [{ role: "user", content: "Route this inference." }],
      });
    },
  });
}

async function main(): Promise<void> {
  const cli = parseCliOutDir(process.argv);
  process.stdout.write(
    "\nSigigo reference — @sigigo/integrations-openrouter\n",
  );
  printReferenceResult(
    await runOpenRouterReference({
      keepPackDir: cli.keep,
      ...(cli.outDir ? { outDir: cli.outDir } : {}),
    }),
  );
}

const entry = process.argv[1] ?? "";
if (/[/\\]openrouter[/\\]run\.(ts|js)$/.test(entry)) {
  main().catch((err: unknown) => {
    process.stderr.write(
      `openrouter reference failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
}
