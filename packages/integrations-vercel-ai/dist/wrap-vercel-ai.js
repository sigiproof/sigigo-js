import { AiActEvent, SigigoClient } from "@sigigo/sdk";
import { SIGIGO_VERCEL_AI_WRAPPED, } from "./types.js";
const INTEGRATION_LAYER = "vercel-ai";
function resolveClient(options) {
    return options.sigigo ?? SigigoClient.getDefault();
}
function asRecord(value) {
    return value !== null && typeof value === "object"
        ? value
        : {};
}
function extractPrompt(params) {
    if (params.prompt !== undefined)
        return params.prompt;
    if (params.messages !== undefined)
        return params.messages;
    return {
        system: params.system ?? null,
        prompt: params.prompt ?? null,
        messages: params.messages ?? null,
    };
}
function extractModelId(params) {
    const model = params.model;
    if (typeof model === "string" && model.length > 0)
        return model;
    const record = asRecord(model);
    if (typeof record.modelId === "string" && record.modelId.length > 0) {
        return record.modelId;
    }
    if (typeof record.model === "string" && record.model.length > 0) {
        return record.model;
    }
    return undefined;
}
function extractProvider(params, fallback) {
    const model = asRecord(params.model);
    const provider = typeof model.provider === "string"
        ? model.provider
        : typeof asRecord(model.config).provider === "string"
            ? asRecord(model.config).provider
            : undefined;
    return provider && provider.length > 0 ? provider : fallback;
}
function extractText(result) {
    if (typeof result.text === "string")
        return result.text;
    if (typeof result.object !== "undefined")
        return result.object;
    return result;
}
function extractToolCalls(result) {
    const out = [];
    const push = (value) => {
        const call = asRecord(value);
        if (typeof call.toolName === "string" && call.toolName.length > 0) {
            const entry = {
                toolName: call.toolName,
            };
            if (typeof call.toolCallId === "string") {
                entry.toolCallId = call.toolCallId;
            }
            out.push(entry);
        }
    };
    if (Array.isArray(result.toolCalls)) {
        for (const call of result.toolCalls)
            push(call);
    }
    if (Array.isArray(result.steps)) {
        for (const step of result.steps) {
            const stepRecord = asRecord(step);
            if (Array.isArray(stepRecord.toolCalls)) {
                for (const call of stepRecord.toolCalls)
                    push(call);
            }
        }
    }
    return out;
}
/**
 * Thin L2/L3 wrapper: instruments Vercel AI SDK `generateText` / `streamText`
 * with an Article 12 inference event chain (plus `action_executed` for tools).
 *
 * Returns a new object with wrapped functions — does not mutate the `ai`
 * module namespace (ESM bindings are often read-only).
 */
export function wrapVercelAI(ai, options) {
    const marked = ai;
    if (marked[SIGIGO_VERCEL_AI_WRAPPED]) {
        return ai;
    }
    if (options.mode === "off") {
        return ai;
    }
    const sigigo = resolveClient(options);
    const originalGenerateText = ai.generateText.bind(ai);
    const originalStreamText = ai.streamText?.bind(ai);
    const wrapped = {
        generateText: async (...args) => {
            return runGenerateText(originalGenerateText, args, sigigo, options);
        },
    };
    if (originalStreamText !== undefined) {
        wrapped.streamText = (...args) => {
            return runStreamText(originalStreamText, args, sigigo, options);
        };
    }
    const result = { ...ai, ...wrapped };
    result[SIGIGO_VERCEL_AI_WRAPPED] = true;
    return result;
}
async function runGenerateText(original, args, sigigo, options) {
    const params = asRecord(args[0]);
    const ctx = beginInference(sigigo, options, params);
    await emitStarted(ctx.session, options.systemId, ctx.sessionId, ctx.baseMeta);
    await emitInput(ctx.session, sigigo, options.systemId, ctx.sessionId, params, ctx.baseMeta);
    try {
        const result = await original(...args);
        const record = asRecord(result);
        await emitToolActions(ctx.session, options.systemId, ctx.sessionId, record, ctx.baseMeta);
        await emitOutput(ctx.session, sigigo, options.systemId, ctx.sessionId, extractText(record), ctx.baseMeta);
        await emitCompleted(ctx.session, options.systemId, ctx.sessionId, ctx.baseMeta, Date.now() - ctx.startedAt, "completed");
        return result;
    }
    catch (err) {
        await emitCompleted(ctx.session, options.systemId, ctx.sessionId, {
            ...ctx.baseMeta,
            error: err instanceof Error ? err.name : "unknown_error",
        }, Date.now() - ctx.startedAt, "failed");
        throw err;
    }
}
function runStreamText(original, args, sigigo, options) {
    const params = asRecord(args[0]);
    const ctx = beginInference(sigigo, options, params);
    const userOnFinish = typeof params.onFinish === "function" ? params.onFinish : undefined;
    // Start evidence before the provider runs; onFinish waits so ordering stays
    // started → input → (tools) → output → completed even if the stream is fast.
    const prelude = (async () => {
        await emitStarted(ctx.session, options.systemId, ctx.sessionId, ctx.baseMeta);
        await emitInput(ctx.session, sigigo, options.systemId, ctx.sessionId, params, ctx.baseMeta);
    })();
    const nextParams = {
        ...params,
        onFinish: async (event) => {
            await prelude;
            const record = asRecord(event);
            try {
                await emitToolActions(ctx.session, options.systemId, ctx.sessionId, record, ctx.baseMeta);
                await emitOutput(ctx.session, sigigo, options.systemId, ctx.sessionId, extractText(record), ctx.baseMeta);
                await emitCompleted(ctx.session, options.systemId, ctx.sessionId, ctx.baseMeta, Date.now() - ctx.startedAt, "completed");
            }
            finally {
                if (userOnFinish !== undefined) {
                    await userOnFinish(event);
                }
            }
        },
    };
    const result = original(nextParams, ...args.slice(1));
    return attachStreamFailureHandling(result, prelude, async (err) => {
        await prelude;
        await emitCompleted(ctx.session, options.systemId, ctx.sessionId, {
            ...ctx.baseMeta,
            error: err instanceof Error ? err.name : "unknown_error",
        }, Date.now() - ctx.startedAt, "failed");
    });
}
function beginInference(sigigo, options, params) {
    const sessionId = (options.sessionId ?? (() => crypto.randomUUID()))();
    const modelId = extractModelId(params);
    const sessionInput = {
        systemId: options.systemId,
        sessionId,
        completionKey: sessionId,
    };
    if (options.actor !== undefined)
        sessionInput.actor = options.actor;
    if (options.policyId !== undefined) {
        sessionInput.policyId = options.policyId;
    }
    const session = sigigo.startSession(sessionInput);
    const baseMeta = {
        integration_layer: INTEGRATION_LAYER,
        capture_mode: "capture",
        gpai_provider: extractProvider(params, options.gpaiProvider ?? "vercel_ai"),
    };
    if (modelId !== undefined) {
        baseMeta.gpai_model_id = modelId;
    }
    return { session, sessionId, baseMeta, startedAt: Date.now() };
}
/**
 * If the stream result exposes a rejecting `text` promise (AI SDK), emit
 * failed completion when the stream errors before onFinish.
 */
function attachStreamFailureHandling(result, prelude, onFail) {
    const record = asRecord(result);
    const text = record.text;
    if (text !== null &&
        typeof text === "object" &&
        typeof text.then === "function") {
        void prelude
            .then(() => text)
            .catch(async (err) => {
            await onFail(err);
        });
    }
    return result;
}
async function emitStarted(session, systemId, sessionId, metadata) {
    await session.emit(AiActEvent.inferenceStarted({
        systemId,
        sessionId,
        metadata,
    }));
}
async function emitInput(session, sigigo, systemId, sessionId, params, metadata) {
    await session.emit(AiActEvent.inputReceived({
        systemId,
        sessionId,
        metadata: {
            ...metadata,
            input_hash: sigigo.commitment(extractPrompt(params)),
        },
    }));
}
async function emitToolActions(session, systemId, sessionId, result, metadata) {
    for (const call of extractToolCalls(result)) {
        const meta = {
            ...metadata,
            tool_name: call.toolName,
        };
        if (call.toolCallId !== undefined) {
            meta.tool_call_id = call.toolCallId;
        }
        await session.emit(AiActEvent.actionExecuted({
            systemId,
            sessionId,
            metadata: meta,
        }));
    }
}
async function emitOutput(session, sigigo, systemId, sessionId, output, metadata) {
    await session.emit(AiActEvent.outputGenerated({
        systemId,
        sessionId,
        metadata: {
            ...metadata,
            output_hash: sigigo.commitment(output),
        },
    }));
}
async function emitCompleted(session, systemId, sessionId, metadata, latencyMs, status) {
    await session.emit(AiActEvent.inferenceCompleted({
        systemId,
        sessionId,
        metadata: {
            ...metadata,
            latency_ms: latencyMs,
            status,
        },
    }));
}
//# sourceMappingURL=wrap-vercel-ai.js.map