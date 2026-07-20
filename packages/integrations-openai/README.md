# `@sigigo/integrations-openai`

Thin L2 wrapper that emits an EU AI Act `ai_act.*` inference chain around OpenAI (and Azure OpenAI) `chat.completions.create`.

Proof logic lives in [`@sigigo/sdk`](../sdk/core) — this package only maps provider calls → `AiActEvent.*`.

## Install

```bash
pnpm add @sigigo/sdk @sigigo/integrations-openai openai
```

## Usage (Azure OpenAI EU)

```ts
import OpenAI from "openai";
import { SigigoClient } from "@sigigo/sdk";
import { wrapOpenAI } from "@sigigo/integrations-openai";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://eu-api.sigigo.com",
  // Composes eu_high_risk_ai + fail_closed + industry.financial_services policy
  industryPreset: "financial_services",
});

const openai = new OpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  baseURL: process.env.AZURE_OPENAI_ENDPOINT, // e.g. West Europe / Sweden Central
});

wrapOpenAI(openai, {
  systemId: "credit-scoring-v3",
  gpaiProvider: "azure_openai",
  actor: { id: "credit-engine", type: "service" },
});

const completion = await openai.chat.completions.create({
  model: process.env.AZURE_OPENAI_DEPLOYMENT!,
  messages: [{ role: "user", content: "…" }],
});
```

Each call emits:

1. `ai_act.inference_started`
2. `ai_act.input_received` (`input_hash` commitment over messages)
3. `ai_act.output_generated` (`output_hash` commitment)
4. `ai_act.inference_completed` (`latency_ms`, `status`)

Wrapping twice is a no-op. Streaming completions are supported — evidence emits after the stream finishes.

When the client has an `industryPreset`, sessions inherit `policy_id` (e.g. `industry.financial_services`) unless you pass `policyId` to `wrapOpenAI`.

## Reference example

Mock-first wrap → pack → offline verify:

- [`examples/integration-references/openai`](../../examples/integration-references/openai)
- Full OpenAI product walkthrough: [`examples/drop-in-evidence-quickstart`](../../examples/drop-in-evidence-quickstart)

```bash
pnpm --filter @sigigo/example-integration-references quickstart:openai
```

## Non-goals

- Log search / SIEM
- Re-implementing canonicalize or crypto (use `@sigigo/sdk`)
- Provider-agnostic gateways — use [`@sigigo/integrations-openrouter`](../integrations-openrouter) for OpenRouter routing, or LiteLLM later
