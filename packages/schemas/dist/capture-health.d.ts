import { z } from "zod";
export declare const CAPTURE_HEALTH_EVENT_TYPE: "ops";
export declare const captureHealthFaultReasons: readonly ["sdk_disabled", "emit_failing", "flush_failing", "buffer_exhausted", "auth_failure", "integration_disabled"];
export type CaptureHealthFaultReason = (typeof captureHealthFaultReasons)[number];
export declare const captureHealthFaultReasonSchema: z.ZodEnum<["sdk_disabled", "emit_failing", "flush_failing", "buffer_exhausted", "auth_failure", "integration_disabled"]>;
export declare const emitFailurePolicySchema: z.ZodEnum<["fail_open", "fail_closed"]>;
export declare const captureHealthSnapshotSchema: z.ZodObject<{
    tenantId: z.ZodString;
    systemId: z.ZodOptional<z.ZodString>;
    enabled: z.ZodBoolean;
    lastSuccessfulEmitAt: z.ZodNullable<z.ZodString>;
    pendingBufferDepth: z.ZodNumber;
    lastError: z.ZodNullable<z.ZodString>;
    emitFailurePolicy: z.ZodEnum<["fail_open", "fail_closed"]>;
    sdkVersion: z.ZodString;
    lastHeartbeatAt: z.ZodNullable<z.ZodString>;
    lastFaultAt: z.ZodNullable<z.ZodString>;
    lastFaultReason: z.ZodNullable<z.ZodEnum<["sdk_disabled", "emit_failing", "flush_failing", "buffer_exhausted", "auth_failure", "integration_disabled"]>>;
    updatedAt: z.ZodString;
}, "strip", z.ZodTypeAny, {
    tenantId: string;
    enabled: boolean;
    lastSuccessfulEmitAt: string | null;
    pendingBufferDepth: number;
    lastError: string | null;
    emitFailurePolicy: "fail_open" | "fail_closed";
    sdkVersion: string;
    lastHeartbeatAt: string | null;
    lastFaultAt: string | null;
    lastFaultReason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled" | null;
    updatedAt: string;
    systemId?: string | undefined;
}, {
    tenantId: string;
    enabled: boolean;
    lastSuccessfulEmitAt: string | null;
    pendingBufferDepth: number;
    lastError: string | null;
    emitFailurePolicy: "fail_open" | "fail_closed";
    sdkVersion: string;
    lastHeartbeatAt: string | null;
    lastFaultAt: string | null;
    lastFaultReason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled" | null;
    updatedAt: string;
    systemId?: string | undefined;
}>;
export type CaptureHealthSnapshot = z.infer<typeof captureHealthSnapshotSchema>;
export declare const captureHealthHeartbeatRequestSchema: z.ZodObject<{
    system_id: z.ZodOptional<z.ZodString>;
    enabled: z.ZodBoolean;
    last_successful_emit_at: z.ZodNullable<z.ZodString>;
    pending_buffer_depth: z.ZodNumber;
    last_error: z.ZodNullable<z.ZodString>;
    emit_failure_policy: z.ZodEnum<["fail_open", "fail_closed"]>;
    sdk_version: z.ZodString;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number;
    last_error: string | null;
    emit_failure_policy: "fail_open" | "fail_closed";
    sdk_version: string;
    system_id?: string | undefined;
}, {
    enabled: boolean;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number;
    last_error: string | null;
    emit_failure_policy: "fail_open" | "fail_closed";
    sdk_version: string;
    system_id?: string | undefined;
}>;
export type CaptureHealthHeartbeatRequest = z.infer<typeof captureHealthHeartbeatRequestSchema>;
export declare const captureHealthFaultRequestSchema: z.ZodObject<{
    system_id: z.ZodOptional<z.ZodString>;
    enabled: z.ZodBoolean;
    last_successful_emit_at: z.ZodNullable<z.ZodString>;
    pending_buffer_depth: z.ZodNumber;
    last_error: z.ZodNullable<z.ZodString>;
    emit_failure_policy: z.ZodEnum<["fail_open", "fail_closed"]>;
    sdk_version: z.ZodString;
    fault_reason: z.ZodEnum<["sdk_disabled", "emit_failing", "flush_failing", "buffer_exhausted", "auth_failure", "integration_disabled"]>;
    fault_detail: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number;
    last_error: string | null;
    emit_failure_policy: "fail_open" | "fail_closed";
    sdk_version: string;
    fault_reason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled";
    system_id?: string | undefined;
    fault_detail?: string | undefined;
}, {
    enabled: boolean;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number;
    last_error: string | null;
    emit_failure_policy: "fail_open" | "fail_closed";
    sdk_version: string;
    fault_reason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled";
    system_id?: string | undefined;
    fault_detail?: string | undefined;
}>;
export type CaptureHealthFaultRequest = z.infer<typeof captureHealthFaultRequestSchema>;
export declare const captureHealthStatusSchema: z.ZodEnum<["healthy", "degraded", "disabled", "stale", "unknown"]>;
export declare const captureHealthResponseSchema: z.ZodObject<{
    capturing: z.ZodBoolean;
    status: z.ZodEnum<["healthy", "degraded", "disabled", "stale", "unknown"]>;
    last_heartbeat_at: z.ZodNullable<z.ZodString>;
    last_successful_emit_at: z.ZodNullable<z.ZodString>;
    last_fault_at: z.ZodNullable<z.ZodString>;
    last_fault_reason: z.ZodNullable<z.ZodEnum<["sdk_disabled", "emit_failing", "flush_failing", "buffer_exhausted", "auth_failure", "integration_disabled"]>>;
    pending_buffer_depth: z.ZodNullable<z.ZodNumber>;
    emit_failure_policy: z.ZodNullable<z.ZodEnum<["fail_open", "fail_closed"]>>;
    enabled: z.ZodNullable<z.ZodBoolean>;
    sdk_version: z.ZodNullable<z.ZodString>;
    system_id: z.ZodNullable<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    status: "unknown" | "healthy" | "degraded" | "disabled" | "stale";
    system_id: string | null;
    enabled: boolean | null;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number | null;
    emit_failure_policy: "fail_open" | "fail_closed" | null;
    sdk_version: string | null;
    capturing: boolean;
    last_heartbeat_at: string | null;
    last_fault_at: string | null;
    last_fault_reason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled" | null;
}, {
    status: "unknown" | "healthy" | "degraded" | "disabled" | "stale";
    system_id: string | null;
    enabled: boolean | null;
    last_successful_emit_at: string | null;
    pending_buffer_depth: number | null;
    emit_failure_policy: "fail_open" | "fail_closed" | null;
    sdk_version: string | null;
    capturing: boolean;
    last_heartbeat_at: string | null;
    last_fault_at: string | null;
    last_fault_reason: "sdk_disabled" | "emit_failing" | "flush_failing" | "buffer_exhausted" | "auth_failure" | "integration_disabled" | null;
}>;
export type CaptureHealthResponse = z.infer<typeof captureHealthResponseSchema>;
export declare const captureHealthAckResponseSchema: z.ZodObject<{
    status: z.ZodLiteral<"ok">;
    acknowledged_at: z.ZodString;
}, "strip", z.ZodTypeAny, {
    status: "ok";
    acknowledged_at: string;
}, {
    status: "ok";
    acknowledged_at: string;
}>;
export type CaptureHealthAckResponse = z.infer<typeof captureHealthAckResponseSchema>;
//# sourceMappingURL=capture-health.d.ts.map