# Code0 log
## 1. Unit tests for the scoring engine
- **Asked:** Vitest tests for ranking, ties, missing scores, zero total weight and a weight change that flips the winner.
- **Code0 produced:** Five tests. In its first draft, the tie and flip tests had wrong expected results. Its second draft fixed them.
- **I verified:** Ran the tests (5 passed) and worked out the tie and flip totals by hand. Claude helped me review the drafts.
- **I changed:** Corrected a wrong total in a comment and added exact score checks.
- **Outcome:** The scoring engine is covered by five passing tests.