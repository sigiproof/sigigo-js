import { z } from "zod";
import { submitEventRequestSchema } from "./submit-event.js";
const merkleProofStepSchema = z.object({
    position: z.enum(["left", "right"]),
    hash: z.string().min(1),
});
export const verifyCheckIdSchema = z.enum([
    "manifest_present",
    "verify_md_present",
    "file_integrity",
    "event_hash",
    "merkle_inclusion",
    "proofs_present",
    "trust_present",
    "completion_consistency",
    "anchor_fields",
]);
export const verifyCheckResultSchema = z.object({
    id: verifyCheckIdSchema,
    passed: z.boolean(),
    detail: z.string(),
});
export const packEventRecordSchema = z.object({
    event_id: z.string().min(1),
    payload: submitEventRequestSchema,
    event_hash: z.string().min(1),
    event_signature: z.string().optional(),
    event_signature_key_id: z.string().optional(),
    batch_id: z.string().optional(),
});
export const packEventProofSchema = z.object({
    event_id: z.string().min(1),
    event_hash: z.string().min(1),
    merkle_root: z.string().min(1),
    proof: z.array(merkleProofStepSchema),
});
export const packTrustMaterialSchema = z.object({
    platform_keys: z
        .array(z.object({
        key_id: z.string().min(1),
        public_key_pem: z.string().optional(),
        note: z.string().optional(),
    }))
        .optional(),
    anchor: z
        .object({
        chain: z.string().optional(),
        contract_address: z.string().optional(),
        transaction_hash: z.string().optional(),
        batch_id: z.string().optional(),
        merkle_root: z.string().optional(),
    })
        .optional(),
    pack_mode: z.enum(["crypto_log", "crypto_log_anchored"]),
});
export const packCompletionSchema = z.object({
    completion_key: z.string().min(1),
    steps_observed: z.array(z.string().min(1)),
    steps_missing: z.array(z.string().min(1)),
    complete: z.boolean(),
    policy_id: z.string().optional(),
});
export const packManifestFileSchema = z.object({
    path: z.string().min(1),
    sha256: z.string().min(1),
});
export const packManifestSchema = z.object({
    pack_id: z.string().min(1),
    pack_version: z.literal("1.0"),
    created_at: z.string().datetime(),
    tenant_id: z.string().optional(),
    system_id: z.string().optional(),
    regime: z.string().optional(),
    files: z.array(packManifestFileSchema).min(1),
    event_count: z.number().int().nonnegative(),
    merkle_root: z.string().min(1),
    batch_id: z.string().min(1),
    ai_act_actions: z.array(z.string()),
});
export const evidencePackSchema = z.object({
    manifest: packManifestSchema,
    events: z.array(packEventRecordSchema).min(1),
    proofs: z.array(packEventProofSchema),
    trust: packTrustMaterialSchema,
    completion: packCompletionSchema.optional(),
    verify_md: z.string().min(1),
});
export const verifyEvidencePackRequestSchema = z.object({
    pack: evidencePackSchema,
    lookup_anchor: z.boolean().optional(),
});
export const verifyReportSchema = z.object({
    ok: z.boolean(),
    pack_id: z.string(),
    checks: z.array(verifyCheckResultSchema),
    failed: z.array(verifyCheckResultSchema),
});
export const anchorLookupResultSchema = z.object({
    attempted: z.boolean(),
    confirmed: z.boolean().optional(),
    detail: z.string().optional(),
});
export const verifyEvidencePackResponseSchema = verifyReportSchema.extend({
    anchor_lookup: anchorLookupResultSchema.optional(),
});
//# sourceMappingURL=verify.js.map