# `@sigigo/integrations-vercel-ai`

Thin L2/L3 wrapper that emits an EU AI Act `ai_act.*` inference chain around Vercel AI SDK `generateText` and `streamText` (Epic **7.5**, Track US freemium).

Proof logic lives in [`@sigigo/sdk`](../sdk/core) — this package maps AI SDK calls → `AiActEvent.*`.

## Install

```bash
pnpm add @sigigo/sdk @sigigo/integrations-vercel-ai ai
```

## Freemium quickstart

```ts
import { generateText as aiGenerateText, streamText as aiStreamText } from "ai";
import { openai } from "@ai-sdk/openai";
import { SigigoClient } from "@sigigo/sdk";
import { wrapVercelAI } from "@sigigo/integrations-vercel-ai";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://api.sigigo.com",
});

const { generateText, streamText } = wrapVercelAI(
  { generateText: aiGenerateText, streamText: aiStreamText },
  { systemId: "web-agent-v1" },
);

const { text } = await generateText({
  model: openai("gpt-4o"),
  prompt: "Summarize the ticket",
});
```

Each `generateText` emits:

1. `ai_act.inference_started` (`integration_layer: "vercel-ai"`)
2. `ai_act.input_received` (`input_hash` commitment)
3. `ai_act.action_executed` — once per tool call when present
4. `ai_act.output_generated` (`output_hash`)
5. `ai_act.inference_completed` (`latency_ms`, `status`)

`streamText` emits the same chain when the AI SDK `onFinish` callback runs (your own `onFinish` still runs afterward).

Wrapping twice is a no-op. Returns a **new** object — it does not mutate the `ai` module exports.

## Reference example

Mock-first wrap → pack → offline verify (includes a tool `action_executed`):

- [`examples/integration-references/vercel-ai`](../../examples/integration-references/vercel-ai)

```bash
pnpm --filter @sigigo/example-integration-references quickstart:vercel-ai
```

## Non-goals

- Log search / SIEM
- Replacing `@sigigo/integrations-openai` when you call the OpenAI client directly (compose: capture at one boundary)
- Re-implementing canonicalize or crypto (use `@sigigo/sdk`)
