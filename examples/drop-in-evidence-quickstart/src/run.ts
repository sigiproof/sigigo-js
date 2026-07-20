/**
 * Epic 7.30 — Drop-in Evidence Capture quickstart
 *
 * wrap OpenAI → emit ai_act.* → build evidence pack → offline verify PASS
 * → tamper → verify FAIL
 *
 * Runs fully offline with mocks (CI-safe). Set SIGIGO_LIVE=1 plus API keys
 * to hit a real Sigigo base URL (OpenAI still mocked unless OPENAI_LIVE=1).
 */
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { performance } from "node:perf_hooks";
import {
  wrapOpenAI,
  type OpenAICompatible,
} from "@sigigo/integrations-openai";
import { SigigoClient, type SubmitEventRequest } from "@sigigo/sdk";
import {
  buildEvidencePack,
  readEvidencePackDir,
  verifyEvidencePack,
  writeEvidencePackDir,
} from "@sigigo/verify";

export interface QuickstartResult {
  elapsedMs: number;
  packDir: string;
  packId: string;
  emitCount: number;
  verifyPass: boolean;
  verifyFailAfterTamper: boolean;
}

export interface QuickstartOptions {
  /** Keep the written pack directory (default: delete when keepPackDir false). */
  keepPackDir?: boolean;
  /** Directory for the pack (default: temp dir). */
  outDir?: string;
  /** Injectible fetch for Sigigo emit. */
  fetchImpl?: typeof fetch;
  /** Injectible OpenAI create handler. */
  openaiCreate?: (...args: unknown[]) => unknown;
  now?: () => Date;
}

export async function runDropInQuickstart(
  options: QuickstartOptions = {},
): Promise<QuickstartResult> {
  const started = performance.now();
  const captured: SubmitEventRequest[] = [];

  const fetchImpl =
    options.fetchImpl ??
    (async (_url: string | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? "{}")) as SubmitEventRequest;
      captured.push(body);
      return Response.json(
        {
          event_id: `evt_qs_${captured.length}`,
          status: "received",
          received_at: (options.now ?? (() => new Date()))().toISOString(),
          receipt: { canonical_hash_pending: true },
        },
        { status: 202 },
      );
    });

  const client = new SigigoClient({
    apiKey: process.env.SIGIGO_API_KEY ?? "key_demo.demo-secret-value",
    baseUrl: process.env.SIGIGO_BASE_URL ?? "http://localhost:3000",
    // Industry preset composes eu_high_risk_ai + fail_closed + policy defaults
    industryPreset: "financial_services",
    fetch: fetchImpl as unknown as typeof fetch,
    now: options.now ?? (() => new Date("2026-07-14T10:00:00.000Z")),
  });

  const openaiCreate =
    options.openaiCreate ??
    (async () => ({
      id: "chatcmpl_quickstart",
      choices: [
        {
          message: {
            role: "assistant",
            content: JSON.stringify({ decision: "approve", score: 0.82 }),
          },
        },
      ],
    }));

  const openai: OpenAICompatible = {
    chat: {
      completions: {
        create: openaiCreate,
      },
    },
  };

  wrapOpenAI(openai, {
    sigigo: client,
    systemId: "credit-scoring-v3",
    gpaiProvider: "azure_openai",
    sessionId: () => "sess-quickstart-1",
    actor: { id: "credit-engine", type: "service" },
  });

  // 1) Wrap + inference (automatic ai_act.* chain)
  await openai.chat.completions.create({
    model: process.env.AZURE_OPENAI_DEPLOYMENT ?? "gpt-4o-eu",
    messages: [
      {
        role: "user",
        content: "Credit decision for applicant-app-99182 (EU high-risk demo).",
      },
    ],
  });

  if (captured.length !== 4) {
    throw new Error(
      `Expected 4 ai_act emits from wrap; got ${captured.length}`,
    );
  }

  // 2) Build evidence pack from captured emits
  const pack = buildEvidencePack({
    packId: "pack_drop_in_quickstart",
    systemId: "credit-scoring-v3",
    tenantId: "tenant_quickstart",
    createdAt: (options.now ?? (() => new Date()))().toISOString(),
    events: captured.map((payload, index) => ({
      eventId: `evt_qs_${index + 1}`,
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
    (await mkdtemp(path.join(tmpdir(), "sigigo-drop-in-qs-")));
  await writeEvidencePackDir(pack, packDir);

  // 3) Offline verify PASS
  const loaded = await readEvidencePackDir(packDir);
  const pass = verifyEvidencePack(loaded);
  if (!pass.ok) {
    throw new Error(
      `Quickstart verify PASS failed: ${pass.failed.map((f) => f.id).join(", ")}`,
    );
  }

  // 4) Tamper → FAIL
  const tamperedPath = path.join(packDir, "events", "evt_qs_3.json");
  const original = await import("node:fs/promises").then((fs) =>
    fs.readFile(tamperedPath, "utf8"),
  );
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
    throw new Error("Expected verify FAIL after tamper, got PASS");
  }

  // restore pack for inspection when keeping the dir
  await writeFile(tamperedPath, original);

  const elapsedMs = Math.round(performance.now() - started);

  if (!options.keepPackDir && !options.outDir) {
    await rm(packDir, { recursive: true, force: true });
  }

  return {
    elapsedMs,
    packDir,
    packId: pack.manifest.pack_id,
    emitCount: captured.length,
    verifyPass: pass.ok,
    verifyFailAfterTamper: !afterTamper.ok,
  };
}

async function main(): Promise<void> {
  const keep = process.argv.includes("--keep");
  const outIdx = process.argv.indexOf("--out");
  const outDir =
    outIdx >= 0 && process.argv[outIdx + 1]
      ? path.resolve(process.argv[outIdx + 1]!)
      : undefined;

  process.stdout.write(
    "\nSigigo Drop-in Evidence quickstart (Epic 7.30)\n" +
      "wrap → emit → pack → verify PASS → tamper → verify FAIL\n\n",
  );

  const result = await runDropInQuickstart({
    keepPackDir: keep || Boolean(outDir),
    ...(outDir ? { outDir } : {}),
  });

  process.stdout.write(`Emits:              ${result.emitCount} ai_act.* events\n`);
  process.stdout.write(`Pack:               ${result.packId}\n`);
  process.stdout.write(`Verify (clean):     ${result.verifyPass ? "PASS" : "FAIL"}\n`);
  process.stdout.write(
    `Verify (tampered):  ${result.verifyFailAfterTamper ? "FAIL (expected)" : "PASS (unexpected)"}\n`,
  );
  process.stdout.write(`Elapsed:            ${result.elapsedMs} ms\n`);
  if (keep || outDir) {
    process.stdout.write(`Pack directory:     ${result.packDir}\n`);
    process.stdout.write(
      `Re-verify:          pnpm --filter @sigigo/verify exec node dist/cli.js ${result.packDir}\n`,
    );
  }
  process.stdout.write(
    "\nDone. Next: point SIGIGO_BASE_URL at your API and use a real Azure OpenAI client.\n",
  );
}

const entry = process.argv[1] ?? "";
const isMain = /[/\\]run\.(ts|js)$/.test(entry);
if (isMain) {
  main().catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    process.stderr.write(`quickstart failed: ${message}\n`);
    process.exitCode = 1;
  });
}
