# Cross-Platform Monorepo Template

A monorepo blueprint built for shipping high-performance applications across Web, Desktop, Mobile, and Backend API environments using **pnpm Workspaces**

## Architecture Blueprint

```text
                       ┌──────────────────────────────┐
                       │    packages/shared           │
                       │    (UI, Zod Schemas, Types)  │
                       └──────────────┬───────────────┘
                                      │
         ┌────────────────────────────┼────────────────────────────┐
         ▼                            ▼                            ▼
┌──────────────────┐         ┌──────────────────┐         ┌──────────────────┐
│  apps/web        │         │ apps/desktop-mob │         │  apps/api        │
├──────────────────┤         ├──────────────────┤         ├──────────────────┤
│ Next.js App Router│         │ Vite + React     │         │ NestJS Framework │
│ Server-Side (SSR)│         │ Client SPA (CSR) │         │ REST/GraphQL API │
│ Optimized SEO    │         │ Tauri/Capacitor  │         │ Edge / Cloud     │
└──────────────────┘         └──────────────────┘         └──────────────────┘
```

## Features


## Directory Structure

```text
├── apps/
│   ├── api/                 # NestJS Backend API Engine
│   ├── desktop-mobile/      # Vite Client SPA (Target for Tauri / Capacitor)
│   └── web/                 # Next.js Server-Side App Portal
├── packages/
│   └── shared/              # Shared Design System, Zod Types, & Schemas
├── eslint.config.js         # Unified Workspace Rules (Auto-Formatting)
├── package.json             # Workspace Entry Scripts
├── pnpm-workspace.yaml      # Monorepo Topology Config
└── tsconfig.json            # Base Strict TypeScript Controls

```

## Getting Started

### Prerequisites

Ensure you have [Node.js (v18+)](https://nodejs.org/) and [pnpm](https://pnpm.io/) installed globally on your machine.

### 1. Initialize the Monorepo Template

To use this boilerplate as a fresh foundation, copy this directory layout, navigate to the root, and spin up your local virtual pipeline:

```bash
# Install all dependencies across the entire workspace structure
pnpm install

```

### 2. Running Local Development

You can execute your applications simultaneously using the global orchestrator task loop:

```bash
pnpm dev:all

```

This runs the following infrastructure layers concurrently:

* **NestJS API:** [http://localhost:3009](http://localhost:3009)
* **Next.js Web Portal:** [http://localhost:3001](http://localhost:3001)
* **Vite Native Frontend:** [http://localhost:5173](http://localhost:5173)

---

## Development Workflows

### How to Add New Shared UI Components

1. Create your component inside `packages/shared/src/ui/NewComponent.tsx`.
2. Add `"use client";` at the very top of the file if the component depends on state hook changes (`useState`, `useEffect`) so Next.js handles its boundary allocation safely.
3. Export the component cleanly inside `packages/shared/src/index.ts`.
4. Import it inside any frontend application:
```tsx
import { NewComponent } from '@repo/shared';

```



### Enforcing Code Quality and Layout Format

To clean up file structures, repair TypeScript syntax warnings, and force uniform styling code-wide, run the root correction engine:

```bash
pnpm lint:fix

```


## Building for Production

When you are ready to prepare code bundles for active deployments (Cloud hosting, Docker images, Tauri binaries, or Capacitor mobile wrappers), execute the uniform build engine:

```bash
pnpm build:all
```

* **`apps/web`** will compile into a server-optimized production Next.js cluster.
* **`apps/desktop-mobile`** will output a clean, static asset bundle inside its local `/dist` directory, ready to be picked up by native wrapping utilities.
* **`apps/api`** will generate a minified production JavaScript server target.
