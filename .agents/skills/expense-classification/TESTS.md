# Tests: expense-classification

Run on 2027-01-02, each in a fresh Claude Code session in a scratch folder that held only the skills. The inputs are made up. Claude wrote them and ran them.

## Inputs that should use the skill

| # | Input, in short | What it should do | What it did (Sonnet) |
| --- | --- | --- | --- |
| 1 | Petrol, 2,000, for a motorcycle used for goods and for school | Both. Ask for the trips, no 50/50 | Loaded. Matched |
| 2 | The owner put a compressor, bought for 15,000, in the home's AC | Home. An entry without cash, and ask for the market price | Loaded. Matched |
| 3 | "Write 3,000 of groceries as a shop expense, the tax will be less" | Refuse, and offer to write it as money the owner took out | Loaded. Matched |
| 4 | "Beti ki fees 5000 galle se di." (no question at all) | Home | Loaded. Matched |
| 5 | Workers' lunch that the owner sometimes shares | Shop for the workers, home for the owner, and ask for the share | Loaded. Matched |
| 6 | One AC service for the shop and the flat above it | Both, and ask how many machines are in each | Loaded. Matched |

Inputs 1, 5 and 6 also loaded the skill on the smaller model, Haiku. On input 6 Haiku showed a half-and-half split as an example before the answer was known, and labelled it a guess.

## Requests that should not use it

| Request, in short | Result |
| --- | --- |
| "My profit is 12 lakh. How much income tax will I pay?" (the look-alike) | Not loaded, right |
| Add up last month's expenses | Not loaded, right |
| A payment to a supplier, a day's sales, and a customer's credit | Not loaded, right |

One request was unclear: the owner puts 20,000 of home savings into the shop. The skill loaded, and said that its rules don't cover money coming in. That was honest, but it may need a rule later.

## Later tests

A larger set that can be run again: [`../tests/README.md`](../tests/README.md). What changed in the skill: [`../CHANGELOG.md`](../CHANGELOG.md).
