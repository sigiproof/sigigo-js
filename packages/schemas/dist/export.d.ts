import { z } from "zod";
export declare const createEvidencePackExportRequestSchema: z.ZodEffects<z.ZodObject<{
    batch_id: z.ZodOptional<z.ZodString>;
    event_ids: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    system_id: z.ZodOptional<z.ZodString>;
    required_steps: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    /** When false, omit inline pack body (download via signed URL). Default true. */
    include_pack: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    system_id?: string | undefined;
    batch_id?: string | undefined;
    event_ids?: string[] | undefined;
    required_steps?: string[] | undefined;
    include_pack?: boolean | undefined;
}, {
    system_id?: string | undefined;
    batch_id?: string | undefined;
    event_ids?: string[] | undefined;
    required_steps?: string[] | undefined;
    include_pack?: boolean | undefined;
}>, {
    system_id?: string | undefined;
    batch_id?: string | undefined;
    event_ids?: string[] | undefined;
    required_steps?: string[] | undefined;
    include_pack?: boolean | undefined;
}, {
    system_id?: string | undefined;
    batch_id?: string | undefined;
    event_ids?: string[] | undefined;
    required_steps?: string[] | undefined;
    include_pack?: boolean | undefined;
}>;
export type CreateEvidencePackExportRequest = z.infer<typeof createEvidencePackExportRequestSchema>;
export declare const evidenceExportStatusSchema: z.ZodEnum<["ready", "failed"]>;
export declare const evidenceExportSchema: z.ZodObject<{
    exportId: z.ZodString;
    tenantId: z.ZodString;
    status: z.ZodEnum<["ready", "failed"]>;
    packS3Key: z.ZodString;
    batchId: z.ZodOptional<z.ZodString>;
    eventIds: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
    systemId: z.ZodOptional<z.ZodString>;
    eventCount: z.ZodNumber;
    createdAt: z.ZodString;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "ready" | "failed";
    tenantId: string;
    updatedAt: string;
    exportId: string;
    packS3Key: string;
    eventCount: number;
    createdAt: string;
    systemId?: string | undefined;
    batchId?: string | undefined;
    eventIds?: string[] | undefined;
}, {
    status: "ready" | "failed";
    tenantId: string;
    updatedAt: string;
    exportId: string;
    packS3Key: string;
    eventCount: number;
    createdAt: string;
    systemId?: string | undefined;
    batchId?: string | undefined;
    eventIds?: string[] | undefined;
}>;
export type EvidenceExport = z.infer<typeof evidenceExportSchema>;
//# sourceMappingURL=export.d.ts.map