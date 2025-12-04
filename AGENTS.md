# Agent Guidelines

Automated or AI-driven changes must follow the architectural boundaries
defined by the project.

## Rules

1. Do not modify code outside the active feature unless explicitly instructed.
2. Only import API contracts via the feature's local `contracts.ts`.
3. Do not modify files in `contracts/` unless the commit purpose is schema evolution.
4. Never change observability, integration, or DI scaffolding without human review.
5. Keep all changes local, minimal, and reversible.
6. Preserve directory structure and naming conventions.
7. When adding files, prefer shallow paths and avoid nesting unless necessary.

## Feature Task Files

Each feature directory contains a `task.md` file that describes how an agent
should handle changes within that feature, including what files may be modified
and what boundaries must not be crossed.
