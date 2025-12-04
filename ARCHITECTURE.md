# Architecture Overview

This project implements a small fullstack application using a modular,
feature-oriented architecture designed for clarity, maintainability, and
AI-assisted development.

The codebase is divided into the following top-level areas:

- **backend** — Express-based API, feature slices, observability, and integrations.
- **frontend** — Vite + React application using feature slices mirroring the backend.
- **contracts** — Shared API request and response schemas.
- **ai** — Documentation, prompts, and workflows that guide LLM development.
- **docker-compose.yml** — Local development environment definitions.
- **AGENTS.md** — Rules for safe automated or AI-driven code changes.
- **CONTRIBUTING.md** — Human developer workflow and guidelines.

The architecture emphasizes:

- **Atomic feature slices** on both backend and frontend
- **Dependency injection** for testability and separation of concerns
- **Shared contracts** for API consistency
- **Structured observability** (logging, metrics, tracing, health)
- **Minimal directory depth** to support LLM navigation
- **Safe boundaries for AI agents** (local contracts, task files, feature directories)
