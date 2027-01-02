Done when: the payment checker follows all seven rules in the spec, the 15 tests fail before the code is written and pass after it, TypeScript shows no errors, and I can explain the code and the tests.

Route: On my own

# Step 03 notes: Code You Can Direct

The "Done when" sentence is mine, translated into English by Claude.

## What I did

I wrote the rules, the cases and the tests for a function that checks a new payment before it goes in the ledger. It is in `venture/toolkit/check-payment/`.

The step's example matches bank lines. I built `check-payment` instead, because these shops keep a notebook and have no bank lines to match. Claude suggested the swap, and it follows from my decision in step 2 about when to ask the owner.

Before any code: all 15 tests failed with "not written yet".
