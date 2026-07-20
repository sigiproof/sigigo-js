import { AiActEvent, SigigoClient } from "@sigigo/sdk";
import { SIGIGO_OPENAI_WRAPPED, } from "./types.js";
const INTEGRATION_LAYER = "openai";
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
function isAsyncIterable(value) {
    return (value !== null &&
        typeof value === "object" &&
        Symbol.asyncIterator in value);
}
/**
 * Thin L2 wrapper: instruments `chat.completions.create` with an Article 12
 * inference event chain. Mutates and returns the same client instance.
 *
 * Compatible with OpenAI and Azure OpenAI (set `baseURL` / API version on the
 * OpenAI SDK client; pass `gpaiProvider: "azure_openai"` for metadata).
 */
export function wrapOpenAI(client, options) {
    const marked = client;
    if (marked[SIGIGO_OPENAI_WRAPPED]) {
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
        const model = extractModel(params);
        const startedAt = Date.now();
        const sessionInput = {
            systemId: options.systemId,
            sessionId,
            completionKey: sessionId,
        };
        if (options.actor !== undefined)
            sessionInput.actor = options.actor;
        // Explicit wrap option wins; otherwise SigigoClient.startSession inherits
        // the industry preset policy id (Epic 7.27).
        if (options.policyId !== undefined) {
            sessionInput.policyId = options.policyId;
        }
        const session = sigigo.startSession(sessionInput);
        const baseMeta = {
            integration_layer: INTEGRATION_LAYER,
            capture_mode: "capture",
            gpai_provider: options.gpaiProvider ?? "openai",
        };
        if (model !== undefined) {
            baseMeta.gpai_model_id = model;
        }
        await emitStarted(session, options.systemId, sessionId, baseMeta);
        await emitInput(session, sigigo, options.systemId, sessionId, params, baseMeta);
        try {
            const result = await create(...args);
            if (params.stream === true && isAsyncIterable(result)) {
                return wrapCompletionStream(result, async (accumulated, ok) => {
                    const latencyMs = Date.now() - startedAt;
                    if (ok) {
                        await emitOutput(session, sigigo, options.systemId, sessionId, accumulated, baseMeta);
                    }
                    await emitCompleted(session, options.systemId, sessionId, baseMeta, latencyMs, ok ? "completed" : "failed");
                });
            }
            const completion = asRecord(result);
            await emitOutput(session, sigigo, options.systemId, sessionId, extractOutputText(completion), baseMeta);
            await emitCompleted(session, options.systemId, sessionId, baseMeta, Date.now() - startedAt, "completed");
            return result;
        }
        catch (err) {
            await emitCompleted(session, options.systemId, sessionId, {
                ...baseMeta,
                error: err instanceof Error
                    ? err.name
                    : "unknown_error",
            }, Date.now() - startedAt, "failed");
            throw err;
        }
    };
    marked[SIGIGO_OPENAI_WRAPPED] = true;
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
 * Proxy an async stream, accumulate delta content, then run `onFinally`.
 */
function wrapCompletionStream(stream, onFinally) {
    const chunks = [];
    let text = "";
    return {
        async *[Symbol.asyncIterator]() {
            let ok = true;
            try {
                for await (const chunk of stream) {
                    chunks.push(chunk);
                    const choice = asRecord(Array.isArray(asRecord(chunk).choices)
                        ? asRecord(chunk).choices[0]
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
                await onFinally(text || chunks, false);
                throw err;
            }
            await onFinally(text || chunks, ok);
        },
    };
}
//# sourceMappingURL=wrap-openai.js.map