# OpenAI / Azure OpenAI reference

Instruments OpenAI-compatible `chat.completions.create` with `@sigigo/integrations-openai`, then builds and verifies an evidence pack.

**Source:** [`src/openai/run.ts`](../src/openai/run.ts)  
**Package:** [`@sigigo/integrations-openai`](../../../packages/integrations-openai)

## What this demo does

1. Creates a duck-typed OpenAI client (mocked completion)
2. Calls `wrapOpenAI` with `gpaiProvider: "azure_openai"`
3. Runs one chat completion → four `ai_act.*` events
4. Builds a pack, verifies **PASS**, tampers `output_hash`, verifies **FAIL**

Event chain:

```text
ai_act.inference_started
ai_act.input_received
ai_act.output_generated
ai_act.inference_completed
```

## Run

From the monorepo root (after [building dependencies](../README.md#build-dependencies-once)):

```bash
pnpm --filter @sigigo/example-integration-references quickstart:openai
```

Keep the pack:

```bash
pnpm --filter @sigigo/example-integration-references exec \
  tsx src/openai/run.ts --keep --out ./EvidencePacks/openai
```

## Expected output

```text
[openai]
  Emits:             4
  Actions:           ai_act.inference_started → … → ai_act.inference_completed
  Verify (clean):    PASS
  Verify (tampered): FAIL (expected)
```

## Pattern to copy

```ts
import OpenAI from "openai";
import { SigigoClient } from "@sigigo/sdk";
import { wrapOpenAI } from "@sigigo/integrations-openai";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://eu-api.sigigo.com",
  industryPreset: "financial_services",
});

const openai = new OpenAI({
  apiKey: process.env.AZURE_OPENAI_API_KEY,
  baseURL: process.env.AZURE_OPENAI_ENDPOINT,
});

wrapOpenAI(openai, {
  systemId: "credit-scoring-v3",
  gpaiProvider: "azure_openai",
  actor: { id: "credit-engine", type: "service" },
});

await openai.chat.completions.create({
  model: process.env.AZURE_OPENAI_DEPLOYMENT!,
  messages: [{ role: "user", content: "…" }],
});
```

Azure OpenAI uses the same wrapper: set the OpenAI SDK `baseURL` / API version for your EU region and pass `gpaiProvider: "azure_openai"`.

## See also

- Package README: [`packages/integrations-openai`](../../../packages/integrations-openai/README.md)
- Longer OpenAI product walkthrough: [`../../drop-in-evidence-quickstart`](../../drop-in-evidence-quickstart)
