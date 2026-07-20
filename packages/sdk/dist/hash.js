import { createHash } from "node:crypto";
import { canonicalizeJson } from "./canonicalize.js";
/** SHA-256 hex digest of canonical JSON (prefixed `sha256:`). */
export function sha256Canonical(value) {
    const canonical = canonicalizeJson(value);
    const hex = createHash("sha256").update(canonical, "utf8").digest("hex");
    return `sha256:${hex}`;
}
/** SHA-256 hex digest of raw UTF-8 bytes (prefixed `sha256:`). */
export function sha256Utf8(value) {
    const hex = createHash("sha256").update(value, "utf8").digest("hex");
    return `sha256:${hex}`;
}
//# sourceMappingURL=hash.js.map