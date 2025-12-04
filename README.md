<p align="center">
  <!-- Replace with a real image later -->
  <img src="./docs/banner.png" alt="Brainstorm Banner (Working Title)" width="75%" />
</p>

# Brainstorm (working title)

Real-time, anonymous idea sharing for teams, classrooms, friends, families, and more.

> **Note:** “Brainstorm” is a development name. The final product name is still to be determined.

<p align="center">
  <img src="https://img.shields.io/badge/status-active-blue.svg" />
  <img src="https://img.shields.io/badge/license-MIT-green.svg" />
  <img src="https://img.shields.io/badge/frontend-Vite%20%2B%20React-646CFF.svg" />
  <img src="https://img.shields.io/badge/backend-Express-black.svg" />
  <img src="https://img.shields.io/badge/package%20manager-pnpm-orange.svg" />
</p>

---

## Table of Contents

- [Overview](#overview)
- [Why Anonymous Ideation?](#why-anonymous-ideation)
- [Use Cases](#use-cases)
- [User Stories](#user-stories)
- [How It Works](#how-it-works)
- [System Overview](#system-overview)
- [Development](#development)
- [Project Status](#project-status)

---

## Overview

Brainstorm (working title) is a lightweight application for capturing ideas
anonymously inside collaborative rooms.

People often contribute more creative, more honest, and more diverse ideas when
their identity is not attached to what they share. The goal of this project is
to make it easy to run low-friction, anonymous brainstorming sessions that work
for everything from a family deciding dinner plans to an enterprise team
exploring new product directions.

Users can:

- Create rooms and share a join code  
- Join rooms without logging in  
- Submit ideas anonymously in real time  
- Eventually create persistent accounts and rooms, while still appearing as
  anonymous identities inside each room  

---

## Why Anonymous Ideation?

Groups frequently struggle with:

- Fear of judgment  
- Social pressure and hierarchy  
- Personality-driven idea filtering  
- Softened or withheld ideas to “fit in”  
- Ignoring or favoring contributions based on who said them  

Removing identity shifts the focus entirely to **the quality of ideas**.

Anonymous ideation can:

- Encourage more honest feedback  
- Surface more diverse perspectives  
- Enable more experimental ideas  
- Support more equitable participation  

---

## Use Cases

### Team Brainstorming Sessions
A product, engineering, or design team wants rapid idea generation without
anchoring on the loudest or most senior voices.

### Retrospective Feedback
Teams share candid feedback about what worked or didn’t work in a sprint or
release cycle, without interpersonal tension or hierarchy bias.

### Classroom or Educational Collaboration
Students contribute ideas, answers, or reflections anonymously, allowing shy or
anxious participants to engage equally.

### Workshops and Training Sessions
Facilitators run quick ideation rounds without putting participants on the spot,
gathering a wider spectrum of perspectives.

### Family Decisions
A family decides dinner, weekend plans, or vacation ideas without dominant
personalities pressuring the group.

### Friend Group Planning
Friends organize trips, parties, or outings where everyone can suggest ideas
freely, without worrying about group dynamics.

### Customer Feedback Sessions
Participants in a live feedback session share honest reactions, concerns, or
ideas without embarrassment or self-censorship.

### Product Focus Groups
Focus group members provide raw, unbiased input about new concepts without the
social pressure of stating opinions publicly.

### Nonprofit or Community Groups
Volunteers or community members raise suggestions or concerns anonymously,
especially when topics are sensitive or personal.

### Internal Culture or HR Feedback
Employees submit candid thoughts during town halls or retrospectives, enabling
leadership to gather more genuine insight.

### Cross-Functional Ideation
Departments like engineering, design, product, marketing, and leadership
collaborate in a space where titles do not influence whose ideas receive
attention.

### Distributed or Remote Teams
Remote team members brainstorm in real time with equitable participation,
without the uneven visibility that often occurs in video calls.

---

## User Stories

### As a participant

- I want to join a room quickly using a code so that I can start contributing immediately.
- I want to submit ideas anonymously so I can share freely without judgment.
- I want to see others’ ideas appear in real time so the conversation feels active and collaborative.
- I want a temporary identity (e.g., “Silver Falcon”) so I can reference my own ideas without exposing who I am.
- I want to stay anonymous even if I have a persistent account.

### As a room creator

- I want to create a room with a shareable join code so that others can join easily.
- I want rooms to persist so that I can review or continue the brainstorm later.
- I want basic moderation tools to remove inappropriate content or manage participation.
- I want to reopen past brainstorming sessions without losing the idea history.

### As a future registered user

- I want to create an account so I can manage or revisit rooms I’ve created.
- I want my account to persist, but still remain anonymous inside each room.
- I want each room to assign me a different anonymous identity so that my contributions are not traceable across rooms.
- I want to join multiple rooms without linking my identity between them.
- I want a history of rooms I’ve created or participated in, even if my identity in each was different.

### As an observer or facilitator

- I want to create a room for a group (class, team, workshop) and let participants contribute ideas freely.
- I want to review ideas during or after the session to guide discussion or make decisions.
- I want to export or summarize ideas for documentation or follow-up work.
- I want participants to feel psychologically safe sharing honest feedback.

### As a cross-functional or distributed team

- I want a neutral space where diverse roles (engineering, design, product, leadership) can brainstorm without hierarchy influencing responses.
- I want real-time idea flow so remote members can collaborate just as effectively as in-person teams.
- I want anonymity to reduce political pressure or team dynamics that suppress creativity.

---

## How It Works

1. **Create a Room**  
   A user creates a room and receives a shareable join code.

2. **Join the Room**  
   Participants enter the code and join instantly. No login required.

3. **Get a Random Identity**  
   Each participant is assigned a temporary anonymous identity inside the room
   (e.g., “Sapphire Heron”). These identities can reset per room, even for the
   same underlying user.

4. **Share Ideas**  
   Users submit ideas in real time. Everyone in the room sees updates
   immediately.

5. **Persist & Revisit**  
   Rooms and accounts can persist, but participants are always shown as
   anonymous identities inside each room.

---

## System Overview

    +----------------+        +------------------+        +---------------------+
    |    Frontend    | <----> |   API Backend    | <----> |   Database / Store  |
    | (Vite + React) |        |    (Express)     |        | (Rooms, Ideas, etc) |
    +----------------+        +------------------+        +---------------------+

    - Realtime updates (planned via websockets or similar)
    - Feature-based slices (rooms, ideas, identities)
    - Shared API contracts between frontend and backend
    - Observability-ready (logging, metrics, tracing) at the backend layer

---

## Development

The repository is structured as a fullstack, modular monorepo with:

- An **Express** backend API  
- A **Vite + React** frontend  
- **Shared contracts** for type-safe communication  
- **Feature-oriented slices** for each domain area (e.g., rooms, ideas)  
- **AI-safe boundaries**, with clear docs for agents and tools  

For more detail:

- [ARCHITECTURE.md](./ARCHITECTURE.md) — System layout and design decisions  
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Developer workflow and conventions  
- [AGENTS.md](./AGENTS.md) — Rules for AI-assisted changes  

Each feature folder includes a `task.md` describing how to work safely within
that feature.

---

## Project Status

Active development.  
See [CHANGELOG.md](./CHANGELOG.md) for incremental updates and version history.

---