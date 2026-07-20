# Integration references

Reference implementations for every shipped Sigigo integration logger. Each demo is mock-first and CI-safe: **no API keys required**.

Use this folder when you want a concrete, copyable pattern for a specific stack (OpenAI, OpenRouter, Vercel AI SDK, or Mastra). For a single OpenAI-focused product walkthrough, see also [`../drop-in-evidence-quickstart`](../drop-in-evidence-quickstart).

## What each demo proves

1. Instrument the integration (`wrap*` or `SigigoExporter`)
2. Emit an `ai_act.*` evidence chain via `@sigigo/sdk`
3. Build a portable evidence pack with `@sigigo/verify`
4. Offline verify → **PASS**
5. Tamper one field → verify **FAIL**

| Integration | npm package | Guide | Script |
|-------------|-------------|-------|--------|
| OpenAI / Azure OpenAI | [`@sigigo/integrations-openai`](../../packages/integrations-openai) | [openai/](./openai) | `quickstart:openai` |
| OpenRouter | [`@sigigo/integrations-openrouter`](../../packages/integrations-openrouter) | [openrouter/](./openrouter) | `quickstart:openrouter` |
| Vercel AI SDK | [`@sigigo/integrations-vercel-ai`](../../packages/integrations-vercel-ai) | [vercel-ai/](./vercel-ai) | `quickstart:vercel-ai` |
| Mastra | [`@sigigo/integrations-mastra`](../../packages/integrations-mastra) | [mastra/](./mastra) | `quickstart:mastra` |

## Prerequisites

- Node.js 20+
- pnpm 9+
- Run commands from the **monorepo root** (`sigilog/`)

## Build dependencies (once)

```bash
pnpm install
pnpm --filter @sigigo/schemas build
pnpm --filter @sigigo/sdk build
pnpm --filter @sigigo/blockchain build
pnpm --filter @sigigo/integrations-openai build
pnpm --filter @sigigo/integrations-openrouter build
pnpm --filter @sigigo/integrations-vercel-ai build
pnpm --filter @sigigo/integrations-mastra build
pnpm --filter @sigigo/verify build
```

## Run all references

```bash
pnpm quickstart:integrations
# equivalent:
pnpm --filter @sigigo/example-integration-references quickstart
```

Expected summary:

```text
[openai]     Emits: 4  · Verify PASS · Tamper FAIL
[openrouter] Emits: 4  · Verify PASS · Tamper FAIL
[vercel-ai]  Emits: 5  · includes action_executed
[mastra]     Emits: 5  · includes action_executed
Summary: 4 references — ALL OK
```

## Run one integration

```bash
pnpm --filter @sigigo/example-integration-references quickstart:openai
pnpm --filter @sigigo/example-integration-references quickstart:openrouter
pnpm --filter @sigigo/example-integration-references quickstart:vercel-ai
pnpm --filter @sigigo/example-integration-references quickstart:mastra
```

## Keep evidence packs on disk

```bash
pnpm --filter @sigigo/example-integration-references exec \
  tsx src/run-all.ts --keep --out ./EvidencePacks
```

Then re-verify a pack with the CLI:

```bash
pnpm --filter @sigigo/verify exec node dist/cli.js ./EvidencePacks/openai
```

## Tests

```bash
pnpm --filter @sigigo/example-integration-references test
```

## Layout

```text
integration-references/
  README.md                 ← you are here
  openai/README.md          ← public guide per logger
  openrouter/README.md
  vercel-ai/README.md
  mastra/README.md
  src/
    shared/harness.ts       ← pack + verify + tamper
    openai/run.ts
    openrouter/run.ts
    vercel-ai/run.ts
    mastra/run.ts
    run-all.ts
```

## Going live (optional)

These demos mock the model/agent and Sigigo HTTP emit so CI stays green. To point at real services:

| Variable | Purpose |
|----------|---------|
| `SIGIGO_API_KEY` | API key (`keyId.secret`) |
| `SIGIGO_BASE_URL` | Sigigo API base URL |

Replace the mock create/export handlers in the relevant `src/*/run.ts` with the real SDK client for that stack. Package READMEs under `packages/integrations-*` show production wiring.

## Related

- [`@sigigo/sdk`](../../packages/sdk/core) — client proof library
- [`@sigigo/verify`](../../packages/verify) — evidence pack + offline verify CLI
- [sigigo.com](https://sigigo.com) — product docs and integration guides
