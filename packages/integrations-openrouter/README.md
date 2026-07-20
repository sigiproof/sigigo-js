# `@sigigo/integrations-openrouter`

Thin L2 wrapper that emits an EU AI Act `ai_act.*` inference chain around OpenRouter’s OpenAI-compatible `chat.completions.create`.

Proof logic lives in [`@sigigo/sdk`](../sdk/core) — this package maps routed provider calls → `AiActEvent.*` and stamps the **actual** `gpai_model_id` from the response (Epic **7.3b**).

## Install

```bash
pnpm add @sigigo/sdk @sigigo/integrations-openrouter openai
```

## Usage

```ts
import OpenAI from "openai";
import { SigigoClient } from "@sigigo/sdk";
import { wrapOpenRouter } from "@sigigo/integrations-openrouter";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://eu-api.sigigo.com",
  industryPreset: "financial_services",
});

const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

wrapOpenRouter(openrouter, {
  systemId: "routing-demo-v1",
  actor: { id: "router-app", type: "service" },
});

const completion = await openrouter.chat.completions.create({
  model: "openrouter/auto", // or "anthropic/claude-3.5-sonnet", …
  messages: [{ role: "user", content: "…" }],
});
```

Each call emits:

1. `ai_act.inference_started` (`integration_layer: "openrouter"`, requested model)
2. `ai_act.input_received` (`input_hash` commitment over messages)
3. `ai_act.output_generated` — **routed** `gpai_model_id` from the response, plus `openrouter_requested_model` / `openrouter_provider` when present
4. `ai_act.inference_completed` (`latency_ms`, `status`)

Wrapping twice is a no-op. Streaming completions are supported — evidence emits after the stream finishes, using the model id from stream chunks.

## Reference example

Mock-first wrap → pack → offline verify:

- [`examples/integration-references/openrouter`](../../examples/integration-references/openrouter)

```bash
pnpm --filter @sigigo/example-integration-references quickstart:openrouter
```

## Non-goals

- Log search / SIEM
- Re-implementing canonicalize or crypto (use `@sigigo/sdk`)
- Per-vendor wrappers for every upstream OpenRouter model (use this package at the OpenRouter boundary)
