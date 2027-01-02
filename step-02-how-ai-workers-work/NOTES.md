Done when: my worker uses tool calls to get data from the made-up ledger, does the sum correctly, answers, and records every call's tokens, cost and time in `trace.json`.

Route: On my own

# Step 02 notes: How AI Workers Work

## What I did

I built a tiny worker for Ledger Desk that works out what is still owed to a supplier.

How to run it (listed by Claude): in `venture/toolkit/tiny-worker/`, `npm test` needs no key, and `npm start` makes one real run with the key in `.env`.

## The real run

- Model: `@cf/google/gemma-4-26b-a4b-it` on Cloudflare Workers AI, a free API
- Task: "Supplier A ko aaj 5,000 rupay diye. Ab kitna baqi hai?" (made-up data)
- Two model calls, one tool call, and the right answer: 25,000
- Cost: $0 on the free plan. At the model's list price it would be about $0.00014.

## What I skipped

I used a free API instead of Claude, so I bought no Anthropic credit and made no Console workspace, spending limit or Claude key. The limits I have instead: Cloudflare's free daily allowance, and the worker's own caps of five turns and five cents. This doesn't show how Claude would do on the same task.

## The six words

My answers, translated into English by Claude.

1. **Model:** the part of the AI that understands the question and makes the answer.
2. **Token:** a small piece of text, and the unit that the AI's cost is calculated by.
3. **Tool:** a function in our code that gives the AI the information it needs, or the right sum.
4. **Agent loop:** a process in which the AI keeps getting help from tools until the work is done or a limit is reached.
5. **MCP server:** a standard way for Claude and ChatGPT to use Ledger Desk's tools too.
6. **AI Worker:** a digital employee with a set job, tools, memory and limits, whose work is also checked.

## Dr. Gilsdorf rounds

Claude built the worker and graded it.

- Round 1: correctness 8/10, safety and privacy 9/10, clarity 9/10. The worker gave the right answer and 9 tests passed, and the turn-cap test failed when the cap was broken on purpose. But if a model's answer had no token count, the cost cap might never stop the run, and only one question had been tried on the real model.
- Round 2: correctness 9.5/10, safety and privacy 9.5/10, clarity 9.5/10. What changed: a missing token count now stops the run with a clear error, and 12 tests pass. Four more questions were tried on the real model, and all four were handled correctly: an unknown supplier, an amount written in words, a supplier's name in small letters, and a question about sales, which the worker can't answer. These four runs were not saved.
- Still open: nothing in the code checks that the model repeats the tool's number correctly. Five good runs don't prove that it always will. The model's Roman Urdu is sometimes mixed with English. The cost cap is checked after each call, so a run can pass five cents by the cost of one call.

## Repair after the tag (2027-01-02)

Another AI (ChatGPT) reviewed my repo and found a gap that Claude and I had missed: the worker accepted a balance even if the model never looked in the ledger. I decided on the rule: remind the model once, then hold its answer back. Claude wrote the tests first (5 of 6 new ones failed), then the code. Now 18 of 18 pass.

Three questions on the real free model, not saved: a known supplier got the right balance (30,000), an unknown supplier was reported as not in the ledger, and a question about sales got "Main khata check nahi kar saka, is liye jawab nahi de sakta."

Still open: a model that did look can still repeat a number wrongly. The review also said that an answer can pass the cost cap by one call, which these notes already said. `step-02-done` still marks the older version.

## What I would do differently

I would test more edge cases from the start, above all wrong amounts and unknown suppliers.

## Practice

Answered on 2027-01-02, all together in the chat, with the practice-questions skill.

Practice: 11 of 11 (1 C, 2 C, 3 B, 4 A, 5 A, 6 C, 7 B D, 8 C, 9 D, 10 B, 11 A)
Missed: none

## Reflection

My answers, translated into English by Claude.

- What I learned: How a model, tools, the agent loop, tokens and cost limits work.
- What was hard, and how I got past it: The agent loop and counting tokens were hard to understand. Looking at the worker's trace made them clear.
- What I will learn next on my own: How to measure the accuracy and reliability of an AI Worker.
