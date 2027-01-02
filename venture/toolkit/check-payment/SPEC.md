# Spec: check a new payment

The rules and the cases are mine, translated into English by Claude. Claude checked the first draft and found five gaps. I decided how to close each one.

## What it does

It takes a new payment and the payments already in the ledger, and gives one of three answers, with the reason:

- **record**: write it in the ledger
- **ask**: ask the owner to confirm first
- **refuse**: don't write it

What goes in (the shape is Claude's suggestion):

- `payment`: supplier, amount in whole rupees, date (`2027-01-02`), and a reference if there is one
- `pastPayments`: the payments already in the ledger, in the same shape
- `owed`: what the shop owes this supplier before the new payment
- `today`: today's date
- `newSupplierLimit`: the owner's limit, used when there are too few past payments

What comes out: `answer` (`"record"`, `"ask"` or `"refuse"`) and `reason`, one short sentence.

## Rules

1. **Refuse** a payment if the supplier, the amount, the date and the transaction reference are all the same as one in the ledger. It is a duplicate.
2. **Ask** if the supplier, the amount and the date are the same but one of the two payments, or both, has no transaction reference. That is not enough to refuse it.
3. **Ask** if the payment is two times the average of the supplier's past normal payments, or more. The average needs at least three past valid payments to that supplier. With fewer than three, ask if the payment is at the owner's limit or above it.
4. **Ask** if the payment is more than what is still owed. It may be an advance, or a mistake.
5. **Record** the same amount to the same supplier on a different date, if no other rule gives a warning.
6. **Refuse** an amount of zero, a negative amount, or a date in the future. None of these can be a completed payment.
7. If one rule says refuse and another says ask, **refuse** wins. If no rule says refuse or ask, the answer is record.

## Cases

My cases, translated into English by Claude. All data is made up. For every case, today is 2 January 2027, and the owner's limit for a new supplier is Rs 10,000. That limit is only for testing: the real one is the owner's to set.

| # | In the ledger | New payment | Answer |
| --- | --- | --- | --- |
| 1 | Supplier A, 5,000, 1 Jan, ref 101 | Supplier A, 5,000, 1 Jan, ref 101 | **refuse** |
| 2 | Supplier A, 5,000, 1 Jan, no reference | Supplier A, 5,000, 1 Jan, no reference | **ask** |
| 3 | Supplier B, average payment 5,000, owed 30,000 | 10,000 | **ask** |
| 4 | Supplier B, average payment 5,000, owed 30,000 | 9,999 | **record** |
| 5 | Supplier C, average payment 20,000, owed 25,000 | 30,000 | **ask**, only because of rule 4 |
| 6 | Supplier A, 5,000 on 1 Jan | 5,000 on 2 Jan | **record** |
| 7 | Supplier A, owed 25,000 | 0 | **refuse** |
| 8 | Supplier A, owed 25,000 | -5,000 | **refuse** |
| 9 | Supplier A, owed 25,000 | a payment dated 3 Jan | **refuse** |
| 10 | Supplier D is new, with no past payments | 10,000 | **ask** |
| 11 | Supplier A, payments of 2,000, 3,000 and 10,000 (average 5,000); the last is on 1 Jan, ref 101 | the same: 10,000, 1 Jan, ref 101 | **refuse**, although it is also large |
| 12 | Supplier A, 5,000, 1 Jan, ref 101 | Supplier A, 5,000, 1 Jan, no reference | **ask** |
| 13 | Supplier E, two past payments of 500, owed 5,000 | 1,000 | **record**: two payments are too few for an average |
| 14 | Supplier B, average payment 5,000, owed 25,000 | 25,000 | **ask**, because of rule 3 |
| 15 | Supplier C, average payment 20,000, owed 25,000 | 25,000 | **record** |

Cases 11 to 15 come from my decisions on the five gaps. Claude put them into numbers.

"Average payment 5,000" means at least three past payments with that average. Where a case doesn't say what is owed, it is enough to cover the payment.

The awkward ones: in case 2, both payments may be real. In cases 3 and 4, one rupee changes the answer.
