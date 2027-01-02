# Decision log

One row per decision. A change of mind is a new dated row, never a rewrite.

| Date | Decision | Options considered | Who decided | Why | Evidence | What would change it |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 | Step 1: build the default venture, Ledger Desk, starting with AC and refrigerator parts shops | AC and refrigerator parts shops; all kinds of parts shops; another type of shop | Me (the shop type); an academy default I kept (Ledger Desk) | I can reach a shop of this type, and it already keeps a written ledger | One informal conversation. No clear problem was named yet | Interviews in steps 11 and 12 show that these owners don't have a money-records problem worth paying for |
| 2026-12-30 | Step 1: keep AC and refrigerator parts shops as the first customers, with the reason in my own words | Keep the reason Claude had worded; give my own | Me | I can reach a shop of this type, and a lot of money is paid and received there every day | What I know of one shop, from one informal conversation. Not yet checked with other shops | Interviews in steps 11 and 12 show that these owners don't have a money-records problem worth paying for |
| 2026-12-31 | Step 1: leave customer credit and payment reminders out of the plan for now, and ask shop owners about them in steps 11 and 12 | Add them now; leave them out until owners have been asked | Claude's suggestion I accepted | The first plan covers sales, expenses and supplier payments. Nobody has asked for customer credit yet | None yet: a guess | Owners in the interviews name customer credit as a real problem |
| 2026-12-31 | Step 1: rethink the idea if fewer than 3 of 10 shop owners name a money-records problem on their own, before we suggest one | Stop only if none of 20 to 30 owners is interested; fewer than 3 of 10 name a problem | Claude's suggestion I accepted | Someone always says yes to a demo, so "nobody is interested" would almost never happen | None yet: the number 3 is Claude's guess | A better rule from the interview plan in step 11 |
| 2027-01-02 | Step 2: the tiny worker's one tool looks up a supplier's old balance and past payments | The academy's example, a tool that lists expense categories; a supplier ledger lookup | Me (what it looks up); Claude worded it as one tool | To say what is still owed after a payment, the worker needs the old balance and the past payments | One informal conversation: the shop keeps a ledger for each supplier | Interviews in steps 11 and 12 show that owners ask a different question more often |
| 2027-01-02 | Step 2: use a free model API for the toolkit instead of buying $5 of Claude credit | $5 of Claude credit (Claude's advice); a free API | Me (the free route); Claude picked Cloudflare Workers AI as the provider | My budget is at most $5 a month, and the toolkit uses only made-up data | Anthropic Console on this date: $0 credit, smallest purchase $5. Cloudflare's pricing page: 10,000 Neurons a day free | The free model can't use the tool reliably, or real customer data is about to go through the worker |
| 2027-01-02 | Step 2: our code does every sum, and the AI model only reads the result and answers in plain language | The model does the subtraction; the code does it | Me | A calculator gives the right answer, and the same one, every time | The first real run: the code worked out 25,000 and the model repeated it | Nothing so far: a wrong total is one of the biggest risks we named |
| 2027-01-02 | Step 2: Ledger Desk will record a normal payment at once, and ask the owner to confirm only a large, unusual or duplicate one. After every entry the owner sees a summary and can correct it | Confirm every payment; confirm only unusual ones; record normal ones at once, with a summary and a correction after each | Me | The work stays quick, and a mistake can still be put right | None yet: nothing is built, and no owner has been asked. What counts as large or unusual is not decided | Owners in steps 11 and 12 want to confirm every entry, or small mistakes get past the summary in tests |
| 2027-01-02 | Step 3: a payment is large if it is two times the supplier's average or more, from at least three past payments. With fewer, the owner's own limit counts. A sure duplicate is refused, and a possible one is asked about | One fixed amount for every supplier; a comparison with the supplier's past payments | Me | Each supplier has its own normal amount, and two identical cash payments on one day can both be real | None yet: the numbers 2 and 3 are my guesses | Owners in steps 11 and 12 say they would be asked too often, or a real mistake gets through |
| 2027-01-02 | Step 3, after the review: ignore capitals and extra spaces in supplier names, refuse wrong data and say why, and treat two different references as two payments | Ask the owner about wrong data or different references; compare names exactly | Me | A recorded duplicate hurts most: the balance becomes wrong, and the owner may think a payment was made when the money is still owed | In a trial run, the same payment under the name `supplier a` was recorded a second time | A shop has two suppliers whose names differ only in capitals or spaces, or owners often type a reference wrongly |
| 2027-01-02 | Step 3: ignore spaces at the start and the end of a payment's reference, and change nothing inside it | Compare references exactly; remove every space | Me | `101` and `101 ` are one reference, but a change inside it could make two different ones look the same | In a trial run, the reference `101 ` let a duplicate be recorded | Real receipts show references that people write in other ways |

## Co-founder interview, 2026-12-31

Summarized by Claude from my ten answers, and confirmed by me.

What we agree on:

1. Ledger Desk keeps the money ledger of AC and refrigerator parts shops on WhatsApp. The owner, or an employee the owner allows, sends the entries.
2. Missed entries, wrong totals and old records that are hard to find are guesses for now, not problems we have seen.
3. A digital ledger alone is not enough, because free apps exist. Owners will pay only if it saves them time or solves a problem that their current system doesn't.
4. Our strength is understanding the owner's problem closely, not special technology.
5. A wrong total is one of the biggest risks. Every entry needs a history, a backup and a way to correct it, and the founder answers for mistakes the software makes.

The three biggest unknowns:

1. Do these owners have a money-records problem that they would pay for every month?
2. Why do they keep the notebook when free apps exist?
3. Is the real trouble the supplier ledger, or customer credit?
