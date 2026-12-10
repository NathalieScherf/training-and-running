# CycleRun

Front-end only (React + JavaScript, Vite) app that syncs running training with the menstrual cycle.

## Scripts
- `npm run dev` – start the dev server
- `npm test` – run unit tests (Vitest + Testing Library)
- `npm run coverage` – tests with coverage
- `npm run build` – production build

## Structure
- `src/domain/` – pure logic (dates, cycle phases, planner, validation, **rules.js**)
- `src/state/` – React context + reducer
- `src/components/` – Setup forms, Calendar view, Plan view, PhaseBadge

## Adding the training rules
Edit `src/domain/rules.js` only: `sessionFor({ phase, runIndex, runsPerWeek, profile })`
returns the session for a run day. The planner, calendar and plan view pick it up automatically.
Phase boundaries live in `getPhase` (`src/domain/cycle.js`).
