import { SigigoClient } from "@sigigo/sdk";
const DEFAULT_SENSITIVE_KEYS = [
    "prompt",
    "messages",
    "input",
    "output",
    "content",
    "text",
    "system",
    "password",
    "token",
    "apiKey",
    "authorization",
];
/**
 * Mastra `spanOutputProcessors` compatible processor: replaces sensitive
 * input/output fields with Sigigo commitment hashes before export.
 *
 * Duck-typed — no hard dependency on `@mastra/observability`.
 */
export class SigigoCommitmentProcessor {
    name = "sigigo-commitment";
    sigigo;
    sensitiveKeys;
    constructor(options = {}) {
        this.sigigo = options.sigigo ?? SigigoClient.getDefault();
        this.sensitiveKeys = new Set(options.sensitiveKeys ?? DEFAULT_SENSITIVE_KEYS);
    }
    process(span) {
        if (span === undefined)
            return undefined;
        return {
            ...span,
            input: this.commitValue(span.input),
            output: this.commitValue(span.output),
        };
    }
    async shutdown() {
        // no-op
    }
    commitValue(value) {
        if (value === undefined || value === null)
            return value;
        // Top-level string payloads (entire input/output) are always committed.
        if (typeof value === "string") {
            return this.sigigo.commitment(value);
        }
        if (Array.isArray(value)) {
            return value.map((item) => this.commitObjectFields(item));
        }
        if (typeof value === "object") {
            return this.commitObjectFields(value);
        }
        return value;
    }
    commitObjectFields(value) {
        if (value === undefined || value === null)
            return value;
        if (Array.isArray(value)) {
            return value.map((item) => this.commitObjectFields(item));
        }
        if (typeof value !== "object")
            return value;
        const record = value;
        const out = {};
        for (const [key, child] of Object.entries(record)) {
            if (this.sensitiveKeys.has(key)) {
                out[key] = this.sigigo.commitment(child);
            }
            else if (child !== null && typeof child === "object") {
                out[key] = this.commitObjectFields(child);
            }
            else {
                out[key] = child;
            }
        }
        return out;
    }
}
//# sourceMappingURL=commitment-processor.js.map