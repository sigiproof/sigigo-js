# sigigo-js

Public TypeScript packages for [Sigigo](https://sigigo.com) — evidence infrastructure for the AI era.

> Hoisted from private `sigilog@4b121f3`. Do not develop here; open PRs against `sigiproof/sigilog`, then re-hoist.

## Install (npm)

```bash
pnpm add @sigigo/sdk @sigigo/integrations-openai
# also: @sigigo/integrations-openrouter | vercel-ai | mastra
#        @sigigo/schemas
```

## Packages

| Package | Role |
|---------|------|
| [`@sigigo/schemas`](./packages/schemas) | Shared Zod/types |
| [`@sigigo/sdk`](./packages/sdk) | Client proof library |
| [`@sigigo/integrations-openai`](./packages/integrations-openai) | OpenAI / Azure OpenAI wrap |
| [`@sigigo/integrations-openrouter`](./packages/integrations-openrouter) | OpenRouter wrap |
| [`@sigigo/integrations-vercel-ai`](./packages/integrations-vercel-ai) | Vercel AI SDK wrap |
| [`@sigigo/integrations-mastra`](./packages/integrations-mastra) | Mastra Observability exporter |

`@sigigo/verify` ships in a later hoist (Phase 2). Examples that call verify still list it as a workspace dependency — runnable end-to-end after that package is hoisted.

## Examples

See [`examples/`](./examples). From this repo:

```bash
pnpm install
# after @sigigo/verify is hoisted:
pnpm quickstart:integrations
```

## Publish

Releases are tagged (`v0.1.0`) and published by GitHub Actions via **npm Trusted Publishers** (OIDC). Workflow: [`.github/workflows/publish.yml`](./.github/workflows/publish.yml).

## License

MIT
