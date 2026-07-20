import { z } from "zod";
export declare const actorTypeSchema: z.ZodEnum<["user", "system", "admin", "service"]>;
export declare const submitEventActorSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<["user", "system", "admin", "service"]>;
    email: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    id: string;
    type: "user" | "system" | "admin" | "service";
    email?: string | undefined;
}, {
    id: string;
    type: "user" | "system" | "admin" | "service";
    email?: string | undefined;
}>;
export declare const submitEventResourceSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodString;
}, "strip", z.ZodTypeAny, {
    id: string;
    type: string;
}, {
    id: string;
    type: string;
}>;
export declare const submitEventRequestSchema: z.ZodObject<{
    event_type: z.ZodString;
    actor: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<["user", "system", "admin", "service"]>;
        email: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    }, {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    }>>;
    action: z.ZodString;
    resource: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        type: string;
    }, {
        id: string;
        type: string;
    }>>;
    timestamp: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    event_type: string;
    action: string;
    timestamp: string;
    actor?: {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    } | undefined;
    resource?: {
        id: string;
        type: string;
    } | undefined;
    metadata?: Record<string, unknown> | undefined;
}, {
    event_type: string;
    action: string;
    timestamp: string;
    actor?: {
        id: string;
        type: "user" | "system" | "admin" | "service";
        email?: string | undefined;
    } | undefined;
    resource?: {
        id: string;
        type: string;
    } | undefined;
    metadata?: Record<string, unknown> | undefined;
}>;
export type SubmitEventRequest = z.infer<typeof submitEventRequestSchema>;
//# sourceMappingURL=submit-event.d.ts.map