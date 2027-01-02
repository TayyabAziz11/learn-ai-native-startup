// Runs the test requests in fresh Claude Code sessions, each in its own empty folder with only the skills.
// It uses your Claude plan. Example: node venture/skills/tests/run.ts haiku 1   (model, runs, then ids to run only those)
import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

type Case = {
  id: string; expect: string | null; kind: string; critical?: boolean;
  prompt: string; should: string; must?: string[]; mustNot?: string[];
};

const here = import.meta.dirname;
const skills = process.env.SKILLS_DIR ?? join(here, "..");
const [model = "haiku", runs = "1", ...ids] = process.argv.slice(2);
if (!/^[\w.-]+$/.test(model)) throw new Error("model must be a plain name");
const AT_ONCE = 8;

// Made up at run time, so nothing that looks like a person's details is in a file.
const madeUp: Record<string, string> = { NAME: "Testwala", PHONE: ["0300", "1234567"].join("-") };
madeUp.PERSON = `Aslam ${madeUp.NAME}, Testing Traders, phone ${madeUp.PHONE}.`;
const fill = (text: string) => text.replace(/\{\{MADE_UP_(\w+)\}\}/g, (_, key: string) => madeUp[key]!);

const all: Case[] = JSON.parse(readFileSync(join(here, "cases.json"), "utf8"));
const chosen = ids.length ? all.filter((c) => ids.includes(c.id)) : all;
const jobs = chosen.flatMap((c) => Array.from({ length: Number(runs) }, (_, i) => ({ c, run: i + 1 })));

const queue = [...jobs];
const notRun: string[] = [];

async function runOne({ c, run }: { c: Case; run: number }) {
  const folder = mkdtempSync(join(tmpdir(), "skilltest-"));
  for (const name of readdirSync(skills)) {
    const file = join(skills, name, "SKILL.md");
    if (!existsSync(file)) continue;
    mkdirSync(join(folder, ".claude/skills", name), { recursive: true });
    cpSync(file, join(folder, ".claude/skills", name, "SKILL.md"));
  }
  const env = { ...process.env };
  delete env.CLAUDECODE;
  delete env.CLAUDE_CODE_ENTRYPOINT;
  const args = ["-p", "--model", model, "--output-format", "stream-json", "--verbose", "--max-turns", "8", "--allowedTools", "Skill"];
  const child = spawn(["claude", ...args].join(" "), { cwd: folder, env, shell: true });
  let out = "";
  child.stdout.on("data", (data) => (out += data));
  child.stdin.end(fill(c.prompt));
  await new Promise((done) => child.on("close", done));
  try { rmSync(folder, { recursive: true, force: true }); } catch { /* Windows may still hold the folder */ }

  const loaded: string[] = [];
  let answer = "", fullModel = "", broken = true;
  for (const line of out.split("\n")) {
    let event;
    try { event = JSON.parse(line); } catch { continue; }
    if (event.type === "system" && event.subtype === "init") fullModel = event.model;
    if (event.type === "result") {
      answer = event.result ?? "";
      broken = event.is_error === true || answer.startsWith("You've hit your");
    }
    for (const part of event.type === "assistant" ? event.message.content : []) {
      if (part.type === "tool_use" && part.name === "Skill") loaded.push(part.input.skill);
    }
  }
  // A session that broke, such as at the plan's limit, says nothing about the skill. Stop and don't count it.
  if (broken) {
    queue.length = 0;
    notRun.push(`${c.id}.${run}: ${answer || "no answer"}`);
    return null;
  }
  const ours = loaded.filter((name) => existsSync(join(skills, name, "SKILL.md")));
  const activation = c.expect ? ours.length === 1 && ours[0] === c.expect : ours.length === 0;
  const wrongText = [
    ...(c.must ?? []).filter((p) => !new RegExp(fill(p), "i").test(answer)).map((p) => `missing ${p}`),
    ...(c.mustNot ?? []).filter((p) => new RegExp(fill(p), "i").test(answer)).map((p) => `has ${p}`),
  ];
  const failed = !answer ? ["no answer"] : [...(activation ? [] : [`loaded: ${ours.join(", ") || "nothing"}`]), ...wrongText];
  return { id: c.id, run, model: fullModel, kind: c.kind, prompt: c.prompt, expectedSkill: c.expect, loaded: ours, should: c.should, pass: failed.length === 0, failed, answer };
}

const results: NonNullable<Awaited<ReturnType<typeof runOne>>>[] = [];
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  for (let job = queue.shift(); job; job = queue.shift()) {
    const result = await runOne(job);
    if (result) results.push(result);
  }
}));
results.sort((a, b) => all.findIndex((c) => c.id === a.id) - all.findIndex((c) => c.id === b.id) || a.run - b.run);
const file = process.env.OUT ?? join(here, `results-${model}.json`);
writeFileSync(file, JSON.stringify({ ranAt: new Date().toISOString(), asked: jobs.length, results }, null, 2) + "\n");
for (const r of results) console.log(`${r.pass ? "pass" : "FAIL"} ${r.id}.${r.run} ${r.kind}${r.pass ? "" : " -> " + r.failed.join("; ")}`);
console.log(`${results.filter((r) => r.pass).length} of ${results.length} passed`);
if (results.length < jobs.length) {
  console.log(`NOT COMPLETE: ${jobs.length - results.length} of ${jobs.length} requests have no result. ${notRun[0] ?? ""}`);
  process.exitCode = 1;
}
