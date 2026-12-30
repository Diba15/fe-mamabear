# Frontend Mamabear

Frontend repository for the **RevoU x MamaBear Fullstack Virtual Internship** (8 weeks, 4 sprints).

This repository uses a **modular monolith** structure inside a single Next.js application to serve two apps built in parallel by two groups: **MamaBear Online Store (Group A)** and **Ops Hub (Group B)**.

> **Project status:** Initial scaffold only. Route placeholders and module directories are in place; application features, backend integration, AI integration, design tokens, and automated tests are **Planned**.

Official project brief: [https://supportrevou.github.io/vi-fsse-mamabear/](https://supportrevou.github.io/vi-fsse-mamabear/)

---

## Project Overview: Group A vs Group B

| Aspect                      | Group A — MamaBear Online Store                                                                             | Group B — Ops Hub                                                                    |
| --------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| **Route prefix**            | `src/app/(main)` (`/`)                                                                                      | `src/app/ops-hub` (`/ops-hub`)                                                       |
| **Module directory**        | `src/modules/online-store`                                                                                  | `src/modules/ops-hub`                                                                |
| **Auth routes**             | `src/app/(auth)` (`/login`, `/register`) — shared; flow to be finalized                                     | `src/app/(auth)` (`/login`, `/register`) — shared; flow to be finalized              |
| **Core features (Planned)** | Catalog & admin, cart & checkout (sandbox payment)                                                          | Order hub, stock & warehouse, dashboard                                              |
| **AI feature (Planned)**    | AI product finder via OpenRouter with medical guardrails (health questions redirected to MamaBear WhatsApp) | AI assistant via OpenRouter (any data mutation requires explicit staff confirmation) |
| **Current status**          | Scaffold placeholder page & layout                                                                          | Scaffold placeholder page & layout                                                   |

---

## Tech Stack

Exact packages and versions from `package.json`:

| Category             | Technology                                          | Version               |
| -------------------- | --------------------------------------------------- | --------------------- |
| **Framework**        | Next.js (App Router, Turbopack)                     | `16.5.3`              |
| **UI Library**       | React / React DOM                                   | `19.3.1`              |
| **Styling**          | Tailwind CSS (`@tailwindcss/turbopack`)             | `4.3.3`               |
| **Language**         | TypeScript                                          | `^5`                  |
| **Linting**          | ESLint / `eslint-config-next`                       | `^10` / `16.5.3`      |
| **Type definitions** | `@types/node` / `@types/react` / `@types/react-dom` | `^20` / `^19` / `^19` |

Key configuration in `next.config.ts`:

- `cacheComponents: true`
- `partialPrefetching: true`
- Turbopack CSS loader rule using `@tailwindcss/turbopack`

Planned integrations (not yet installed in `package.json`):

- **AI provider:** OpenRouter (Planned)
- **Automated testing:** Test runner/framework to be selected and configured (Planned)
- **Brand fonts:** `Quicksand` & `Urbanist` (Planned; starter currently loads `Geist` and `Geist_Mono` in `src/app/layout.tsx`)

---

## Folder Structure

```text
fe-mamabear/
├── AGENTS.md                        # Next.js agent rules (do not delete)
├── next.config.ts                   # Next.js configuration
├── eslint.config.mjs                # ESLint flat configuration
├── tsconfig.json                    # TypeScript configuration (@/* -> ./src/*)
├── package.json                     # Dependencies and npm scripts
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css              # Global Tailwind entry & starter CSS variables
    │   ├── layout.tsx               # Minimal root layout (fonts, global styles)
    │   ├── (auth)/                  # Shared authentication routes (Planned logic)
    │   │   ├── layout.tsx
    │   │   ├── login/page.tsx       # /login placeholder
    │   │   └── register/page.tsx    # /register placeholder
    │   ├── (main)/                  # Group A: Online Store routes
    │   │   ├── layout.tsx           # Storefront layout shell
    │   │   └── page.tsx             # / placeholder
    │   └── ops-hub/                 # Group B: Ops Hub routes
    │       ├── layout.tsx           # Dashboard layout shell
    │       └── page.tsx             # /ops-hub placeholder
    └── modules/
        ├── online-store/            # Group A domain logic & components
        │   ├── components/
        │   ├── hooks/
        │   ├── services/
        │   ├── types/
        │   └── README.md
        ├── ops-hub/                 # Group B domain logic & components
        │   ├── components/
        │   ├── hooks/
        │   ├── services/
        │   ├── types/
        │   └── README.md
        └── shared/                  # Shared UI, hooks, lib, and types
            ├── components/
            ├── hooks/
            ├── lib/
            ├── types/
            └── README.md
```

---

## Getting Started

### Prerequisites

- Node.js (compatible with Next.js `16.5.3` and `@types/node` `^20`)
- npm

### Installation

```bash
git clone <repository-url>
cd fe-mamabear
npm install
```

### Available Scripts

Only the scripts defined in `package.json` exist currently:

| Command         | Underlying Script | Purpose                                                       |
| --------------- | ----------------- | ------------------------------------------------------------- |
| `npm run dev`   | `next dev`        | Start the local development server at `http://localhost:3000` |
| `npm run lint`  | `eslint`          | Run ESLint across the repository                              |
| `npm run build` | `next build`      | Create a production build                                     |
| `npm run start` | `next start`      | Run the production build locally                              |

Current placeholder routes after running `npm run dev`:

- `/` — Online Store (Group A)
- `/login` — Login (shared auth)
- `/register` — Register (shared auth)
- `/ops-hub` — Ops Hub (Group B)

> Note: No `test` script is configured in `package.json` yet (**Planned**).

---

## Environment Variables

No `.env.example` or `.env*` files exist in this repository yet, and no environment variables are currently read in `src/`.

Planned variable categories (names only — no secret values should ever be committed; exact names must be finalized and documented in `.env.example` before integration):

- `NEXT_PUBLIC_API_BASE_URL` *(Planned)* — Base URL for the backend API
- `OPENROUTER_API_KEY` *(Planned)* — Server-side API key for OpenRouter AI features
- `OPENROUTER_MODEL` *(Planned)* — Default OpenRouter model identifier
- `WHATSAPP_CONSULTATION_URL` *(Planned)* — MamaBear WhatsApp link for medical guardrail redirects

---

## Collaboration Rules

- **Folder ownership**
  - **Group A** owns `src/app/(main)/` and `src/modules/online-store/`.
  - **Group B** owns `src/app/ops-hub/` and `src/modules/ops-hub/`.
  - Cross-module imports between `online-store` and `ops-hub` are currently allowed by team agreement, so keep changes coordinated.
- **Shared changes require mutual agreement**
  - Any modification in `src/modules/shared/`, `src/app/(auth)/`, `src/app/layout.tsx`, `src/app/globals.css`, `package.json`, or `next.config.ts` must be agreed upon by both Group A and Group B before merging.
- **Commit hygiene**
  - Use **one commit per fix or logical unit of work**.
- **Code review**
  - All pull requests must pass **mentor code review** before merging.
- **Testing requirement**
  - Core business logic must be covered by automated tests (**Planned** — test tooling to be added in a future sprint).
- **Next.js 16 note**
  - Keep `AGENTS.md` intact as noted inside that file, and follow the installed Next.js docs before modifying framework-level code.

---

## Sprint Schedule & Gates

The program runs for **8 weeks across 4 two-week sprints**:

| Sprint       | Duration  | Phase                        | Gate / Milestone                                    |
| ------------ | --------- | ---------------------------- | --------------------------------------------------- |
| **Sprint 1** | Weeks 1–2 | Foundation & Visual Shell    | Refer to the official brief for exact gate criteria |
| **Sprint 2** | Weeks 3–4 | Discovery & Data Integration | Refer to the official brief for exact gate criteria |
| **Sprint 3** | Weeks 5–6 | Transaction Engine           | Refer to the official brief for exact gate criteria |
| **Sprint 4** | Weeks 7–8 | App Management & Go-Live     | Refer to the official brief for exact gate criteria |

> Exact deliverables, cohort dates, and gate pass requirements are defined in the official brief: [https://supportrevou.github.io/vi-fsse-mamabear/](https://supportrevou.github.io/vi-fsse-mamabear/)

---

## Design Tokens

Status: **Planned** (not yet applied in `src/app/globals.css` or `src/app/layout.tsx`).

### Color Palette

| Token        | Hex       | Usage Notes                                             |
| ------------ | --------- | ------------------------------------------------------- |
| Soft Pink    | `#FACBD8` | Surfaces, subtle accents, highlights                    |
| Primary Pink | `#D5557E` | Primary actions/buttons (**use black text on buttons**) |
| Brown        | `#6C4735` | Brand accent, headings, or secondary emphasis           |

### Typography

| Role         | Font Family | Status  |
| ------------ | ----------- | ------- |
| **Headings** | `Quicksand` | Planned |
| **Body**     | `Urbanist`  | Planned |
