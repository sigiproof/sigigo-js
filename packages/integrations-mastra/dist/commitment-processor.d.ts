import { SigigoClient } from "@sigigo/sdk";
import type { MastraExportedSpan, SigigoCommitmentProcessorOptions } from "./types.js";
/**
 * Mastra `spanOutputProcessors` compatible processor: replaces sensitive
 * input/output fields with Sigigo commitment hashes before export.
 *
 * Duck-typed — no hard dependency on `@mastra/observability`.
 */
export declare class SigigoCommitmentProcessor {
    readonly name = "sigigo-commitment";
    private readonly sigigo;
    private readonly sensitiveKeys;
    constructor(options?: SigigoCommitmentProcessorOptions & {
        sigigo?: SigigoClient;
    });
    process(span?: MastraExportedSpan): MastraExportedSpan | undefined;
    shutdown(): Promise<void>;
    private commitValue;
    private commitObjectFields;
}
//# sourceMappingURL=commitment-processor.d.ts.map