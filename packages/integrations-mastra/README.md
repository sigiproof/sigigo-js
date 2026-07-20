# `@sigigo/integrations-mastra`

Thin L3 Mastra Observability exporter that maps agent / model / tool spans to signed EU AI Act `ai_act.*` evidence (Epic **7.5e**, Track US freemium).

Proof logic lives in [`@sigigo/sdk`](../sdk/core) — this package only maps Mastra spans → `AiActEvent.*`.

## Install

```bash
pnpm add @sigigo/sdk @sigigo/integrations-mastra
# Mastra apps also need their usual observability packages:
pnpm add @mastra/core @mastra/observability
```

## Freemium quickstart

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

## Span → evidence mapping

| Mastra span | Sigigo event(s) |
|-------------|-----------------|
| `agent_run` / `workflow_run` started | `ai_act.inference_started` |
| `model_generation` / `model_inference` ended | `ai_act.input_received` + `output_generated` (commitment hashes) |
| `tool_call` / `mcp_tool_call` ended | `ai_act.action_executed` |
| `agent_run` / `workflow_run` ended | `ai_act.inference_completed` |
| `model_chunk` | skipped |

`traceId` becomes `session_id` / `completion_key` so tool and model spans link to the same agent run.

## Reference example

Mock-first span stream → pack → offline verify (no live Mastra runtime required):

- [`examples/integration-references/mastra`](../../examples/integration-references/mastra)

```bash
pnpm --filter @sigigo/example-integration-references quickstart:mastra
```

## Non-goals

- Replacing Mastra Studio / DuckDB observability storage
- Log search / SIEM
- Re-implementing canonicalize or crypto (use `@sigigo/sdk`)
