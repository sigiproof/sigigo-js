import { z } from "zod";
export declare const hashEventJobSchema: z.ZodObject<{
    type: z.ZodLiteral<"hash_event">;
    tenantId: z.ZodString;
    eventId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "hash_event";
    tenantId: string;
    eventId: string;
}, {
    type: "hash_event";
    tenantId: string;
    eventId: string;
}>;
export type HashEventJob = z.infer<typeof hashEventJobSchema>;
export declare const createBatchJobSchema: z.ZodObject<{
    type: z.ZodLiteral<"create_batch">;
    tenantId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "create_batch";
    tenantId: string;
}, {
    type: "create_batch";
    tenantId: string;
}>;
export type CreateBatchJob = z.infer<typeof createBatchJobSchema>;
export declare const anchorBatchJobSchema: z.ZodObject<{
    type: z.ZodLiteral<"anchor_batch">;
    tenantId: z.ZodString;
    batchId: z.ZodString;
}, "strip", z.ZodTypeAny, {
    type: "anchor_batch";
    tenantId: string;
    batchId: string;
}, {
    type: "anchor_batch";
    tenantId: string;
    batchId: string;
}>;
export type AnchorBatchJob = z.infer<typeof anchorBatchJobSchema>;
//# sourceMappingURL=jobs.d.ts.map