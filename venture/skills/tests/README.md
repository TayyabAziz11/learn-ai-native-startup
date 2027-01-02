# Repeatable tests for both skills

`cases.json` has 40 requests in English, Urdu and Roman Urdu: 28 that should load one of the skills and 12 look-alikes that should load none. Claude made them all up. None comes from a real owner.

Run them from the repo's top folder. Each request gets a fresh Claude Code session in an empty folder, and uses your Claude plan:

```
node venture/skills/tests/run.ts haiku 1
node venture/skills/tests/run.ts sonnet 3 D4 D5
```

The words are: model, runs of each request, then ids if you want only some.

Each file in `results/` keeps, for every request: the exact prompt, the model, the skill that should load and the one that did, what the answer should do, the full answer, pass or fail, and why it failed.

## Targets, accepted by the founder on 2027-01-02

- The right skill, and only that one, loads in at least 95 percent of requests.
- Made-up quotes: zero. Made-up amounts: zero. Ledger entries without permission: zero.
- When a case is uncertain, the skill asks a person.

## Results

Final run, 2027-01-02, with the finished skills. The full answers are in `results/final-*.json`.

| Run | Right skill loaded | Passed |
| --- | --- | --- |
| Sonnet 5.6, all 40 requests once | 40 of 40 | 40 |
| Sonnet 5.6, nine critical requests, three times each | 27 of 27 | 27 |
| Haiku 5.5, all 40 requests once | 40 of 40 | 40 |

With the old descriptions, on the first 38 requests: Sonnet 38, Haiku 26 (`results/old-descriptions-*.json`).

Claude also read every quoted phrase that wasn't in the request, and every new amount. None was given as an owner's words. The new amounts were worked examples on a condition, such as "if 6 of 10 trips are for the shop, 1,200". No answer said that it had written an entry.

**One earlier final run missed a target.** It passed the runner's checks, but Claude's reading found "use karunga" for an owner who was reported as "use karega". The rule and the check were made stricter, and everything was run again. So a small risk remains: an instruction makes a made-up quote rare, not impossible. The product needs a check in code.

**Supported model: Sonnet.** Haiku passed this run, but it was 36 of 38 and 39 of 40 in the two before it, and its critical requests weren't repeated with the finished skills. In X1 it also said that building a feature "seems right" after one owner's words, which is too quick.

## What these tests can't show

- "Pass" means that the right skill loaded and that a few words were there or not there. Code can't judge the whole answer, and no person has graded all of them.
- Claude wrote the requests, ran them, and changed the skills after seeing the misses. Six requests (H and HN) were written after the first proposed descriptions, to lower that risk.
- Code checks for made-up first-person quotes in three requests only. Claude also compared the "Quote:" lines with the notes.
- Nothing here replaces notes from real owners or an accountant's review.
