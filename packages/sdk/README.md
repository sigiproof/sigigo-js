# `@sigigo/sdk`

TypeScript client proof library for Sigigo — canonicalize, session correlation, `ai_act.*` builders, and emit to `POST /v1/events`.

## Status

**0.1.0** — Phase A core (Epic 7.2). L2 provider wrappers ship separately (`@sigigo/integrations-*`). Evidence pack export + offline verify are platform / CLI work (5.9 / 5.10).

## Quick start

```ts
import { AiActEvent, SigigoClient } from "@sigigo/sdk";

const client = SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "http://localhost:3000",
  // Applies eu_high_risk_ai + fail_closed + industry.financial_services policy
  industryPreset: "financial_services",
});

const session = client.startSession({
  systemId: "credit-scoring-v3",
  sessionId: "sess-1",
  actor: { id: "credit-engine", type: "service" },
});

await session.emit(
  AiActEvent.inferenceStarted({
    systemId: "credit-scoring-v3",
    sessionId: "sess-1",
    metadata: { gpai_model_id: "risk-model-v3.2" },
  }),
);

const inputHash = client.commitment({ applicantId: "99182" });
await session.emit(
  AiActEvent.inputReceived({
    sessionId: "sess-1",
    metadata: { input_ref: "applicant-app-99182", input_hash: inputHash },
  }),
);

await session.emit(
  AiActEvent.inferenceCompleted({
    sessionId: "sess-1",
    metadata: { status: "completed" },
  }),
);
```

## Industry presets (Epic 7.27)

Set `industryPreset` to compose sovereignty + completion policy + `ai_act.*` defaults:

| Preset | Policy id | Annex III default | Failure policy |
|--------|-----------|-------------------|----------------|
| `financial_services` | `industry.financial_services` | `credit_scoring` | `fail_closed` |
| `hiring` | `industry.hiring` | `employment` | `fail_closed` |
| `healthcare` | `industry.healthcare` | `medical_device_adjacent` | `fail_closed` |

Each preset defaults `sovereigntyProfile` to `eu_high_risk_ai` (180-day retention hint, commitment privacy mode, anchor off). Explicit `sovereigntyProfile` / `emitFailurePolicy` always override the preset.

```ts
import { INDUSTRY_PRESETS, resolveIndustryPreset } from "@sigigo/sdk";

const hiring = resolveIndustryPreset("hiring");
// hiring.requiredSteps → inference chain
// hiring.optionalSteps → human_review_*, action_executed
```

## Emit failure policy (Epic 7.28)

| Policy | When emit cannot reach the API | Capture-health alert |
|--------|--------------------------------|----------------------|
| `fail_closed` (default for industry / `eu_high_risk_ai`) | Throw after buffering | Fault reported (`emit_failing` / `auth_failure` / …) |
| `fail_open` | Return synthetic receipt; inference continues | **Mandatory** fault report |

Happy path for both: buffer + `flush()` retry. High-risk presets default to `fail_closed`.

## Capture health (Epic 7.29)

Local snapshot: `getCaptureHealth()`.

Server reports (best-effort, never throw into the caller):

```ts
await client.reportHeartbeat(); // POST /v1/capture-health/heartbeat
await client.reportFault("sdk_disabled"); // POST /v1/capture-health/fault
```

Automatic reports:

- `setEnabled(false)` / emit while disabled → `sdk_disabled`
- Failed emit → `emit_failing` (or `auth_failure` / `buffer_exhausted`)
- Failed `flush()` → `flush_failing`; successful flush → heartbeat

Ops rollup: `GET /v1/capture-health` (not a SIEM).

## Design notes

- **No dependency on `@sigigo/core`** (server). Canonicalization is duplicated here and must stay in sync.
- Events map to the existing ingest contract (`event_type` / `action` / `metadata`).
- `completion_key` + `session_id` are stamped for completion assertions.

## Related

- Contract: `@sigigo/schemas` (`ai_act.*`)
- Roadmap: `docs-internal/roadmap/sdk-architecture.md`
