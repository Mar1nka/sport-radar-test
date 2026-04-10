# Scoreboard Service

Implementation of a simple in-memory football scoreboard with TDD approach.

## Features

- Start a new match with 0-0 score
- Update match score by matchId
- Finish match (remove from scoreboard)
- Get summary of active matches sorted by:
  - total score (descending)
  - most recent match first

## Tech Stack

- Node.js
- TypeScript
- Vitest (tests)
- ESLint
- Prettier

## How to run

Install dependencies:
```npm install```

Run tests:
```npm test```

Run linter:
```npm run lint```

Build project:
```npm run build```


## Design decisions

- Matches stored in Map for O(1) access by id
- Sorting applied only in `getSummary`
- Deterministic ordering using score first, then startedAt, then insertion order (order) as fallback
- Validation is enforced in updateScore (non-existing matchId, negative score, and score decrease are rejected)
- TDD approach used for implementation

