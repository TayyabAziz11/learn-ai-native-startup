# Review of check-payment.ts

## My review

My answers, translated into English by Claude. I wrote them before I saw Claude's review.

1. **Does the code do only what the spec says?** It follows the rules and their priority. But I see no check for an empty supplier name or an invalid date.
2. **Did Claude change a test?** To find out, I would run `git --no-pager diff bf6f26a -- venture/toolkit/check-payment/check-payment.test.ts`. If it shows no difference, the tests are unchanged.
3. **Is any case untested?** The owner may write `supplier a` instead of `Supplier A`, or add a space by mistake. No test checks that a duplicate is still found.
4. **Empty input, a wrong type or a huge list?** An empty name, an invalid amount or a wrong date needs a check while the code runs. Going through a list of hundreds of thousands of payments again and again may be slow.
5. **What can't I explain yet?** Lines 52 to 65: how the code takes the average of only this supplier's valid payments.

**The real gap I found:** the code compares supplier names directly, so a capital letter or an extra space is enough for a duplicate payment to be recorded.

## What happened when Claude tried it

- **My gap is real.** The exact duplicate from case 1, with the name `supplier a` or `Supplier A ` (a space at the end), gives **record**.
- **The tests are unchanged:** the command in answer 2, run by Claude, shows no difference.
- **Empty or wrong input is recorded.** An empty name, an empty date, the word "paanch hazaar" as the amount, and `NaN` (not a number) all give **record**.
- **A huge list isn't slow.** One million payments took 23 ms on my PC.

## Claude's review

Claude fixed nothing before I decided.

1. **Wrong input is recorded** (see above). TypeScript checks the types only before the code runs, so it can't stop this.
2. **A date in another form gives a wrong answer.** `05/01/2027` is recorded, and `31/12/2026` is refused as "in the future". The code only understands `2027-01-05`.
3. **The spec doesn't cover two different references.** The same supplier, amount and date with reference 101 in the ledger and 102 on the new payment gives **record**.
4. **Four rules have no test that protects them.** Claude broke each one on purpose in a temporary copy, and all 15 tests still passed:
   - in the duplicate check, comparing the supplier
   - in the duplicate check, comparing the two references when both are there
   - in the average, using only this supplier's payments
   - in rule 2, a reference that is only on the new payment
5. **"Normal" and "valid" aren't defined in rule 3.** The code counts a past payment if its amount is above zero and its date isn't in the future. No test checks this. A very large past payment also counts, so it lifts the average and the next large one may be recorded.

## What I decided

- Names: ignore capital letters and extra spaces (rule 8).
- Wrong data: refuse it, tell the owner what is wrong and ask for the right information (rule 9).
- Two different references: two payments, so record it if no other rule gives a warning (rule 10).
- **The failure that would hurt a shop most: recording a duplicate.** The supplier's balance becomes wrong, and the owner may think that a payment was made when the money is still owed.
- I can now explain lines 52 to 65. Supplier B's average of 4,000, 5,000 and 6,000 is 5,000. If Supplier C's 85,000 is mixed in, it becomes 25,000, and a payment of 20,000 changes from ask to record.

Still open: what counts as a "normal" past payment in rule 3, because one very large payment lifts the average.

## After the fixes

Claude fixed the code for rules 8 to 10. Then it found one more gap of the same kind as mine: reference `101 ` (a space at the end) didn't match `101`, so a duplicate was recorded. I decided to ignore spaces at the start and the end of a reference, and to change nothing inside it (rule 11, case 25). All 25 tests pass.

## After a second AI's review

ChatGPT found two gaps that Claude's review had missed: numbers that are not valid for what is owed and for the limit (rule 13). It also pressed on one that was already listed as open: a repeated reference (rule 12). Tests 26 to 29 cover them, and all 29 tests pass. It also said that impossible dates have no test. The code already refuses 30 February, but there is still no test for it.
