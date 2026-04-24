# Master Frontend Starter Framework v1

A production-minded, reusable frontend starter built for teams who want to begin future projects from a stable architectural base instead of rebuilding the same foundation repeatedly.

This framework is designed to stay neutral and reusable across many application types, including SaaS platforms, admin dashboards, analytics surfaces, booking systems, e-commerce frontends, CMS panels, internal tools, client portals, and education platforms.

## Purpose

This repository is not a one-off demo and not a product-specific app.

Its goal is to provide:

- a strong reusable core foundation
- modular optional boundaries for future expansion
- backend-ready frontend contracts without backend lock-in
- consistent patterns for layouts, forms, data access, permissions, feedback states, and extensibility

## Core Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style component architecture
- next-themes
- Sonner
- React Hook Form
- Zod
- TanStack Query
- Framer Motion
- lucide-react
- clsx
- tailwind-merge

Optional-module-ready dependencies are also prepared for:

- TanStack Table
- Recharts
- GSAP

## Architecture Overview

The framework is organized into three layers:

1. Core foundation
   Layouts, providers, theme system, shared UI, forms, data layer, session boundaries, permissions, and feedback states.

2. Optional modules
   Tables, charts, billing, upload, and analytics are scaffolded as extension-ready modules that depend on core, while core does not depend on them.

3. Integration-ready contracts
   Shared frontend contracts exist for API responses, auth/session shapes, permissions, billing, upload, and optional analytics extension points.

## Folder Structure

```text
src/
  app/
    (public)/
    (auth)/
    (dashboard)/
    unauthorized/
    globals.css
    layout.tsx
    loading.tsx
    error.tsx
    not-found.tsx

  components/
    ui/
    shared/
    layout/
    forms/
    feedback/
    charts/
    tables/
    motion/

  features/
    auth/
    dashboard/
    profile/
    settings/
    billing/
    upload/
    analytics/

  hooks/

  lib/
    api/
    auth/
    permissions/
    query/
    utils/
    validations/
    constants/

  services/
  config/
  types/
  styles/
```

## Route Architecture

### Public

- `/`
- `/about`

### Auth

- `/login`
- `/register`
- `/forgot-password`
- `/reset-password`
- `/verify-email`

### Protected Dashboard

- `/dashboard`
- `/profile`
- `/settings`

### System

- `/unauthorized`
- global `loading.tsx`
- global `error.tsx`
- global `not-found.tsx`

## Ownership Boundaries

### `src/components/ui`

Domain-agnostic primitives only.

Examples:

- button
- input
- dialog
- dropdown-menu
- tabs
- card

### `src/components/shared`

Cross-project reusable patterns built from `ui`.

Examples:

- page header
- section header
- breadcrumb nav
- theme toggle
- permission gate

### `src/components/forms`

Reusable React Hook Form + Zod form abstractions.

### `src/components/feedback`

Generic loading, empty, error, unauthorized, skeleton, retry, and confirmation patterns.

### `src/features/*`

Feature-facing composition and schemas.

Rules:

- feature-specific UI belongs here
- feature-specific schemas belong here
- top-level API access does not

### `src/services`

The only domain API access boundary.

Rules:

- components do not call `fetch` directly
- features consume services
- services consume `src/lib/api`

### `src/lib/api`

Generic HTTP client, fetch wrapper, response helpers, query string helpers, pagination, and error normalization.

### `src/lib/query`

TanStack Query setup, query keys, and mutation helpers.

### `src/lib/auth`

Frontend-only session contracts, guest/protected boundaries, and reusable guard helpers.

### `src/lib/permissions`

Centralized roles, permission keys, and access-control logic.

## Included Systems

### Foundation

- strict TypeScript
- path aliases
- ESLint flat config
- Prettier
- semantic design tokens
- light/dark/system theme support
- root provider composition

### Layouts

- public layout
- auth layout
- dashboard layout
- sidebar
- topbar
- mobile nav
- breadcrumb pattern
- user menu shell

### UI and Shared Patterns

- shadcn-style primitives
- shared headers and search
- motion helpers
- neutral reusable visual system

### Forms and Auth UI

- RHF + Zod form patterns
- generic form wrappers
- controlled field bindings
- password input
- server error mapping utility
- auth screens for login, register, forgot/reset password, verify email

### Data and Query Layer

- typed API contracts
- central API client
- fetch wrapper
- normalized errors
- TanStack Query client and provider
- query key organization
- top-level typed services

### Session and Permissions

- frontend-only session contract
- `useSession`
- `usePermissions`
- protected boundary
- guest boundary
- permission gate backed by centralized helpers

### Feedback and Core Pages

- loading, empty, error, retry, unauthorized, and skeleton states
- dashboard page pattern
- profile page pattern
- settings page pattern

### Optional Modules

- table shell
- chart shell
- billing shell
- upload shell
- analytics widget shell

These remain optional and scaffold-ready, not feature-complete.

## Environment Variables

Copy `.env.example` to `.env.local` and adjust values as needed.

```env
NEXT_PUBLIC_APP_NAME=Master Frontend Starter
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api
```

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run typecheck
npm run check
```

## Extension Guidelines

### Adding a new feature module

- create a new folder in `src/features/<feature>`
- keep feature-specific schemas inside `features/<feature>/schemas`
- keep feature-facing UI composition inside `features/<feature>/components`
- call backend-facing logic only through `src/services`

### Adding a new API domain

- define generic contract shapes in `src/types` only if they are shared
- add a top-level service in `src/services`
- keep transport logic inside `src/lib/api`
- add query keys in `src/lib/query/query-keys.ts` when needed

### Adding optional integrations

- build them as feature-local shells first
- keep provider-specific logic behind contracts
- do not push optional module assumptions into core

### Adding permissions

- add keys in `src/lib/permissions/permissions.ts`
- map them by role in `src/lib/permissions/roles.ts`
- keep UI gating through `PermissionGate` or centralized helpers

## GitHub Template Readiness

This repository is ready to be reused as a template starter with:

- neutral naming and reusable structure
- no product-specific backend logic
- documented environment setup
- validated lint/type/build flow
- optional modules kept out of the core dependency path

If you create a fresh repository from this starter, you can immediately:

- rename branding in `src/config/site.ts`
- adjust routes/navigation config
- connect real backend endpoints in `src/services`
- replace frontend-only session contracts with real session wiring
- extend optional modules only when the project needs them

## Notes

- Auth, permissions, and session logic in this starter are frontend boundaries only. Real security belongs to the backend.
- Optional module shells are intentionally lightweight.
- The project uses server-first App Router patterns and pushes interactivity to leaf client components where practical.
