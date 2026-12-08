# CLAUDE.md — Sheyda Support CRM (agent handoff)

You are implementing the Sheyda support CRM. You never ask questions: every open point has a default in `DECISIONS.md` and `docs/specs/07-open-questions-and-decisions.md`. Execute the default and continue.

## Source priority (higher wins on conflict)
1. `DECISIONS.md`
2. `docs/specs/01-prd.md`
3. `docs/specs/03-screens/SCR-*.md`
4. `contracts/` (`openapi.yaml`, `schema.prisma`, `events.md`, `ai-provider.ts`, `category-fields.json`, `diagnosis-rules.json`)
5. `docs/specs/04-design-system.md` + `design-tokens/tokens.json`
6. `prototype/` (visual reference only; never copy its code)

`reference/lofi-v3/` is a flow reference only (D-33). Do not copy any CSS or JS from it. Do not open `src/`, `sheyda-support-PRD.*` or `sheyda-support-map.html` (D-18).

## Build order
Follow `IMPLEMENTATION_PLAN.md` sprint by sprint. Each task ID (TSK-xxx) is in `docs/specs/05-backlog.md` and `docs/backlog.csv`.

## Stack (D-19)
- pnpm workspaces + Turborepo: `apps/web` (Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS 4), `apps/api` (NestJS 11, Prisma 6, PostgreSQL 16 + pgvector, Redis 7 + BullMQ, Socket.IO), `packages/ui`, `packages/contracts`.
- Tests: Vitest (unit), Playwright + axe-core (E2E, a11y). k6 for load.
- Node 22 LTS.

## Hard rules
- All UI text comes from `locales/fa.json` via next-intl. No Persian string literal in `.ts`/`.tsx` (lint rule `no-persian-literal`).
- Only words in `docs/specs/08-glossary.md`. English names in code exactly as the glossary "شناسه در کد" column.
- No raw colors, sizes or durations in components: use tokens (`var(--color-…)`). Regenerate CSS with `node scripts/build-tokens.mjs <out>`.
- At most one `Button variant="primary"` per region.
- Every permission is enforced in the API with `@Can('<action>')` using the matrix in PRD §4.2. Hiding a button is not access control.
- Every ✓ل action in PRD §4.2 writes an `AuditLog` row. `AuditLog` has INSERT/SELECT grants only.
- External systems are reached only through adapters (`SheydaAccountAdapter`, `SheydaCatalogAdapter`, `TelephonyAdapter`, `FlamingoAdapter`, `SmsAdapter`, `AiProvider`) with `mock` and `live` implementations selected by env (D-23). Default `mock`.
- No PII to Flamingo or AI: `customerRef` = HMAC of customer id; text passes `maskPii()` first (FR-FLM-07, D-24).
- Messages with `isInternal = true` never leave `/api/public` or the `/public` socket. A contract test enforces this.
- Store UTC; display `Asia/Tehran` with Jalali calendar (`Intl.DateTimeFormat('fa-IR-u-ca-persian')`). Accept Persian and Latin digits in every input (`normalizeDigits`).
- No runtime dependency on a foreign CDN (NFR-NET-01). Fonts are self-hosted.
- No secrets in code. Use `.env` (see `.env.example`).
- Product contains no demo elements (D-32).
- The Sheyda admin panel is the system of record: CRM reads it, never writes (D-37). Every record links to it with `admin.openLink` audit (D-41). Stream keys never enter the CRM (D-39).

## Non-goals (do not build)
NG-01..NG-11 in PRD §5: no refunds, no discount-code creation, no voice bot/IVR, no customer thumbs up/down, no live listening, no email/social, no demo switches, no data migration, no native mobile app for agents, no other languages, no bot write actions before v4.

## Definition of Done
See `docs/specs/05-backlog.md` §4. Run before every commit:
```bash
pnpm lint && pnpm typecheck && pnpm test
```
Commit format: `<type>: <description>` (feat, fix, refactor, docs, test, chore, perf, ci).

## Task tool
Never create epics or tasks in Flamingo or Felomingo. `docs/backlog.csv` is the hand-off; the PM imports it (D-31, D-34).

## Regenerate docs
```bash
node scripts/build-spec.mjs        # writes docs/PRODUCT_SPEC.md
node scripts/build-tokens.mjs      # writes prototype/tokens.css
```
