# Check of step 03 before commit

Checked on 2027-01-02 with the work-checker skill. Pass and fail come from the code's report, [`step-check.md`](step-check.md) (no AI in it, saved unedited). The leads in part 2 are your AI's reading: check each quote yourself before you act on it.

**Where it ran:** Claude Code in the fork; the script ran in WSL Ubuntu. The type check and the 25 tests of `check-payment` were run separately, and passed.

## 1. What the code found

No exceptions.

## 2. Your AI's review: leads to check yourself

- [ ] **Fork synced.** Evidence found: 0 commits behind the academy.
- [ ] **Work and notes committed.** Partly: `bf6f26a` and `8d16294` are pushed. The last fixes are not committed yet.
- [ ] **No secrets or personal details.** See the code's report. All suppliers in the cases are made up.
- [ ] **Six cases, two of them awkward.** Evidence found: 25 cases, and "In cases 3 and 4, one rupee changes the answer." (`SPEC.md`).
- [ ] **Tests committed before the code.** Evidence found: in `bf6f26a` the code is only `throw new Error("not written yet")`. Tests 16 to 24 came in `8d16294`, before their fix. Test 25 shares a commit with its fix, and `NOTES.md` says so.
- [ ] **All tests pass, and Claude didn't change them.** Evidence found: 25 of 25 pass. Since `bf6f26a`, no line of the test file was removed or changed: lines were only added. Claude pasted in the tests that you sent.
- [ ] **`REVIEW.md` names a mistake your review caught.** Evidence found: "a capital letter or an extra space is enough for a duplicate payment to be recorded."
- [ ] **"Done when", grades and what I would do differently.** Evidence found in `NOTES.md`. Claude both wrote the code and graded it.
- [ ] **Practice questions.** Evidence found: "Practice: 10 of 10".
- [ ] **Decision log.** Evidence found: three rows for step 3, decided by "Me".
- [ ] **Reflection.** Evidence found: three lines.
- [ ] **Tag and push.** Not yet.

Another lead:

- [ ] **One rule has no test.** "A past payment is valid if rules 6 and 9 find no problem with it" (`check-payment.ts`). Claude removed this check in a temporary copy, and all 25 tests still passed.

## 3. Not checked

- Whether real owners agree with the rules. No owner has seen them yet.

## 4. Your decisions

- [ ] What counts as a "normal" past payment, because one very large one lifts the average.
- [ ] Whether the same reference with another amount or date should be a warning.
