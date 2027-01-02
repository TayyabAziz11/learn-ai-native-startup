// One real run: calls the model, prints the answer, and saves the trace and the recorded answers.
// To try another question without saving anything: npm start -- "your question"
import { writeFileSync } from "node:fs";
import { ledgerTool } from "./ledger.ts";
import { runWorker, type CallModel, type ModelAnswer } from "./loop.ts";

const MODEL = "@cf/google/gemma-4-26b-a4b-it";
const ownQuestion = process.argv[2];
const TASK = ownQuestion ?? "Supplier A ko aaj 5,000 rupay diye. Ab kitna baqi hai?";

const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
if (!account || !token) throw new Error("Put CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in .env first");

const recorded: ModelAnswer[] = []; // what the model said, saved for the tests

const callModel: CallModel = async (messages) => {
  const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${account}/ai/v1/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    // max_tokens limits how much one call can write, and so what it can cost.
    body: JSON.stringify({ model: MODEL, messages, tools: [ledgerTool], max_tokens: 2000 }),
    signal: AbortSignal.timeout(60_000),
  });
  if (!response.ok) throw new Error(`The model call failed: ${response.status} ${await response.text()}`);
  const answer = (await response.json()) as ModelAnswer;
  recorded.push(answer);
  return answer;
};

const result = await runWorker(TASK, callModel);
const save = (file: string, data: unknown) =>
  writeFileSync(new URL(file, import.meta.url), JSON.stringify(data, null, 2) + "\n");
if (!ownQuestion) {
  save("../trace.json", { model: MODEL, ranAt: new Date().toISOString(), ...result });
  save("../test/fixtures/real-run.json", recorded);
}
console.log(JSON.stringify(result, null, 2));
