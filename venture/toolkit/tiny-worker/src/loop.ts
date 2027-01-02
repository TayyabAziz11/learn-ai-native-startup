// The agent loop: ask the model, run the tool it asks for, send back the result, repeat.
import { lookupSupplierLedger } from "./ledger.ts";

// The caps. Our code enforces them, so a confused model can't run or spend forever.
export const MAX_TURNS = 5;
export const MAX_COST_USD = 0.05;

// The model's list price in dollars per million tokens (Cloudflare's model list, January 2027).
// On the free plan we pay nothing. This shows what the run would cost.
const PRICE = { input: 0.1, output: 0.3 };

type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
export type Message =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: ToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };
export type ModelAnswer = {
  choices: { finish_reason: string; message: { content: string | null; tool_calls?: ToolCall[] | null } }[];
  usage: { prompt_tokens: number; completion_tokens: number };
};
// The loop is given the model as a function, so a test can pass in recorded answers.
export type CallModel = (messages: Message[]) => Promise<ModelAnswer>;

export type StopReason = "answered" | "ledger not checked" | "turn cap" | "cost cap" | "no usable answer";
type TraceCall = {
  turn: number; finishReason: string; toolsAskedFor: { name: string; input: string }[];
  inputTokens: number; outputTokens: number; costUsd: number; ms: number;
};

// What the owner sees when the model never looked in the ledger. The model's own answer is held back.
export const NOT_CHECKED = "Main khata check nahi kar saka, is liye jawab nahi de sakta.";
const REMINDER =
  "You answered without looking in the ledger. Use the tool first, then answer. " +
  "If the ledger doesn't have what the owner asks for, say that you don't know.";

const INSTRUCTIONS =
  "You help a shop owner with a supplier ledger. Use the tool for every balance. " +
  "Never add or subtract yourself: repeat the tool's numbers exactly. " +
  "If the tool returns an error, say what is wrong. Answer in one or two short sentences, in the owner's language.";

export async function runWorker(task: string, callModel: CallModel) {
  const messages: Message[] = [
    { role: "system", content: INSTRUCTIONS },
    { role: "user", content: task },
  ];
  const calls: TraceCall[] = [];
  let totalCostUsd = 0;
  let ledgerChecked = false;
  let reminded = false;
  const finish = (stopReason: StopReason, answer: string | null) => ({ task, stopReason, answer, totalCostUsd, calls });

  for (let turn = 1; turn <= MAX_TURNS; turn++) {
    // 1. One model call. The model remembers nothing, so we send the whole conversation each time.
    const started = Date.now();
    const response = await callModel(messages);
    const choice = response.choices[0];
    if (!choice) return finish("no usable answer", null);
    const toolCalls = choice.message.tool_calls ?? [];

    // 2. Write down what this call did and cost.
    const { prompt_tokens: inputTokens, completion_tokens: outputTokens } = response.usage ?? {};
    // Without token counts we can't know the cost, and the cost cap would never stop the run.
    if (!Number.isFinite(inputTokens) || !Number.isFinite(outputTokens)) {
      throw new Error("The model's answer has no token count, so the run was stopped");
    }
    const costUsd = (inputTokens * PRICE.input + outputTokens * PRICE.output) / 1_000_000;
    totalCostUsd += costUsd;
    calls.push({
      turn, finishReason: choice.finish_reason,
      toolsAskedFor: toolCalls.map((call) => ({ name: call.function.name, input: call.function.arguments })),
      inputTokens, outputTokens, costUsd, ms: Date.now() - started,
    });

    // 3. No tool asked for: this is the answer, unless it is empty or was cut off.
    if (toolCalls.length === 0) {
      const complete = choice.finish_reason === "stop" && choice.message.content;
      if (!complete) return finish("no usable answer", null);
      if (ledgerChecked) return finish("answered", choice.message.content);
      // The model didn't look in the ledger. Remind it once, then hold its answer back.
      if (reminded) return finish("ledger not checked", NOT_CHECKED);
    }

    // 4. Too much spent: stop before another call.
    if (totalCostUsd >= MAX_COST_USD) return finish("cost cap", null);

    if (toolCalls.length === 0) {
      reminded = true;
      messages.push({ role: "assistant", content: choice.message.content }, { role: "user", content: REMINDER });
      continue;
    }

    // 5. Run each tool the model asked for, and add the results to the conversation.
    messages.push({ role: "assistant", content: choice.message.content, tool_calls: toolCalls });
    for (const call of toolCalls) {
      const result = runTool(call);
      if (wasLookedUp(result)) ledgerChecked = true;
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  // Five turns, and still no answer that we can use.
  return finish("turn cap", null);
}

// The ledger was read if it gave a balance, or if it has no such supplier. A bad tool call reads nothing.
function wasLookedUp(result: ReturnType<typeof runTool>): boolean {
  return result.error === undefined || result.error.startsWith("no supplier called");
}

function runTool(call: ToolCall) {
  if (call.function.name !== "lookupSupplierLedger") return { error: `no tool called ${call.function.name}` };
  try {
    return lookupSupplierLedger(JSON.parse(call.function.arguments));
  } catch {
    return { error: "the tool input was not valid JSON" };
  }
}
