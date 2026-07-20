import { describe, expect, it } from "vitest";
import { runAllIntegrationReferences } from "./run-all.js";

describe("integration reference examples", () => {
  it("runs openai, openrouter, vercel-ai, and mastra wrap → pack → verify", async () => {
    const results = await runAllIntegrationReferences();

    expect(results.map((r) => r.integration)).toEqual([
      "openai",
      "openrouter",
      "vercel-ai",
      "mastra",
    ]);

    for (const result of results) {
      expect(result.verifyPass).toBe(true);
      expect(result.verifyFailAfterTamper).toBe(true);
      expect(result.emitCount).toBeGreaterThanOrEqual(4);
      expect(result.actions).toContain("ai_act.inference_started");
      expect(result.actions).toContain("ai_act.inference_completed");
      expect(result.elapsedMs).toBeLessThan(60_000);
    }

    expect(results.find((r) => r.integration === "vercel-ai")?.actions).toContain(
      "ai_act.action_executed",
    );
    expect(results.find((r) => r.integration === "mastra")?.actions).toContain(
      "ai_act.action_executed",
    );
  });
});
