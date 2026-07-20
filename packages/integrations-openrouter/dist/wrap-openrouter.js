import { AiActEvent, SigigoClient } from "@sigigo/sdk";
import { SIGIGO_OPENROUTER_WRAPPED, } from "./types.js";
const INTEGRATION_LAYER = "openrouter";
function resolveClient(options) {
    return options.sigigo ?? SigigoClient.getDefault();
}
function asRecord(value) {
    return value !== null && typeof value === "object"
        ? value
        : {};
}
function extractModel(params) {
    const model = params.model;
    return typeof model === "string" && model.length > 0 ? model : undefined;
}
function extractMessages(params) {
    return params.messages ?? params.input ?? null;
}
function extractOutputText(completion) {
    const choices = completion.choices;
    if (!Array.isArray(choices) || choices.length === 0) {
        return completion;
    }
    const first = asRecord(choices[0]);
    return first.message ?? first.delta ?? first;
}
/**
 * OpenRouter's differentiator vs direct OpenAI: stamp the *routed* model from
 * the response (and optional upstream provider), not only the request slug.
 */
function applyRoutedModelMeta(baseMeta, requestedModel, responseOrChunk) {
    const routedModel = extractModel(responseOrChunk);
    const meta = { ...baseMeta };
    if (routedModel !== undefined) {
        meta.gpai_model_id = routedModel;
        if (requestedModel !== undefined && requestedModel !== routedModel) {
            meta.openrouter_requested_model = requestedModel;
        }
    }
    else if (requestedModel !== undefined && meta.gpai_model_id === undefined) {
        meta.gpai_model_id = requestedModel;
    }
    const provider = typeof responseOrChunk.provider === "string"
        ? responseOrChunk.provider
        : undefined;
    if (provider !== undefined && provider.length > 0) {
        meta.openrouter_provider = provider;
    }
    return meta;
}
function isAsyncIterable(value) {
    return (value !== null &&
        typeof value === "object" &&
        Symbol.asyncIterator in value);
}
/**
 * Thin L2 wrapper: instruments OpenRouter (OpenAI-compatible)
 * `chat.completions.create` with an Article 12 inference event chain.
 * Mutates and returns the same client instance.
 *
 * Point the OpenAI SDK at OpenRouter:
 * `baseURL: "https://openrouter.ai/api/v1"`.
 *
 * Evidence includes the **routed** `gpai_model_id` from the response when
 * OpenRouter resolves a slug / fallback to a concrete upstream model.
 */
export function wrapOpenRouter(client, options) {
    const marked = client;
    if (marked[SIGIGO_OPENROUTER_WRAPPED]) {
        return client;
    }
    if (options.mode === "off") {
        return client;
    }
    const sigigo = resolveClient(options);
    const create = client.chat.completions.create.bind(client.chat.completions);
    client.chat.completions.create = async function sigigoWrappedCreate(...args) {
        const params = asRecord(args[0]);
        const sessionId = (options.sessionId ?? (() => crypto.randomUUID()))();
        const requestedModel = extractModel(params);
        const startedAt = Date.now();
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
            gpai_provider: options.gpaiProvider ?? "openrouter",
        };
        if (requestedModel !== undefined) {
            baseMeta.gpai_model_id = requestedModel;
            baseMeta.openrouter_requested_model = requestedModel;
        }
        await emitStarted(session, options.systemId, sessionId, baseMeta);
        await emitInput(session, sigigo, options.systemId, sessionId, params, baseMeta);
        try {
            const result = await create(...args);
            if (params.stream === true && isAsyncIterable(result)) {
                return wrapCompletionStream(result, requestedModel, async (accumulated, ok, routedMeta) => {
                    const latencyMs = Date.now() - startedAt;
                    const meta = { ...baseMeta, ...routedMeta };
                    if (ok) {
                        await emitOutput(session, sigigo, options.systemId, sessionId, accumulated, meta);
                    }
                    await emitCompleted(session, options.systemId, sessionId, meta, latencyMs, ok ? "completed" : "failed");
                });
            }
            const completion = asRecord(result);
            const routedMeta = applyRoutedModelMeta(baseMeta, requestedModel, completion);
            await emitOutput(session, sigigo, options.systemId, sessionId, extractOutputText(completion), routedMeta);
            await emitCompleted(session, options.systemId, sessionId, routedMeta, Date.now() - startedAt, "completed");
            return result;
        }
        catch (err) {
            await emitCompleted(session, options.systemId, sessionId, {
                ...baseMeta,
                error: err instanceof Error ? err.name : "unknown_error",
            }, Date.now() - startedAt, "failed");
            throw err;
        }
    };
    marked[SIGIGO_OPENROUTER_WRAPPED] = true;
    return client;
}
async function emitStarted(session, systemId, sessionId, metadata) {
    await session.emit(AiActEvent.inferenceStarted({
        systemId,
        sessionId,
        metadata,
    }));
}
async function emitInput(session, sigigo, systemId, sessionId, params, metadata) {
    const messages = extractMessages(params);
    await session.emit(AiActEvent.inputReceived({
        systemId,
        sessionId,
        metadata: {
            ...metadata,
            input_hash: sigigo.commitment(messages),
        },
    }));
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
/**
 * Proxy an async stream, accumulate delta content + last routed model, then
 * run `onFinally`.
 */
function wrapCompletionStream(stream, requestedModel, onFinally) {
    const chunks = [];
    let text = "";
    let routedMeta = {};
    return {
        async *[Symbol.asyncIterator]() {
            let ok = true;
            try {
                for await (const chunk of stream) {
                    chunks.push(chunk);
                    const record = asRecord(chunk);
                    // Merge across chunks — later chunks often omit provider / model.
                    routedMeta = {
                        ...routedMeta,
                        ...applyRoutedModelMeta(routedMeta, requestedModel, record),
                    };
                    const choice = asRecord(Array.isArray(record.choices)
                        ? record.choices[0]
                        : undefined);
                    const delta = asRecord(choice.delta);
                    if (typeof delta.content === "string") {
                        text += delta.content;
                    }
                    yield chunk;
                }
            }
            catch (err) {
                ok = false;
                await onFinally(text || chunks, false, routedMeta);
                throw err;
            }
            await onFinally(text || chunks, ok, routedMeta);
        },
    };
}
//# sourceMappingURL=wrap-openrouter.js.map