import { z } from "zod";
export const actorTypeSchema = z.enum(["user", "system", "admin", "service"]);
export const submitEventActorSchema = z.object({
    id: z.string().min(1),
    type: actorTypeSchema,
    email: z.string().email().optional(),
});
export const submitEventResourceSchema = z.object({
    id: z.string().min(1),
    type: z.string().min(1),
});
export const submitEventRequestSchema = z.object({
    event_type: z.string().min(1),
    actor: submitEventActorSchema.optional(),
    action: z.string().min(1),
    resource: submitEventResourceSchema.optional(),
    timestamp: z.string().datetime(),
    metadata: z.record(z.unknown()).optional(),
});
//# sourceMappingURL=submit-event.js.map