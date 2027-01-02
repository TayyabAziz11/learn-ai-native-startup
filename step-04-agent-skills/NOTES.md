Done when: both skills are ready, they activate on the right prompts and stay quiet on unrelated ones, their test results are written down, and the accounting rules are verified against reliable sources.

Route: On my own

# Step 04 notes: Agent Skills

The "Done when" sentence is mine, translated into English by Claude.

## What I did

I chose two skills:

1. **`interview-debrief`**, because before building Ledger Desk I must understand the real problems of shop owners and check my assumptions. I wrote the description (translated by Claude), and Claude wrote the instructions.
2. **`expense-classification`**, which separates the shop's expenses from the home's. When the two are mixed, the shop's real profit looks wrong.

## The expert

I have no accountant yet, as far as I know now. So I interview Claude as the expert, and I check every rule against a primary source myself. A qualified person must still approve the rules before a customer relies on them.

First an AI checked the sources for me, and that didn't count. Then I read them myself on 2027-01-02: the pages of the Income Tax Ordinance (84, 86, 157, 162, 163, 165 and 389 in the PDF) and paragraphs 4.69 and 4.70 of the Conceptual Framework. All six rules match. Each is now marked "AI expert, verified against" its source. The two lines under "Judgment, with no source" stay judgment.

## What the tests showed

Claude ran each request in a fresh session. The results are in each skill's `TESTS.md`.

- `expense-classification` loaded for all six inputs and for none of the five requests that should not use it. One more request was unclear.
- `interview-debrief` missed one request in 6 of 6 clean runs: an owner liked the idea, and I asked if I should build it. I rewrote the description. On Sonnet it now loads, 3 of 3. On Haiku it still misses.

## Dr. Gilsdorf rounds

Claude wrote the instructions in both skills and graded them.

- Round 1: correctness 7/10, safety and privacy 9/10, clarity 9/10. Both skills gave good answers, but one missed the moment when it matters most, and a smaller model translated the owner's quotes.
- Round 2: correctness 8.5/10, safety and privacy 9/10, clarity 9.5/10. What changed: a new description, and a rule to keep quotes in their own language. Not higher, because the rules' sources aren't checked by a person, and Haiku still misses.

- Round 3: correctness 9/10, safety and privacy 9.5/10, clarity 9.5/10. What changed: I checked each rule against its source. Correctness stays at 9, because no accountant has seen the rules, the test inputs are made up, and `interview-debrief` still misses on Haiku.

## Improvements after the tag (2027-01-02)

Another AI (ChatGPT) reviewed step 4. I accepted new descriptions, a draft rule 7 and test targets (see the decision log). The tests can now be run again, with the full prompts and answers: `venture/skills/tests/README.md`. They also found that the debrief skill had put words in an owner's mouth, as a quote. After a stricter rule it didn't happen again in the final run: 40 of 40 on Sonnet, 40 of 40 on Haiku, and 27 of 27 on the critical requests.

Still missing, and not done: notes from real shop owners (steps 11 and 12), and an accountant's approval. `step-04-done` still marks the older version.

## What I would do differently

I would prepare direct, indirect and unrelated test requests from the start.

## Practice

Answered on 2027-01-02, all together in the chat, with the practice-questions skill.

Practice: 10 of 11 (1 C, 2 C, 3 D, 4 C, 5 A, 6 D, 7 B, 8 A C, 9 B, 10 D, 11 A)
Missed: 2 (Domain 4, 4.2, re-read Key concepts)

## Reflection

My answers, translated into English by Claude.

- What I learned: How to make Agent Skills, write their descriptions, and get them to activate at the right time.
- What was hard, and how I got past it: Making a description clear enough to activate in the right situations and not in unrelated ones. Testing showed me what was missing.
- What I will learn next on my own: Testing when skills activate, and verifying domain knowledge against its sources.
