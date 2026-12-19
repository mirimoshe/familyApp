# CLAUDE.md

Instructions for Claude (and any AI assistant) working in this repository.

@AGENTS.md

## The project

A Hebrew, right-to-left family app (shopping, tasks with points, calendar, family management) for one family, built with Expo + Supabase. Android only. Read these before changing anything:

- [`docs/architecture.md`](docs/architecture.md): layers, data flow, security model
- [`docs/code-style.md`](docs/code-style.md): how code is written here
- [`docs/adr`](docs/adr): decisions and why they were made

## This is a learning project

The owner is learning as we go and wants full transparency.

- After every step, report: the exact commands you ran and what each does, every file you created or changed, and the concept behind it.
- Prefer small steps she can follow over large changes.
- When there is a real choice (a library, a data model, a trade-off), explain the options and let her decide. Record significant decisions as a new ADR.
- Never hide a problem: say what failed, with the output.

## Workflow

- Never commit to `main`. One branch per task: `feat/...`, `fix/...`, `docs/...`, `chore/...`.
- Commit messages follow Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), in English.
- Changes reach `main` only through a pull request that the owner reviews and merges.
- Before saying a task is done, run and pass: `npm run lint`, `npm run typecheck`, and tests once they exist.

## Code rules (summary of docs/code-style.md)

- Folders by type: `src/app`, `src/components`, `src/hooks`, `src/api`, `src/lib`, `src/theme`, `src/types`.
- Screens are self-contained; move a piece to a shared folder only when a second screen needs it.
- Screens, components and hooks never import Supabase; database access only through `src/api` (ESLint enforces this).
- Early returns, descriptive English names, no `any`.
- A Hebrew comment above every step of the code.

## Security rules

- Never put secrets in code or in git. Secrets live in `.env` (ignored by git); commit only `.env.example` with empty values.
- The Supabase `service_role` key is never used in the app, only in Edge Functions.
- Every new table gets Row Level Security policies and a test proving another family cannot reach its rows.
- Permissions are enforced in the database, never only by hiding UI.
- Do not enter passwords or sign in on the owner's behalf; ask her to do it.

## Design

The approved design is the "family edition": each tab is a corner of the family's apartment (purple striped wall, fridge door, cork board, hanging calendar, photo wall) with an orange sofa as the tab bar. Headings use Frank Ruhl Libre, body text Heebo. Colors and fonts come from `src/theme`, never hard-coded in screens.
