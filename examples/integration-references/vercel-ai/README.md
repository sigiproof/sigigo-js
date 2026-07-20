# Vercel AI SDK reference

Instruments Vercel AI SDK `generateText` (and the same pattern for `streamText`) with `@sigigo/integrations-vercel-ai`. Tool calls become `ai_act.action_executed`.

**Source:** [`src/vercel-ai/run.ts`](../src/vercel-ai/run.ts)  
**Package:** [`@sigigo/integrations-vercel-ai`](../../../packages/integrations-vercel-ai)

## What this demo does

1. Wraps a mocked `generateText` that returns text **and** a tool call
2. Emits five `ai_act.*` events (inference chain + `action_executed`)
3. Builds a pack, verifies **PASS**, tampers, verifies **FAIL**

Event chain:

```text
ai_act.inference_started
ai_act.input_received
ai_act.action_executed          ← tool call
ai_act.output_generated
ai_act.inference_completed
```

`wrapVercelAI` returns a **new** object; it does not mutate the `ai` module exports.

## Run

```bash
pnpm --filter @sigigo/example-integration-references quickstart:vercel-ai
```

Keep the pack:

```bash
pnpm --filter @sigigo/example-integration-references exec \
  tsx src/vercel-ai/run.ts --keep --out ./EvidencePacks/vercel-ai
```

## Expected output

```text
[vercel-ai]
  Emits:             5
  Actions:           … → ai_act.action_executed → …
  Verify (clean):    PASS
  Verify (tampered): FAIL (expected)
```

## Pattern to copy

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

For streaming, evidence emits when the AI SDK `onFinish` callback runs (your own `onFinish` still runs afterward).

## See also

- Package README: [`packages/integrations-vercel-ai`](../../../packages/integrations-vercel-ai/README.md)
- Suite overview: [`../README.md`](../README.md)
