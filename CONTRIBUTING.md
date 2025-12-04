# Contributing

This repository uses a feature-oriented, slice-based architecture. Each feature
lives in its own directory with its own routes, services, repos, contracts, UI,
and a `task.md` file that describes how both humans and AI tools should work on it.

## Development Guidelines

- Work inside one feature at a time.
- Do not modify other features unless absolutely required.
- Use the shared `contracts/` directory as the canonical API schema.
- Each feature must have its own `contracts.ts` file that re-exports only what it needs.
- Backend logic belongs in services and repos, not routes.
- Observability concerns (logging, metrics, tracing) stay in `backend/observability`.
- External dependencies belong in `backend/integrations`.

## Running the Project

This project uses `pnpm` workspaces. Backend and frontend dependencies are
managed individually.
