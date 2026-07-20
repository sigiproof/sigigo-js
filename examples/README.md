# Sigigo examples

Public, runnable demos for Sigigo evidence capture. Everything here is designed to work **offline with mocks** so you can clone the repo and prove the loop without API keys.

| Example | What it shows |
|---------|----------------|
| [`drop-in-evidence-quickstart`](./drop-in-evidence-quickstart) | End-to-end OpenAI wrap → evidence pack → offline verify (PASS) → tamper (FAIL) |
| [`integration-references`](./integration-references) | The same loop for **each** shipped integration: OpenAI, OpenRouter, Vercel AI, Mastra |

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io) 9+

From the repository root:

```bash
pnpm install
```

Build the packages an example depends on (each example README lists the exact filters), then run its `quickstart` script.

## What “success” means

Sigigo is **evidence infrastructure**, not a log viewer. A good demo:

1. Instruments a model or agent call
2. Emits structured `ai_act.*` events
3. Builds a portable evidence pack
4. Verifies the pack offline (**PASS**)
5. Changes one byte and verifies again (**FAIL**)

That last step is the point: independent verification without trusting the vendor that stored the events.

## Going further

- Integration packages: `packages/integrations-*`
- Client SDK: `packages/sdk/core` (`@sigigo/sdk`)
- Offline verify CLI: `packages/verify` (`@sigigo/verify`)
- Product site: [sigigo.com](https://sigigo.com)
