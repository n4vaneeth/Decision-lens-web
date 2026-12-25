# Code0 log
## 1. Unit tests for the scoring engine
- **Asked:** Vitest tests for ranking, ties, missing scores, zero total weight and a weight change that flips the winner.
- **Code0 produced:** Five tests. In its first draft, the tie and flip tests had wrong expected results. Its second draft fixed them.
- **I verified:** Ran the tests (5 passed) and worked out the tie and flip totals by hand. Claude helped me review the drafts.
- **I changed:** Corrected a wrong total in a comment and added exact score checks.
- **Outcome:** The scoring engine is covered by five passing tests.
## 2. Understanding the project
- **Asked:** Explain the repo structure and what was missing for a working MERN app.
- **Code0 produced:** A summary of client and server, plus a list of missing parts.
- **I verified:** Compared it with the actual folders. It described some empty folders as if they already had code.
- **I changed:** Skipped its login, Docker and state library suggestions to keep the app small.
- **Outcome:** Used the rest of its list to plan the database connection, API and proxy.

## 3. Delete feature
- **Asked:** A delete API route and a Delete button with a confirmation.
- **Code0 produced:** Changes to five files across the backend and frontend. It was slow on the free model.
- **I verified:** Tested cancel, confirm and page refresh, and checked that only the expected files changed. Claude helped me review the code.
- **I changed:** Nothing.
- **Outcome:** Decisions can be deleted from the list.