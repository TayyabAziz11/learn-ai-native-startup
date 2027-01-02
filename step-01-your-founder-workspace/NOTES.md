Done when: I have clearly defined my project's rules, the AI permissions and the safety boundaries, and Claude Code follows those rules consistently.

Route: On my own

# Step 01 notes: Your Founder Workspace

## What I did

In this step I worked on Ledger Desk's business idea, its target customers and the problem it should solve.

Files from this step (listed by Claude): `venture/CLAUDE.md`, `venture/docs/decision-log.md` (with the summary of my co-founder interview) and `venture/founder-bio.md`.

## Dr. Gilsdorf rounds

The founder bio, `venture/founder-bio.md`. Claude wrote it from my CV and graded it. Claude suggested the reader (a qualified accountant, who agrees to a short first conversation) and I let it choose.

- Round 1: clear 6/10, specific 6/10, honest 7/10. It opened with my technical skills, used words an accountant doesn't need (FastAPI, Kafka, Kubernetes), and ended with a vague request. It described Ledger Desk as if it already worked.
- Round 2: clear 9/10, specific 9/10, honest 9/10. What changed: the idea and the request come first, one unrelated project is gone, Ledger Desk is called an idea, the limits of my one shop conversation are stated, and there are three questions for the accountant. My name was removed, because of the rule in `venture/CLAUDE.md`.
- Round 3: clear 9.5/10, specific 9.5/10, honest 9/10. What changed: my own reason for choosing these shops was added. Claude checked the bootcamp project against its public repo, which has tags for steps 0 to 21.
- After round 3: I confirmed that what the bio says about Xyron and the hackathon is true, so honest is now 9.5/10. This rests on my word: Xyron's repo is not public at the address in my CV, so Claude could not check it.

## Permissions

The rules are in `.claude/settings.local.json`, which Git ignores.

- Without asking: read files, edit and write files, `npm test`
- Asks first: deletes, installs, any `npx cf` or `npx wrangler` command (deploys too)
- Never: `git commit`, `git push`, setting secrets

Tested on 2026-12-30: a dry run of `git commit` and of `git push` was refused.

## What I would do differently

I would interview more shop owners before building software, and first make a small prototype based on their feedback.

## Practice

Answered on 2027-01-02, in the chat with the practice-questions skill. The verdict on question 1 came before I answered the others.

Practice: 9 of 11 (1 C, 2 A, 3 B, 4 D, 5 B, 6 A, 7 B, 8 A C, 9 D, 10 A, 11 B)
Missed: 3 (Domain 1, 1.1, re-read Why this technology for a startup: Git, and Claude Code (or Codex) as your co-founder), 6 (Domain 1, 1.1, re-read Key concepts)

## Reflection

My own answers, translated into English by Claude.

- What I learned: Making a digital ledger is not enough. I have to give the shop owner some extra value that they are ready to pay for.
- What was hard, and how I got past it: The hardest part was understanding the value of my product next to the free apps. I got past it by focusing on the features and on what the customer really needs.
- What I will learn next on my own: Customer research, software development, WhatsApp integration and business marketing.
