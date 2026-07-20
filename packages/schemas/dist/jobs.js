import { z } from "zod";
export const hashEventJobSchema = z.object({
    type: z.literal("hash_event"),
    tenantId: z.string().min(1),
    eventId: z.string().min(1),
});
export const createBatchJobSchema = z.object({
    type: z.literal("create_batch"),
    tenantId: z.string().min(1),
});
export const anchorBatchJobSchema = z.object({
    type: z.literal("anchor_batch"),
    tenantId: z.string().min(1),
    batchId: z.string().min(1),
});
//# sourceMappingURL=jobs.js.map