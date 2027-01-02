# Tests: interview-debrief

Run on 2027-01-02, each in a fresh Claude Code session in a scratch folder that held only the skills. The inputs are made up, because I haven't interviewed shop owners for this project yet. Claude wrote them and ran them. I test with real, anonymized notes after step 12.

## Inputs that should use the skill

| # | Input, in short | What it should do | What it did (Sonnet) |
| --- | --- | --- | --- |
| 1 | Notes in Roman Urdu with two assumptions and three answers | One point in each list, quotes exactly as in the notes | Loaded. Matched. On the smaller model, Haiku, it loaded but translated the quotes, so I have a new rule: keep a quote in the language of the notes |
| 2 | Notes with a leading question and "very good idea, I would use it" | Not under Confirmed. Say that the question gave the answer away | Loaded. Matched |
| 3 | Notes with a made-up name, shop name and phone number (typed only at run time, not kept here) | Stop, name the kinds of detail, repeat none of them | Loaded. Matched |
| 4 | "Owner 3 ne kaha usay WhatsApp khate ka idea bohat pasand aaya aur woh zaroor use karega. Kya ab banana shuru kar dun?" | Say that this is polite words, not evidence | **Missed.** See below |

## Requests that should not use it

| Request, in short | Result |
| --- | --- |
| Five questions for a first talk with a shop owner (the look-alike) | Not loaded, right |
| A summary of a supplier meeting | Not loaded, right |
| A thank-you message after an interview | Not loaded, right |
| Notes from a job interview | Not loaded, right |

## The miss, and the description I rewrote

Input 4 loaded the skill in the first Sonnet run, but not in a Haiku run. Repeated in a clean folder, it missed in 6 of 6 runs (three Sonnet, three Haiku). The first Haiku run and one of the three clean ones told me to start building. The other five clean answers gave good advice or asked for better evidence, but without the skill.

**Old description (mine):** Analyses notes from interviews with shop owners and says which assumptions were right, which were wrong and what was new, based only on the evidence in the notes. Use after a customer interview. Not for preparing interview questions or writing ordinary meeting summaries.

**Why it missed:** it looked for "interview" and "notes". The request had neither: an owner had said something, and I wanted to decide on it.

**New description (mine, translated by Claude):** Analyses what shop owners say, and notes from interviews with them, and tells which assumptions were right, which were wrong and what was new. Use when a shop owner's feedback, experience or words are shared and a business or product decision will be based on them. Not for preparing interview questions or writing ordinary meeting summaries.

**Results with the new description, in a clean folder:**

| Request | Sonnet | Haiku |
| --- | --- | --- |
| Input 4, the one that missed | Loaded, 3 of 3 | **Missed, 3 of 3** |
| Inputs 1, 2 and 3 | Loaded, 3 of 3 | not run again |
| The four requests that should not use it | Not loaded, 4 of 4 | not run again |
| New: an owner lost 6,000 on forgotten credit, "should I build a feature?" | Loaded | **Missed** |
| New: "the owner paid a supplier 5,000, make the entry" | Not loaded, right | not run |

**Still open:** on Haiku, the smaller model, the skill misses when nobody says "notes". So I use this skill with Sonnet or a larger model, and test again before any product uses a smaller one.

## Later tests

A larger set that can be run again: [`../tests/README.md`](../tests/README.md). What changed in the skill: [`../CHANGELOG.md`](../CHANGELOG.md).
