import { describe, expect, it } from "vitest";
import { runDropInQuickstart } from "./run.js";

describe("Epic 7.30 drop-in evidence quickstart", () => {
  it("completes wrap → pack → PASS → tamper FAIL under 15 minutes", async () => {
    const result = await runDropInQuickstart();

    expect(result.emitCount).toBe(4);
    expect(result.verifyPass).toBe(true);
    expect(result.verifyFailAfterTamper).toBe(true);
    expect(result.packId).toBe("pack_drop_in_quickstart");
    // Bound far under the 15-minute product promise (CI smoke).
    expect(result.elapsedMs).toBeLessThan(60_000);
  });
});
