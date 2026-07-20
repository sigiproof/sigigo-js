/**
 * Run all shipped integration reference demos (mock-first, CI-safe).
 */
import path from "node:path";
import { runMastraReference } from "./mastra/run.js";
import { runOpenAIReference } from "./openai/run.js";
import { runOpenRouterReference } from "./openrouter/run.js";
import {
  parseCliOutDir,
  printReferenceResult,
  type ReferenceResult,
} from "./shared/harness.js";
import { runVercelAIReference } from "./vercel-ai/run.js";

export async function runAllIntegrationReferences(options: {
  keepPackDir?: boolean;
  outDir?: string;
} = {}): Promise<ReferenceResult[]> {
  const base = options.outDir;
  const keep = options.keepPackDir;

  const results = [
    await runOpenAIReference({
      keepPackDir: keep,
      ...(base ? { outDir: path.join(base, "openai") } : {}),
    }),
    await runOpenRouterReference({
      keepPackDir: keep,
      ...(base ? { outDir: path.join(base, "openrouter") } : {}),
    }),
    await runVercelAIReference({
      keepPackDir: keep,
      ...(base ? { outDir: path.join(base, "vercel-ai") } : {}),
    }),
    await runMastraReference({
      keepPackDir: keep,
      ...(base ? { outDir: path.join(base, "mastra") } : {}),
    }),
  ];

  return results;
}

async function main(): Promise<void> {
  const cli = parseCliOutDir(process.argv);
  process.stdout.write(
    "\nSigigo integration references — all shipped loggers\n" +
      "openai · openrouter · vercel-ai · mastra\n" +
      "each: wrap/export → emit → pack → verify PASS → tamper FAIL\n",
  );

  const results = await runAllIntegrationReferences({
    keepPackDir: cli.keep,
    ...(cli.outDir ? { outDir: cli.outDir } : {}),
  });

  for (const result of results) {
    printReferenceResult(result);
  }

  const allOk = results.every(
    (r) => r.verifyPass && r.verifyFailAfterTamper,
  );
  process.stdout.write(
    `\nSummary: ${results.length} references — ${allOk ? "ALL OK" : "FAILED"}\n`,
  );
  if (!allOk) process.exitCode = 1;
}

const entry = process.argv[1] ?? "";
if (/[/\\]run-all\.(ts|js)$/.test(entry)) {
  main().catch((err: unknown) => {
    process.stderr.write(
      `integration references failed: ${err instanceof Error ? err.message : String(err)}\n`,
    );
    process.exitCode = 1;
  });
}
