# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Plus fraîche ma ville is a French government startup (startup d'état) that helps local authorities choose sustainable urban cooling solutions. This repository contains V2 of the website at https://plusfraichemaville.fr.

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode enabled)
- **Database**: PostgreSQL with Prisma ORM 7 (custom output path: `src/generated/prisma`)
- **Authentication**: NextAuth.js with Agent Connect integration
- **CMS**: External Strapi CMS (separate repository: https://github.com/incubateur-ademe/plusfraichemaville-cms)
- **Styling**: Tailwind CSS + DSFR (Système de Design de l'État français via `@codegouvfr/react-dsfr`)
- **State Management**: Zustand (stores in `src/stores/`)
- **Forms**: React Hook Form + Zod validation
- **Analytics**: Matomo
- **Error Tracking**: Sentry
- **Package Manager**: pnpm (enforced via preinstall script)
- **CRITICAL**: ABSOLUTELY NEVER use `npm` commands (like `npm install`). ALWAYS use `pnpm` exclusively.

## Development Commands

```bash
# Start development server (uses Turbopack)
pnpm run develop  # or pnpm run dev:start

# Start local server simulating production
pnpm run localAsProd  # or pnpm run dev:localAsProd

# Database operations
pnpm run dev:db:migrate      # Create and apply migration
pnpm run dev:db:push         # Push schema changes without migration
pnpm run dev:db:generateClient  # Generate Prisma client
pnpm run db:migrate          # Deploy migrations in production

# Code quality
pnpm run lint                # ESLint
pnpm run prettier            # Check formatting
pnpm run fixPrettier         # Fix formatting

# Tests
pnpm run test                # Run all tests once (Vitest)
pnpm run test:watch          # Run tests in watch mode

# Build
pnpm run build               # Production build
pnpm run start               # Start production server

# Utility scripts
pnpm run csm-mail-batch      # Send batch emails
pnpm run connect-sync        # Sync with Connect CRM
```

## Architecture

### App Router Structure

The app uses Next.js 15 App Router with route groups:

- **`(auth)/`**: Authentication pages
- **`(site-vitrine)/`**: Public-facing pages (marketing site)
- **`(static)/`**: Static pages (legal, cookies, etc.)
- **`(private)/`**: Authenticated pages (espace-projet, info-perso, statut-perso)
- **`api/`**: API routes (minimal use - prefer Server Actions)

### Server Components First

The project maximizes use of React Server Components for content pages. Client components are used only when necessary for interactivity.

### Data Layer Architecture

**Content (CMS):**

- All editorial content fetched from external Strapi CMS
- GraphQL queries in `src/lib/strapi/queries/`, typed with graphql-codegen (see below)
- Images served via CDN at `cdn.plusfraichemaville.fr`
- Cache revalidation via tags system

**Strapi types (graphql-codegen):**

- Types are generated from the CMS schema `src/lib/strapi/types/schema.graphql` into `src/generated/strapi/` (config: `scripts/strapi-codegen.ts`). Never edit generated files, and never hand-write a Strapi entity type.
- Write every query with `graphql(...)` from `@/src/generated/strapi/gql`, as a plain template literal (no `${}` interpolation), and call it with `strapiTypedGraphQLCall` from `src/lib/strapi/strapiClient.ts`.
- **After adding or changing a query or fragment, run `pnpm run strapi:codegen`.** Otherwise `graphql(...)` does not find the document and the call returns `undefined` (an error is sent to Sentry).
- After a CMS schema change: update `schema.graphql`, then run `pnpm run strapi:codegen`.
- Pass status, filters and sort as GraphQL variables, using the helpers in `commonStrapiFilters.ts`: `getStrapiPublicationStatus()` for the root query's `status`, and `getStrapiPublishedRelationFilter()` (and the other `getStrapi*Filter()` helpers) for relation fields, which do not accept `status`.
- Shared fragments (`ImageInfo`, `FicheSolutionCardInfo`, `RetourExperienceCardInfo`, …) live in `strapiFragments.ts`. Reference them by name (`...ImageInfo`) and codegen appends their definition to the document.
- Derive entity types from the generated query or fragment types in `src/lib/strapi/types/api/`, wrapped in `WithoutNullListItems` (Strapi declares list items as nullable; `strapiTypedGraphQLCall` strips the `null` items at runtime), e.g.:
  ```typescript
  export type Charte = WithoutNullListItems<NonNullable<GetAllChartesQuery["chartes"][number]>>;
  ```
- Use one type per query (complete page vs. card data, e.g. `FicheSolution` / `FicheSolutionCardData`). Components fed by several queries take a `Pick` of the fields they actually use.
- Generated nullable fields are `T | null` (not optional), and JSON fields are `unknown`: read string lists with `strapiJsonToStringArray`, images with `getStrapiImageUrl` (typed `StrapiImage`).

**Application Data (Database):**

- PostgreSQL database using custom Prisma schema (`prisma/schema.prisma`)
- Prisma client generated to custom path: `src/generated/prisma`. Import from `@/src/generated/prisma/client` in server code, and from `@/src/generated/prisma/browser` (types and enums only) in code used by client components
- All tables live in the `pfmv` PostgreSQL schema: every new model or enum needs `@@schema("pfmv")`, and raw SQL must prefix tables with `pfmv.`
- Prisma CLI configuration is in `prisma.config.ts`
- **All database queries isolated in** `src/lib/prisma/prisma[Domain]Queries.ts` files
- Never call Prisma directly from components, actions, or API routes (like route.ts)

**Server Actions Pattern:**

- All mutations use Server Actions (not API routes)
- Located in `src/actions/[domain]/` directories
- Must include `"use server"` directive
- Return type: `ResponseAction<T>` from `actions-types.ts`
- Structure:
  ```typescript
  export async function myAction(input: InputType): Promise<ResponseAction<ReturnType>> {
    // 1. Validate session/auth
    // 2. Validate input with Zod
    // 3. Call isolated Prisma query function
    // 4. Return { type: "success" | "error", message: string, data?: T }
  }
  ```

### External Integrations

**Services** (`src/services/`):

- `brevo/`: Email service (transactional emails)
- `connect/`: CRM Connect synchronization
- `mattermost/`: Team notifications

**External APIs:**

- Aides Territoires API: Funding opportunities
- API Adresse (BAN): French address geocoding
- Sirene API (INSEE): French business registry
- Strapi CMS: Content management

### Authentication Flow

- **NextAuth.js** with custom configuration in `src/lib/next-auth/auth.ts`
- **Agent Connect** OAuth provider for government employees
- Proxy protects private routes (regex: `/espace-projet.*`, `/info-perso.*`)
- User creation triggers:
  1. Fetch organization info from Sirene API
  2. Auto-attach to collectivité if applicable
  3. Attach pending project invitations by email
  4. Send welcome email via Brevo

### Security & Error Handling

- Content Security Policy configured in proxy (`src/proxy.ts`, ex-middleware) with nonce
- CSP headers include trusted domains for Matomo, maps
- Protected routes require authentication
- CSRF protection via NextAuth
- Sentry error tracking for production
- **CRITICAL**: Never use `console.error` in API routes or Server Actions. Always use `customCaptureException` from `src/lib/sentry/sentryCustomMessage` to ensure errors are properly logged in Sentry.

## Key Patterns & Conventions

### File Naming

**CRITICAL: ALL files MUST use `kebab-case`, never PascalCase or camelCase**

- ✅ Correct: `my-component.tsx`, `user-queries.ts`, `add-solutions-form.tsx`
- ❌ Wrong: `MyComponent.tsx`, `userQueries.ts`, `AddSolutionsForm.tsx`
- This applies to ALL files: components, forms, utilities, queries, etc.
- Named exports for components and functions (export name can be PascalCase, but filename must be kebab-case)
- Default exports only for Next.js pages/layouts

### Component Structure

**Example showing kebab-case filename with PascalCase export:**

```tsx
// File: my-component.tsx (kebab-case filename)
import clsx from "clsx";

type MyComponentProps = {
  label: string;
  isActive?: boolean;
};

// PascalCase export name, but kebab-case filename
export const MyComponent = ({ label, isActive }: MyComponentProps) => {
  return <div className={clsx("base-class", { "active-class": isActive })}>{label}</div>;
};
```

### Component

Create one component per file.

### Styling

- Tailwind utility classes primarily
- DSFR classes prefixed with `fr-` (French Design System)
- Use `clsx` for conditional classes

### Forms

- Forms should be put in `src/forms/[domain]/`
- React Hook Form with Controller wrapper
- Zod schemas in `src/forms/[domain]/`
- Reusable form field components in `src/components/common/`

### Error Handling

- Wrap Server Actions in try/catch
- Use `captureError` or `customCaptureException` from `src/lib/sentry/sentryCustomMessage`
- Return structured error responses with `ResponseAction` type

### TypeScript

- Strict mode enabled
- Avoid `any` types
- Define types/interfaces adjacent to usage or in `src/types/`
- Prisma custom types in `src/lib/prisma/prismaCustomTypes.d.ts`

## Environment Setup

1. Copy `.env.dist` to `.env.local`
2. Configure required variables:
   - `NEXT_PUBLIC_STRAPI_URL` and `STRAPI_TOKEN` (CMS access)
   - `DATABASE_URL` (PostgreSQL, without `?schema=`), in `.env` for the Prisma CLI and scripts
   - `NEXTAUTH_SECRET` and `NEXTAUTH_URL`
   - `AGENT_CONNECT_*` (OAuth credentials)
   - External API keys: BREVO, AIDES_TERRITOIRES, INSEE
3. Run `pnpm install`
4. Run `pnpm run dev:db:generateClient` to generate Prisma client
5. Run `pnpm run develop` to start dev server

## Important Notes

- **Node version**: 26.15.1 (enforced in package.json engines)
- **pnpm version**: 10.32.1 (enforced, no other package managers allowed)
- **Route groups** use parentheses syntax: `(private)`, `(auth)`
- **Strapi cache** TTL configured via `CMS_CACHE_TTL` env var
- **Server Actions** are the primary data mutation pattern (not API routes)
- **Proxy** (`src/proxy.ts`, formerly middleware) handles both authentication and CSP headers
- Always run icon updates before build: `react-dsfr optimize-css`

## Automated Tests

- Tests use Vitest and live in a `tests/` subfolder next to the code they cover: `src/helpers/permission-manager.ts` / `src/helpers/tests/permission-manager.test.ts`. They run in CI and need no database, network or env variables.
- Every bug fix comes with a test that reproduces the bug.
- Every new Server Action that requires a session has at least an "unauthenticated" and an "unauthorized" test. Mock `auth` and the query functions, but keep the real `PermissionManager`.
- Every Server Action must be declared in `src/actions/tests/server-actions-authorization.test.ts`, and every API route in `src/app/api/tests/api-routes-access.test.ts`: these tests check who can access them, and fail if one is missing. Business behavior is tested in the domain's own `tests/` folder.
- `src/tests/setup.ts` mocks the session, database client, Sentry and `fetch` for all tests. Use the helpers of `src/tests/auth-helpers.ts` to set the session and the user's role.
- `it.fails` marks a known bug: when you fix the bug, replace it with `it`.
- Project permissions go through `PermissionManager`, which only grants rights to members whose `invitation_status` is `ACCEPTED`. `getUserProjet` alone is not a permission check.
- Test business rules (permissions, calculations, mappings, validation) rather than display.

## Testing Locally

To test with production-like behavior:

```bash
pnpm run localAsProd
```

This cleans `.next`, builds, and starts the production server locally.

## Database Migrations

Development workflow:

```bash
# Make schema changes in prisma/schema.prisma
pnpm run dev:db:migrate  # Creates migration file and applies it
pnpm run dev:db:generateClient  # Regenerate Prisma client
```

Production deployment:

```bash
pnpm run db:migrate  # Applies pending migrations
```
