Done when: the payment checker follows all seven rules in the spec, the 15 tests fail before the code is written and pass after it, TypeScript shows no errors, and I can explain the code and the tests.

Route: On my own

# Step 03 notes: Code You Can Direct

The "Done when" sentence is mine, translated into English by Claude.

## What I did

I wrote the rules, the cases and the tests for a function that checks a new payment before it goes in the ledger. It is in `venture/toolkit/check-payment/`.

The step's example matches bank lines. I built `check-payment` instead, because these shops keep a notebook and have no bank lines to match. Claude suggested the swap, and it follows from my decision in step 2 about when to ask the owner.

Before any code: all 15 tests failed with "not written yet".

How to run the tests (listed by Claude): in `venture/toolkit/check-payment/`, `npm ci` once, then `npm test`. No key is needed.

## The order of the work

1. I wrote the spec and 15 tests, and committed them while every test failed (`bf6f26a`).
2. Claude wrote the code, and 15 of 15 tests passed.
3. I reviewed the code and found a real gap: a small letter or an extra space in a supplier's name let a duplicate be recorded. Claude's review found more. Both are in `REVIEW.md`.
4. I added rules 8 to 10 and nine tests, and committed them while five of them failed (`8d16294`). I had predicted which five.
5. Claude fixed the code, and 24 of 24 tests pass. `git diff 8d16294 -- venture/toolkit/check-payment/check-payment.test.ts` showed no change to my tests at that point.
6. Claude then found that a space in the reference still let a duplicate through. I wrote rule 11 and the test for case 25. It failed first, then Claude fixed the code, and 25 of 25 pass. This test and its fix are in the same commit, so the history doesn't show the order. I know it because the test run before the fix showed "1 failed, 24 passed".

## The code in my own words

My answer, translated into English by Claude.

`findProblem` checks that there is no mistake in a payment's information. We use it in two places: to stop a wrong new payment from being recorded, and to keep invalid past payments out of the average. This way the same validation rules apply in both places.

## Dr. Gilsdorf rounds

Claude wrote the code and graded it.

- Round 1: correctness 7/10, safety and privacy 8/10, clarity 9/10. All 15 tests passed, but a duplicate was recorded if the supplier's name was typed differently, and wrong data was recorded too. Four rules had no test: Claude broke each one in a temporary copy, and no test noticed.
- Round 2: correctness 9/10, safety and privacy 9/10, clarity 9.5/10. What changed: rules 8 to 10 and nine more tests, and all 24 pass. With the new tests, each of the four broken rules made a test fail. Still wrong: a space typed in the reference (`101 ` and `101`) still lets a duplicate be recorded.
- Round 3: correctness 9.5/10, safety and privacy 9.5/10, clarity 9.5/10. What changed: rule 11 and its test, and 25 of 25 pass.
- Still open: one very large past payment lifts the average. No test checks that an invalid past payment stays out of the average. The same reference with another amount or date isn't treated as a duplicate. The numbers in the rules are my guesses until owners confirm them.

## Repair after the tag (2027-01-02)

Another AI (ChatGPT) reviewed my repo. Claude tried what it reported, and these gaps were real: a payment was recorded when what is owed or the owner's limit was not a number, and when a reference was repeated with another date or amount. I wrote rules 12 and 13 and tests 26 to 29. I predicted that all four would fail, and they did. Then Claude fixed the code, and 29 of 29 pass.

The tests and the fix are in one commit, so the history doesn't show the order. The run before the fix showed "4 failed, 25 passed".

Still open: a supplier's name that is `null` stops the code with an error, and a wrong value for today's date isn't noticed. TypeScript prevents the first one inside our own code. The same reference for two suppliers gives no warning, because the ledger doesn't say if it is a bank's reference. `step-03-done` still marks the older version.

## What I would do differently

I would write tests for invalid inputs, extra spaces and boundary values from the start.

## Practice

Answered on 2027-01-02, all together in the chat, with the practice-questions skill.

Practice: 10 of 10 (1 A, 2 A, 3 C, 4 B, 5 C, 6 B D, 7 D, 8 C, 9 A, 10 C)
Missed: none

## Reflection

My answers, translated into English by Claude.

- What I learned: How to write a spec, make tests, and independently review code that AI wrote.
- What was hard, and how I got past it: TypeScript and edge cases were hard to understand. Practical examples and tests made them clear.
- What I will learn next on my own: I will practise TypeScript functions, arrays, filtering and data validation.
