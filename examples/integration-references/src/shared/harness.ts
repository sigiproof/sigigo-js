/**
 * Shared pack → offline verify PASS → tamper → FAIL harness for integration
 * reference examples. Emit capture stays mock-first (CI-safe).
 */
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { SigigoClient, type SubmitEventRequest } from "@sigigo/sdk";
import {
  buildEvidencePack,
  readEvidencePackDir,
  verifyEvidencePack,
  writeEvidencePackDir,
} from "@sigigo/verify";

export type IntegrationId =
  | "openai"
  | "openrouter"
  | "vercel-ai"
  | "mastra";

export interface ReferenceResult {
  integration: IntegrationId;
  elapsedMs: number;
  packDir: string;
  packId: string;
  emitCount: number;
  actions: string[];
  verifyPass: boolean;
  verifyFailAfterTamper: boolean;
}

export interface ReferenceHarnessOptions {
  integration: IntegrationId;
  systemId: string;
  packId: string;
  /** Minimum expected emits (default 4). */
  minEmits?: number;
  keepPackDir?: boolean;
  outDir?: string;
  fetchImpl?: typeof fetch;
  now?: () => Date;
  industryPreset?: "financial_services" | "hiring" | "healthcare";
  /**
   * Run the wrapped integration. Push emits happen via the harness client
   * fetch mock unless a custom fetchImpl is provided.
   */
  run: (ctx: {
    client: SigigoClient;
    captured: SubmitEventRequest[];
  }) => Promise<void>;
}

export async function runIntegrationReference(
  options: ReferenceHarnessOptions,
): Promise<ReferenceResult> {
  const started = performance.now();
  const captured: SubmitEventRequest[] = [];
  const now = options.now ?? (() => new Date("2026-07-14T10:00:00.000Z"));

  const fetchImpl =
    options.fetchImpl ??
    (async (_url: string | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as SubmitEventRequest;
      captured.push(body);
      return Response.json(
        {
          event_id: `evt_${options.integration}_${captured.length}`,
          status: "received",
          received_at: now().toISOString(),
          receipt: { canonical_hash_pending: true },
        },
        { status: 202 },
      );
    });

  const client = new SigigoClient({
    apiKey: process.env.SIGIGO_API_KEY ?? "key_demo.demo-secret-value",
    baseUrl: process.env.SIGIGO_BASE_URL ?? "http://localhost:3000",
    industryPreset: options.industryPreset ?? "financial_services",
    fetch: fetchImpl as unknown as typeof fetch,
    now,
  });

  await options.run({ client, captured });

  const minEmits = options.minEmits ?? 4;
  if (captured.length < minEmits) {
    throw new Error(
      `[${options.integration}] expected ≥${minEmits} emits, got ${captured.length}`,
    );
  }

  const actions = captured.map((e) => e.action);
  const pack = buildEvidencePack({
    packId: options.packId,
    systemId: options.systemId,
    tenantId: "tenant_integration_ref",
    createdAt: now().toISOString(),
    events: captured.map((payload, index) => ({
      eventId: `evt_${options.integration}_${index + 1}`,
      payload,
    })),
    requiredSteps: [
      "ai_act.inference_started",
      "ai_act.input_received",
      "ai_act.output_generated",
      "ai_act.inference_completed",
    ],
  });

  const packDir =
    options.outDir ??
    (await mkdtemp(
      path.join(tmpdir(), `sigigo-ref-${options.integration}-`),
    ));
  await writeEvidencePackDir(pack, packDir);

  const pass = verifyEvidencePack(await readEvidencePackDir(packDir));
  if (!pass.ok) {
    throw new Error(
      `[${options.integration}] verify PASS failed: ${pass.failed.map((f) => f.id).join(", ")}`,
    );
  }

  // Tamper the first output_generated event file when present; else event 2.
  const outputIndex =
    captured.findIndex((e) => e.action === "ai_act.output_generated") + 1 || 2;
  const tamperedPath = path.join(
    packDir,
    "events",
    `evt_${options.integration}_${outputIndex}.json`,
  );
  const original = await readFile(tamperedPath, "utf8");
  const tamperedJson = JSON.parse(original) as {
    payload: { metadata?: Record<string, unknown> };
  };
  tamperedJson.payload.metadata = {
    ...(tamperedJson.payload.metadata ?? {}),
    output_hash: "sha256:deadbeef",
  };
  await writeFile(tamperedPath, `${JSON.stringify(tamperedJson, null, 2)}\n`);

  const afterTamper = verifyEvidencePack(await readEvidencePackDir(packDir));
  if (afterTamper.ok) {
    throw new Error(
      `[${options.integration}] expected verify FAIL after tamper`,
    );
  }
  await writeFile(tamperedPath, original);

  if (!options.keepPackDir && !options.outDir) {
    await rm(packDir, { recursive: true, force: true });
  }

  return {
    integration: options.integration,
    elapsedMs: Math.round(performance.now() - started),
    packDir,
    packId: pack.manifest.pack_id,
    emitCount: captured.length,
    actions,
    verifyPass: pass.ok,
    verifyFailAfterTamper: !afterTamper.ok,
  };
}

export function printReferenceResult(result: ReferenceResult): void {
  process.stdout.write(`\n[${result.integration}]\n`);
  process.stdout.write(`  Emits:             ${result.emitCount}\n`);
  process.stdout.write(`  Actions:           ${result.actions.join(" → ")}\n`);
  process.stdout.write(
    `  Verify (clean):    ${result.verifyPass ? "PASS" : "FAIL"}\n`,
  );
  process.stdout.write(
    `  Verify (tampered): ${result.verifyFailAfterTamper ? "FAIL (expected)" : "PASS (unexpected)"}\n`,
  );
  process.stdout.write(`  Elapsed:           ${result.elapsedMs} ms\n`);
}

export function parseCliOutDir(argv: string[]): {
  keep: boolean;
  outDir?: string;
} {
  const keep = argv.includes("--keep");
  const outIdx = argv.indexOf("--out");
  const outDir =
    outIdx >= 0 && argv[outIdx + 1]
      ? path.resolve(argv[outIdx + 1]!)
      : undefined;
  return { keep: keep || Boolean(outDir), ...(outDir ? { outDir } : {}) };
}
