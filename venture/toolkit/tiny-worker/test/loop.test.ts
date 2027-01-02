// These tests use the model's recorded answers: no key, no network, no cost.
import { readFileSync } from "node:fs";
import { beforeEach, expect, test, vi } from "vitest";
import { NOT_CHECKED, runWorker, type CallModel, type Message, type ModelAnswer } from "../src/loop.ts";

const recorded: ModelAnswer[] = JSON.parse(
  readFileSync(new URL("./fixtures/real-run.json", import.meta.url), "utf8"),
);
const [asksForTool, finalAnswer] = recorded as [ModelAnswer, ModelAnswer];
const TASK = "Supplier A ko aaj 5,000 rupay diye. Ab kitna baqi hai?";

// Any try to use the network fails the test.
beforeEach(() => {
  vi.stubGlobal("fetch", () => { throw new Error("a test tried to use the network"); });
});

test("calls the tool once with the right input, then stops on the answer", async () => {
  const seen: Message[][] = [];
  const answers = [asksForTool, finalAnswer];
  const callModel: CallModel = async (messages) => {
    seen.push(structuredClone(messages));
    return answers.shift()!;
  };
  const result = await runWorker(TASK, callModel);

  const asked = result.calls.flatMap((call) => call.toolsAskedFor);
  expect(asked.map((tool) => [tool.name, JSON.parse(tool.input)])).toEqual([
    ["lookupSupplierLedger", { supplier: "Supplier A", newPayment: 5_000 }],
  ]);
  // The second call carries the code's own sum back to the model.
  expect(JSON.parse(seen[1]!.at(-1)!.content!)).toMatchObject({ owedNow: 25_000 });
  expect(result.stopReason).toBe("answered");
  expect(result.answer).toContain("25,000");
});

test("a model that keeps asking for the tool is stopped after five turns", async () => {
  const result = await runWorker(TASK, async () => asksForTool);
  expect(result.calls).toHaveLength(5);
  expect(result.stopReason).toBe("turn cap");
  expect(result.answer).toBeNull();
});

test("a run that passes five cents is stopped before the next call", async () => {
  // Made-up usage: 300,000 input tokens cost 3 cents a call, so two calls pass the cap.
  const expensive = { ...asksForTool, usage: { prompt_tokens: 300_000, completion_tokens: 0 } };
  const result = await runWorker(TASK, async () => expensive);
  expect(result.calls).toHaveLength(2);
  expect(result.stopReason).toBe("cost cap");
});

test("an answer that was cut off is not reported as an answer", async () => {
  const cutOff = structuredClone(finalAnswer);
  cutOff.choices[0]!.finish_reason = "length";
  const result = await runWorker(TASK, async () => cutOff);
  expect(result.stopReason).toBe("no usable answer");
  expect(result.answer).toBeNull();
});

test.each([undefined, {}])("an answer with no token count (%o) stops the run, because its cost is unknown", async (usage) => {
  const noUsage = { ...asksForTool, usage } as unknown as ModelAnswer;
  await expect(runWorker(TASK, async () => noUsage)).rejects.toThrow("token count");
});

test("an unknown supplier reaches the model as an error, with no balance", async () => {
  const unknown = structuredClone(asksForTool);
  unknown.choices[0]!.message.tool_calls![0]!.function.arguments = '{"supplier":"Supplier C","newPayment":5000}';
  const answers = [unknown, finalAnswer];
  let toolResult = {};
  await runWorker(TASK, async (messages) => {
    const last = messages.at(-1)!;
    if (last.role === "tool") toolResult = JSON.parse(last.content);
    return answers.shift()!;
  });
  expect(toolResult).toEqual({ error: 'no supplier called "Supplier C" in the ledger' });
});

// The model gives a balance from nowhere. No tool call is in this answer.
const fromNowhere: ModelAnswer = {
  choices: [{ finish_reason: "stop", message: { content: "Supplier A ka balance 999 hai." } }],
  usage: { prompt_tokens: 100, completion_tokens: 10 },
};

test("an answer without the ledger gets one more chance, and a second one is held back", async () => {
  const seen: Message[][] = [];
  const result = await runWorker(TASK, async (messages) => {
    seen.push(structuredClone(messages));
    return fromNowhere;
  });
  expect(seen).toHaveLength(2);
  expect(seen[1]!.at(-1)).toMatchObject({ role: "user", content: expect.stringContaining("ledger") });
  expect(result.stopReason).toBe("ledger not checked");
  expect(result.answer).toBe(NOT_CHECKED);
  expect(result.answer).not.toContain("999");
});

test("a model that uses the ledger after the reminder can answer", async () => {
  const answers = [fromNowhere, asksForTool, finalAnswer];
  const result = await runWorker(TASK, async () => answers.shift()!);
  expect(result.calls).toHaveLength(3);
  expect(result.stopReason).toBe("answered");
  expect(result.answer).toContain("25,000");
});

test.each([
  ["a tool that doesn't exist", "readMyMind", '{"supplier":"Supplier A","newPayment":5000}'],
  ["input that isn't JSON", "lookupSupplierLedger", "Supplier A"],
  ["a payment that isn't a number", "lookupSupplierLedger", '{"supplier":"Supplier A","newPayment":"5000"}'],
])("%s doesn't count as checking the ledger", async (_what, name, input) => {
  const badCall = structuredClone(asksForTool);
  badCall.choices[0]!.message.tool_calls![0]!.function = { name, arguments: input };
  const answers = [badCall, fromNowhere, fromNowhere];
  const result = await runWorker(TASK, async () => answers.shift()!);
  expect(result.stopReason).toBe("ledger not checked");
  expect(result.answer).toBe(NOT_CHECKED);
});

test("the model may say that a supplier isn't in the ledger", async () => {
  const unknown = structuredClone(asksForTool);
  unknown.choices[0]!.message.tool_calls![0]!.function.arguments = '{"supplier":"Supplier C","newPayment":5000}';
  const notFound = structuredClone(fromNowhere);
  notFound.choices[0]!.message.content = "Supplier C khate mein nahi hai.";
  const answers = [unknown, notFound];
  const result = await runWorker(TASK, async () => answers.shift()!);
  expect(result.stopReason).toBe("answered");
  expect(result.answer).toBe("Supplier C khate mein nahi hai.");
});
