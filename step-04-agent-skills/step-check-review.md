# Check of step 04 before commit

Checked on 2027-01-02 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in the fork; the script ran in WSL Ubuntu. The skills were tested in fresh Claude Code sessions.

## 1. What the code found

No exceptions.

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Evidence found: 0 commits behind the academy.
- [ ] **Work and notes committed.** Not yet.
- [ ] **No secrets or personal details.** See the code's report. The test with a name and a phone number used made-up ones, and they are in no file.
- [ ] **Two skills, each with `SKILL.md` and `TESTS.md`.** Evidence found in `venture/skills/`, with copies in `.claude/skills/` and `.agents/skills/`.
- [ ] **Every rule has an example and a source.** Evidence found: six rules marked "AI expert, verified against". You said that you read the sources yourself. No file can prove that. Rule 6 has no example of its own: example 1 only says "Keep the bill".
- [ ] **One miss, and the rewritten description.** Evidence found: "it missed in 6 of 6 runs" (`interview-debrief/TESTS.md`).
- [ ] **No real name, company name or contact detail.** Evidence found: the inputs say "Owner 2" and "Owner 3".
- [ ] **"Done when", grades and what I would do differently.** Evidence found in `NOTES.md`. Claude both wrote the skills' instructions and graded them.
- [ ] **Practice questions.** Evidence found: "Practice: 10 of 11".
- [ ] **Decision log.** Evidence found: three rows for step 4. The main one is decided by "Me".
- [ ] **Reflection.** Evidence found: three lines.
- [ ] **Tag and push.** Not yet.

Other leads:

- [ ] **The inputs aren't real yet.** The step asks for real, anonymized inputs. These are made up, and both `TESTS.md` files say so.
- [ ] **Your "Done when" is met on Sonnet only.** "Still open: on Haiku, the smaller model, the skill misses when nobody says "notes"."

## 3. Not checked

- The skills in Codex.
- Whether an accountant agrees with the rules.

## 4. Your decisions

- [ ] When to pay or find an accountant to sign the rules.
