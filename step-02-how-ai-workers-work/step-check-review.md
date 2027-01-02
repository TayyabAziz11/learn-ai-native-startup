# Check of step 02 before commit

Checked on 2027-01-02 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in the fork; the script ran in WSL Ubuntu. The tiny worker's type check and its 12 tests were run separately, with no key, and passed.

## 1. What the code found

No exceptions.

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Evidence found: 0 commits behind the academy.
- [ ] **Work and notes committed.** Not yet.
- [ ] **No secrets or personal details.** The code found none. The token and account ID from `.env` are in no file that will be committed.
- [ ] **One tool in a loop with two caps.** Evidence found: "MAX_TURNS = 5" and "MAX_COST_USD = 0.05" (`src/loop.ts`).
- [ ] **Trace of one real run.** Evidence found: "stopReason": "answered", with two calls (`trace.json`).
- [ ] **Tests from a recorded answer.** Evidence found: "a model that keeps asking for the tool is stopped after five turns" (`test/loop.test.ts`).
- [ ] **Console workspace with a spending limit.** Not met as written. `NOTES.md` says why: "I used a free API instead of Claude". The key is only in a git-ignored `.env`.
- [ ] **The six words.** Evidence found: six lines, marked "My answers, translated into English by Claude."
- [ ] **"Done when", grades and what I would do differently.** Evidence found in `NOTES.md`. Claude both built the worker and graded it.
- [ ] **Practice questions.** Evidence found: "Practice: 11 of 11".
- [ ] **Decision log.** Evidence found: "our code does every sum", decided by "Me".
- [ ] **Reflection.** Evidence found: three lines.
- [ ] **Tag and push.** Not yet.

## 3. Not checked

- How Claude would do on the same task.
- The four extra questions on the real model were seen in the session but not saved.

## 4. Your decisions

- [ ] What counts as a large or unusual payment. It is still open in the decision log.
