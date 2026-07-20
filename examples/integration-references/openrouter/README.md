# OpenRouter reference

Instruments an OpenAI-compatible client pointed at OpenRouter with `@sigigo/integrations-openrouter`. Stamps the **routed** model id from the response, not only the request slug.

**Source:** [`src/openrouter/run.ts`](../src/openrouter/run.ts)  
**Package:** [`@sigigo/integrations-openrouter`](../../../packages/integrations-openrouter)

## What this demo does

1. Mocks a completion whose response `model` differs from the request (`openrouter/auto` → `anthropic/claude-3.5-sonnet`)
2. Calls `wrapOpenRouter`
3. Emits four `ai_act.*` events with `integration_layer: "openrouter"`
4. Builds a pack, verifies **PASS**, tampers, verifies **FAIL**

Look for metadata on later events:

- `gpai_model_id` — routed model from the response
- `openrouter_requested_model` — what the app asked for
- `openrouter_provider` — upstream provider when present

## Run

```bash
pnpm --filter @sigigo/example-integration-references quickstart:openrouter
```

Keep the pack:

```bash
pnpm --filter @sigigo/example-integration-references exec \
  tsx src/openrouter/run.ts --keep --out ./EvidencePacks/openrouter
```

## Expected output

```text
[openrouter]
  Emits:             4
  Verify (clean):    PASS
  Verify (tampered): FAIL (expected)
```

## Pattern to copy

```ts
import OpenAI from "openai";
import { SigigoClient } from "@sigigo/sdk";
import { wrapOpenRouter } from "@sigigo/integrations-openrouter";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://api.sigigo.com",
});

const openrouter = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

wrapOpenRouter(openrouter, {
  systemId: "routing-demo-v1",
  actor: { id: "router-app", type: "service" },
});

await openrouter.chat.completions.create({
  model: "openrouter/auto",
  messages: [{ role: "user", content: "…" }],
});
```

## See also

- Package README: [`packages/integrations-openrouter`](../../../packages/integrations-openrouter/README.md)
- Suite overview: [`../README.md`](../README.md)
