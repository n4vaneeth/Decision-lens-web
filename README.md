# Decision Lens Web

A small MERN app for comparing options, such as job offers, laptops or courses. You score each option against the things you care about, and the app shows which priority is driving the result.

Inspired by my brother's Decision Lens CLI tool, rebuilt as a web app.

## Features

- Create a decision with options, weighted criteria and scores
- Rank options with a deterministic weighted score, with ties sharing a rank
- See how many points each criterion contributes
- Move the weight sliders to see whether the winner changes
- Save decisions in MongoDB and reopen them later
- Delete decisions, with a confirmation first
## Technologies

- **Frontend:** React, Vite
- **Backend:** Node.js, Express, Zod
- **Database:** MongoDB Atlas, Mongoose
- **Testing:** Vitest, Supertest

## Architecture

```
React -> Express route -> validation -> controller -> MongoDB
                                            |
                                      scoring service
```

- `client/src/components`: screens
- `client/src/api.js`: all calls to the backend
- `server/src/routes`: maps URLs to controllers
- `server/src/validation`, `server/src/middleware`: input checks and error handling
- `server/src/controllers`: handles requests
- `server/src/services/scoring.js`: scoring logic, with no Express or MongoDB code
- `server/src/models`: database schema

Results are calculated on each request and never stored, so they always match the saved weights and scores.

### Scoring

`contribution = (weight / total weight) x score`

An option's total is the sum of its contributions.

### API

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Check that the server is running |
| GET | `/api/decisions` | List decisions |
| POST | `/api/decisions` | Create a decision |
| GET | `/api/decisions/:id` | Get one decision |
| POST | `/api/decisions/preview` | Score a decision without saving it |
| DELETE | `/api/decisions/:id` | Delete a decision |
## Setup

You need Node.js 22.12 or newer and a MongoDB connection string.

```
git clone https://github.com/n4vaneeth/Decision-lens-web.git
cd Decision-lens-web

cd server
npm install

cd ../client
npm install
```

Copy `server/.env.example` to `server/.env` and set `MONGO_URI`.

## Run

Use two terminals.

```
cd server
npm run dev
```

```
cd client
npm run dev
```

Open http://localhost:5173.

## Tests

```
cd server
npm test
```

## Screenshots

![Creating a decision](docs/screenshots/form.png)

![Comparing results](docs/screenshots/result.png)

## AI development experience

I used Code0 for the tasks below. I also used Claude for planning, for much of the application code, and for reviewing Code0's output. The full notes are in [docs/code0-log.md](docs/code0-log.md).

1. **Understanding the project:** Code0 explained the repo structure and listed what was missing.
2. **Scoring tests:** Code0 wrote five unit tests. The tie and flip tests in its first draft had wrong expected results, which were corrected before use.
3. **Delete feature:** Code0 added the delete route, controller, API call and button across five files. I tested cancelling, confirming and refreshing the page.
4. **TODO: API tests**

## Known limitations

- No login, so everyone using the same database sees the same decisions
- Saved decisions cannot be edited
- Slider changes are for exploring and are not saved
- Not deployed
