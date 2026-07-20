# Mastra reference

Maps Mastra Observability spans to signed `ai_act.*` evidence with `@sigigo/integrations-mastra` (`SigigoExporter`).

**Source:** [`src/mastra/run.ts`](../src/mastra/run.ts)  
**Package:** [`@sigigo/integrations-mastra`](../../../packages/integrations-mastra)

## What this demo does

1. Feeds a short span stream into `SigigoExporter` (no live Mastra runtime required)
2. Maps agent / model / tool spans onto five `ai_act.*` events
3. Builds a pack, verifies **PASS**, tampers, verifies **FAIL**

| Mastra span | Sigigo event(s) |
|-------------|-----------------|
| `agent_run` started | `ai_act.inference_started` |
| `model_generation` ended | `input_received` + `output_generated` |
| `tool_call` ended | `action_executed` |
| `agent_run` ended | `inference_completed` |

`traceId` becomes `session_id` / `completion_key` so model and tool spans join the same agent run.

## Run

```bash
pnpm --filter @sigigo/example-integration-references quickstart:mastra
```

Keep the pack:

```bash
pnpm --filter @sigigo/example-integration-references exec \
  tsx src/mastra/run.ts --keep --out ./EvidencePacks/mastra
```

## Expected output

```text
[mastra]
  Emits:             5
  Actions:           … → ai_act.action_executed → ai_act.inference_completed
  Verify (clean):    PASS
  Verify (tampered): FAIL (expected)
```

## Pattern to copy (real Mastra app)

```ts
import { Mastra } from "@mastra/core/mastra";
import { Observability, SensitiveDataFilter } from "@mastra/observability";
import { SigigoClient } from "@sigigo/sdk";
import {
  SigigoExporter,
  SigigoCommitmentProcessor,
} from "@sigigo/integrations-mastra";

SigigoClient.init({
  apiKey: process.env.SIGIGO_API_KEY!,
  baseUrl: process.env.SIGIGO_BASE_URL ?? "https://api.sigigo.com",
});

export const mastra = new Mastra({
  // …agents, workflows…
  observability: new Observability({
    configs: {
      default: {
        serviceName: "my-agent",
        exporters: [
          new SigigoExporter({ systemId: "support-agent-v1" }),
        ],
        spanOutputProcessors: [
          new SensitiveDataFilter(),
          new SigigoCommitmentProcessor(),
        ],
      },
    },
  }),
});
```

This reference feeds spans directly so the demo stays offline. In production, Mastra calls `exportTracingEvent` for you.

## See also

- Package README: [`packages/integrations-mastra`](../../../packages/integrations-mastra/README.md)
- Suite overview: [`../README.md`](../README.md)
