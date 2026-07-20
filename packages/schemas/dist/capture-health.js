import { z } from "zod";
export const CAPTURE_HEALTH_EVENT_TYPE = "ops";
export const captureHealthFaultReasons = [
    "sdk_disabled",
    "emit_failing",
    "flush_failing",
    "buffer_exhausted",
    "auth_failure",
    "integration_disabled",
];
export const captureHealthFaultReasonSchema = z.enum(captureHealthFaultReasons);
export const emitFailurePolicySchema = z.enum(["fail_open", "fail_closed"]);
export const captureHealthSnapshotSchema = z.object({
    tenantId: z.string().min(1),
    systemId: z.string().optional(),
    enabled: z.boolean(),
    lastSuccessfulEmitAt: z.string().datetime().nullable(),
    pendingBufferDepth: z.number().int().nonnegative(),
    lastError: z.string().nullable(),
    emitFailurePolicy: emitFailurePolicySchema,
    sdkVersion: z.string().min(1),
    lastHeartbeatAt: z.string().datetime().nullable(),
    lastFaultAt: z.string().datetime().nullable(),
    lastFaultReason: captureHealthFaultReasonSchema.nullable(),
    updatedAt: z.string().datetime(),
});
export const captureHealthHeartbeatRequestSchema = z.object({
    system_id: z.string().min(1).optional(),
    enabled: z.boolean(),
    last_successful_emit_at: z.string().datetime().nullable(),
    pending_buffer_depth: z.number().int().nonnegative(),
    last_error: z.string().nullable(),
    emit_failure_policy: emitFailurePolicySchema,
    sdk_version: z.string().min(1),
});
export const captureHealthFaultRequestSchema = z.object({
    system_id: z.string().min(1).optional(),
    enabled: z.boolean(),
    last_successful_emit_at: z.string().datetime().nullable(),
    pending_buffer_depth: z.number().int().nonnegative(),
    last_error: z.string().nullable(),
    emit_failure_policy: emitFailurePolicySchema,
    sdk_version: z.string().min(1),
    fault_reason: captureHealthFaultReasonSchema,
    fault_detail: z.string().optional(),
});
export const captureHealthStatusSchema = z.enum([
    "healthy",
    "degraded",
    "disabled",
    "stale",
    "unknown",
]);
export const captureHealthResponseSchema = z.object({
    capturing: z.boolean(),
    status: captureHealthStatusSchema,
    last_heartbeat_at: z.string().datetime().nullable(),
    last_successful_emit_at: z.string().datetime().nullable(),
    last_fault_at: z.string().datetime().nullable(),
    last_fault_reason: captureHealthFaultReasonSchema.nullable(),
    pending_buffer_depth: z.number().int().nonnegative().nullable(),
    emit_failure_policy: emitFailurePolicySchema.nullable(),
    enabled: z.boolean().nullable(),
    sdk_version: z.string().nullable(),
    system_id: z.string().nullable(),
});
export const captureHealthAckResponseSchema = z.object({
    status: z.literal("ok"),
    acknowledged_at: z.string().datetime(),
});
//# sourceMappingURL=capture-health.js.map