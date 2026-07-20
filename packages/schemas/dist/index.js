import { z } from "zod";
import { actorTypeSchema } from "./submit-event.js";
export const tenantStatusSchema = z.enum(["active", "suspended", "deleted"]);
export const blockchainModeSchema = z.enum([
    "shared",
    "tenant_dedicated",
    "disabled",
]);
export const tenantSchema = z.object({
    tenantId: z.string().min(1),
    name: z.string().min(1),
    status: tenantStatusSchema,
    retentionDays: z.number().int().positive(),
    legalHold: z.boolean(),
    kmsKeyId: z.string().min(1),
    blockchainMode: blockchainModeSchema,
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
});
export const apiKeyStatusSchema = z.enum(["active", "revoked"]);
export const apiKeySchema = z.object({
    apiKeyId: z.string().min(1),
    tenantId: z.string().min(1),
    hashedSecret: z.string().min(1),
    name: z.string().min(1),
    scopes: z.array(z.string()),
    status: apiKeyStatusSchema,
    createdAt: z.string().datetime(),
    revokedAt: z.string().datetime().optional(),
});
export { actorTypeSchema, submitEventActorSchema, submitEventResourceSchema, submitEventRequestSchema, } from "./submit-event.js";
export const eventStatusSchema = z.enum([
    "received",
    "hashed",
    "batched",
    "anchored",
    "failed",
]);
export const complianceEventSchema = z.object({
    tenantId: z.string().min(1),
    eventId: z.string().min(1),
    eventType: z.string().min(1),
    actorId: z.string().optional(),
    actorType: actorTypeSchema.optional(),
    resourceId: z.string().optional(),
    resourceType: z.string().optional(),
    action: z.string().min(1),
    eventTimestamp: z.string().datetime(),
    receivedAt: z.string().datetime(),
    canonicalPayloadS3Key: z.string().min(1),
    rawPayloadS3Key: z.string().min(1),
    eventHash: z.string(),
    hashAlgorithm: z.literal("SHA-256"),
    eventSignature: z.string().optional(),
    eventSignatureKeyId: z.string().optional(),
    batchId: z.string().optional(),
    merkleProofS3Key: z.string().optional(),
    status: eventStatusSchema,
    retentionUntil: z.string().datetime(),
    legalHold: z.boolean(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
});
export const submitEventResponseSchema = z.object({
    event_id: z.string().min(1),
    status: z.literal("received"),
    received_at: z.string().datetime(),
    receipt: z.object({
        canonical_hash_pending: z.literal(true),
    }),
});
export const getEventResponseSchema = z.object({
    event_id: z.string().min(1),
    status: eventStatusSchema,
    event_hash: z.string().optional(),
    event_signature: z.string().optional(),
    event_signature_key_id: z.string().optional(),
    batch_id: z.string().optional(),
    blockchain_transaction_hash: z.string().optional(),
    received_at: z.string().datetime(),
});
export const hashAlgorithmSchema = z.literal("SHA-256");
export const batchBlockchainStatusSchema = z.enum([
    "pending",
    "submitted",
    "confirmed",
    "failed",
    "disabled",
]);
export const batchSchema = z.object({
    batchId: z.string().min(1),
    tenantId: z.string().min(1),
    batchWindowStart: z.string().datetime(),
    batchWindowEnd: z.string().datetime(),
    eventCount: z.number().int().nonnegative(),
    merkleRoot: z.string().min(1),
    merkleTreeS3Key: z.string().min(1),
    batchSignature: z.string().min(1),
    batchSignatureKeyId: z.string().min(1),
    blockchainStatus: batchBlockchainStatusSchema,
    blockchainChain: z.string().optional(),
    blockchainContractAddress: z.string().optional(),
    blockchainTransactionHash: z.string().optional(),
    blockchainBlockNumber: z.number().int().optional(),
    blockchainSubmittedAt: z.string().datetime().optional(),
    blockchainConfirmedAt: z.string().datetime().optional(),
    confirmationCount: z.number().int().nonnegative().optional(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
});
export const merkleProofStepSchema = z.object({
    position: z.enum(["left", "right"]),
    hash: z.string().min(1),
});
export const roleSchema = z.enum([
    "owner",
    "admin",
    "developer",
    "auditor",
    "readonly",
]);
export * from "./jobs.js";
export * from "./ai-act.js";
export * from "./export.js";
export * from "./verify.js";
export * from "./capture-health.js";
//# sourceMappingURL=index.js.map