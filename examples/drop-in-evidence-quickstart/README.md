# Drop-in evidence quickstart

Prove the Sigigo capture loop in a few minutes with OpenAI / Azure OpenAI:

1. Wrap `chat.completions.create`
2. Emit automatic `ai_act.*` events via `@sigigo/sdk`
3. Build an evidence pack
4. Offline verify → **PASS**
5. Tamper one field → verify **FAIL**

Runs **offline with mocks** by default. No API keys required.

For the same loop on OpenRouter, Vercel AI, and Mastra, see [`../integration-references`](../integration-references).

## Prerequisites

- Node.js 20+
- pnpm 9+
- Commands below run from the **monorepo root**

## Run

```bash
pnpm install
pnpm --filter @sigigo/schemas build
pnpm --filter @sigigo/sdk build
pnpm --filter @sigigo/blockchain build
pnpm --filter @sigigo/integrations-openai build
pnpm --filter @sigigo/verify build

pnpm --filter @sigigo/example-drop-in-evidence-quickstart quickstart
# or from root:
pnpm quickstart:drop-in
```

Keep the pack on disk and re-verify with the CLI:

```bash
pnpm --filter @sigigo/example-drop-in-evidence-quickstart exec \
  tsx src/run.ts --keep --out ./EvidencePack

pnpm --filter @sigigo/verify exec node dist/cli.js ./EvidencePack
```

## Test

```bash
pnpm --filter @sigigo/example-drop-in-evidence-quickstart test
```

## Expected output

```text
Emits:              4 ai_act.* events
Verify (clean):     PASS
Verify (tampered):  FAIL (expected)
Elapsed:            <few hundred ms>
```

## Going live (optional)

| Env | Purpose |
|-----|---------|
| `SIGIGO_API_KEY` | Bearer `keyId.secret` |
| `SIGIGO_BASE_URL` | Sigigo API base URL |
| `AZURE_OPENAI_DEPLOYMENT` | Deployment / model id stamped on metadata |

The quickstart still mocks the model response. Swap in the official `openai` client + `wrapOpenAI` as shown in [`@sigigo/integrations-openai`](../../packages/integrations-openai/README.md).

## Related

- [`@sigigo/sdk`](../../packages/sdk/core)
- [`@sigigo/integrations-openai`](../../packages/integrations-openai)
- [`@sigigo/verify`](../../packages/verify)
- All loggers: [`../integration-references`](../integration-references)
- [sigigo.com](https://sigigo.com)
