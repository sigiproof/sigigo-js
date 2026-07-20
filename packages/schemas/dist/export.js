import { z } from "zod";
export const createEvidencePackExportRequestSchema = z
    .object({
    batch_id: z.string().min(1).optional(),
    event_ids: z.array(z.string().min(1)).min(1).optional(),
    system_id: z.string().min(1).optional(),
    required_steps: z.array(z.string().min(1)).optional(),
    /** When false, omit inline pack body (download via signed URL). Default true. */
    include_pack: z.boolean().optional(),
})
    .refine((value) => Boolean(value.batch_id) || Boolean(value.event_ids?.length), {
    message: "Provide batch_id or event_ids",
});
export const evidenceExportStatusSchema = z.enum(["ready", "failed"]);
export const evidenceExportSchema = z.object({
    exportId: z.string().min(1),
    tenantId: z.string().min(1),
    status: evidenceExportStatusSchema,
    packS3Key: z.string().min(1),
    batchId: z.string().optional(),
    eventIds: z.array(z.string().min(1)).optional(),
    systemId: z.string().optional(),
    eventCount: z.number().int().nonnegative(),
    createdAt: z.string().datetime(),
    updatedAt: z.string().datetime(),
});
//# sourceMappingURL=export.js.map