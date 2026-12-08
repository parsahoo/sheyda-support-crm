# برنامهٔ پیاده‌سازی (Implementation plan)

ترتیب اجرا برای ایجنت و تیم. تولیدشده از `docs/backlog.csv`. هر اسپرینت شنبه شروع و جمعهٔ هفتهٔ دوم تمام می‌شود. ظرفیت: ۹ روز FE و ۹ روز BE در هر اسپرینت (D-20). تخمین‌ها فرض می‌کنند کد با ایجنت AI نوشته می‌شود و ۴۰٪ کمتر از برآورد اول‌اند؛ در عوض ۳ روز از هر اسپرینت برای سناریوهای تست رزرو است (D-54).

## قاعده‌های اجرا

1. تسک‌ها را به ترتیب همین فایل انجام بده؛ تسک بعدی را قبل از سبز شدن DoD تسک قبلی شروع نکن.
2. برای هر تسک: اول سناریوهای `TS-*` همان FR از `docs/specs/10-test-scenarios.md` را خودکار کن (Vitest، Playwright یا تست قرارداد)، بعد کد، بعد refactor. سناریوی منفی و مرزی جا نیفتد.
3. اگر API بیرونی آماده نیست، adapter `mock` را کامل بساز و ادامه بده (D-23).
4. بعد از هر اسپرینت: `node scripts/build-spec.mjs` و به‌روزرسانی `06-traceability.md`.

## Milestoneها

| نسخه | اسپرینت‌ها | تاریخ | شرط خروج |
|---|---|---|---|
| ن۱ | S1–S4 | ۲۱ آذر تا ۱۶ بهمن ۱۴۰۵ | همهٔ سناریوهای ن۱ در `10-test-scenarios.md` (جریان‌های FL-01..FL-08، FL-12 و سناریوهای مشترک X) در Playwright و تست قرارداد سبز، بدون ایراد critical؛ axe ۰ serious؛ k6 NFR-SCALE-01. |
| پایلوت ن۱ + ن۲ | S5–S6 | ۱۷ بهمن تا ۱۴ اسفند ۱۴۰۵ | سناریوهای ن۲ (FL-09، FL-13، FL-14، استعلام با زبانهٔ مشتری‌ها) سبز؛ کار نگه‌داری ضبط تأیید شد؛ M-06 ≥ ۹۰٪ در نمونهٔ هفتگی؛ هیچ ایراد critical باز از پایلوت. |
| ن۳ | S7–S8 | ۱۴ فروردین تا ۱۰ اردیبهشت ۱۴۰۶ | سناریوهای ن۳ (FL-10، FL-11، گزارش مدیریتی TS-REP) سبز؛ کلید قطع AI < ۵ ثانیه؛ دروازهٔ هر دسته از دادهٔ واقعی. |

## S1 · ۲۱ آذر تا ۴ دی ۱۴۰۵ (2026-12-12 → 2026-12-25) · FE 8.5 / BE 9 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-001 | ST-01 | BE | 1 | Scaffold pnpm+Turborepo monorepo (apps/web, apps/api, packages/ui, packages/contracts), CI (lint, typecheck, test, gitleaks) |
| TSK-002 | ST-01 | FE | 2 | packages/ui: tokens.css from tokens.json, Button/IconButton/TextField/Badge/Tabs/FilterChips |
| TSK-003 | ST-01 | FE | 1 | AppRail + PageHeader + Breadcrumb from a single nav config with role filtering |
| TSK-004 | ST-02 | FE | 1 | ResizablePanel (drag, keyboard, Alt+[ / Alt+], persisted in uiPrefs) |
| TSK-005 | ST-03 | FE | 0.5 | Theme toggle stored in uiPrefs; data-theme on html |
| TSK-006 | ST-04 | FE | 0.5 | i18n: next-intl with locales/fa.json; lint rules no-persian-literal and glossary check |
| TSK-007 | ST-04 | FE | 0.5 | Utils: normalizeDigits, normalizePhone, formatJalali, formatNumber (+ unit tests) |
| TSK-008 | ST-05 | FE | 0.5 | Shortcuts dialog (?) and 5-step tour from Help menu |
| TSK-009 | ST-06 | BE | 1.5 | Auth module: argon2id, TOTP, session cookie, lockout, /me |
| TSK-010 | ST-06 | FE | 0.5 | SCR-01 login UI (two steps, OtpInput) |
| TSK-011 | ST-07 | BE | 1 | RBAC guard @Can(action) with permission matrix from PRD §4.2 (+ tests per role) |
| TSK-012 | ST-08 | BE | 0.5 | AuditLog service (append-only grant) and interceptor for ✓ل actions |
| TSK-013 | ST-09 | BE | 1 | Prisma schema + migrations from contracts/schema.prisma; seed script with synthetic data |
| TSK-014 | ST-09 | BE | 1 | Queue API (views, ordering, counts) + Socket.IO queue.updated |
| TSK-082 | ST-09 | BE | 1 | Dashboard API (/me/today with todo and done, /me/escalations, seen) |
| TSK-019 | ST-12 | BE | 0.5 | Resolve API with WrapUp validation |
| TSK-049 | ST-30 | FE | 0.5 | RowMenu, confirm dialog, undo toast |
| TSK-084 | ST-53 | FE | 1.5 | S1 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-085 | ST-53 | BE | 1.5 | S1 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S1:** Login with TOTP works against seeded users; RBAC tests per role green; queue API returns seeded conversations ordered by FR-QUEUE-03; Telephony ARI spike report committed in docs/spikes/telephony.md. همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز.

## S2 · ۵ دی تا ۱۸ دی ۱۴۰۵ (2026-12-26 → 2027-01-08) · FE 9 / BE 8.5 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-015 | ST-09 | FE | 1 | QueuePanel UI (filters, rows, J/K, skeleton, empty state) |
| TSK-083 | ST-09 | FE | 1 | Dashboard page SCR-16 (search, quick tiles, todo, done today, incident, my escalations drawer) + callback chip |
| TSK-016 | ST-10 | BE | 0.5 | Take with optimistic lock (If-Match) and capacity rule |
| TSK-017 | ST-11 | BE | 0.5 | Messages API + internal note + macros expansion |
| TSK-018 | ST-11 | FE | 1.5 | ConversationPane: thread, composer (reply/note tabs, # macros, draft persistence) |
| TSK-020 | ST-12 | FE | 0.5 | WrapUp form (category, outcome, summary, UNK reason) |
| TSK-021 | ST-13 | BE | 1 | Follow-up + auto-close job (24h reminder, 48h close) + agent status API |
| TSK-022 | ST-13 | FE | 0.5 | Status menu and follow-up picker (Jalali) |
| TSK-023 | ST-14 | BE | 1 | Search API (pg_trgm + normalized phone index) |
| TSK-024 | ST-14 | FE | 0.5 | CommandPalette UI (SCR-04) |
| TSK-025 | ST-15 | BE | 0.5 | Block + transfer + kb-gap APIs |
| TSK-026 | ST-16 | BE | 1 | SheydaAccountAdapter interface + mock + circuit breaker |
| TSK-027 | ST-16 | BE | 1 | Customer file API with diagnosis rules engine (contracts/diagnosis-rules.json) |
| TSK-028 | ST-16 | FE | 1.5 | CustomerFilePanel UI (diagnosis card, sections, multi-account, unknown caller) |
| TSK-029 | ST-17 | BE | 1 | OTP send/verify (D-26 limits) via SmsAdapter mock; phone reveal with audit |
| TSK-030 | ST-17 | FE | 0.5 | Identity badge, OTP flow and reveal UI |
| TSK-031 | ST-18 | BE | 0.5 | Lookup tools API (transaction, gift code, ISP) + UI |
| TSK-055 | ST-34 | FE | 0.5 | Incident banner + pinned questions |
| TSK-086 | ST-53 | FE | 1.5 | S2 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-087 | ST-53 | BE | 1.5 | S2 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S2:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S3 · ۱۹ دی تا ۲ بهمن ۱۴۰۵ (2027-01-09 → 2027-01-22) · FE 9 / BE 8.5 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-032 | ST-19 | FE | 0.5 | Stale/unavailable sections and manual entry in WrapUp |
| TSK-034 | ST-21 | BE | 1.5 | TelephonyAdapter interface + mock + ARI spike (Q-07) |
| TSK-035 | ST-21 | FE | 1 | RingToast + CallDock UI |
| TSK-036 | ST-22 | BE | 0.5 | ACW state, setReady, ACW API |
| TSK-037 | ST-22 | FE | 0.5 | AcwForm with field-source chips |
| TSK-038 | ST-23 | BE | 0.5 | Outbound call + end reasons |
| TSK-039 | ST-24 | BE | 1 | FlamingoAdapter + mock + category-fields validation + similar search |
| TSK-040 | ST-24 | FE | 1 | Escalation dialog (SCR-14) |
| TSK-041 | ST-25 | BE | 0.5 | Flamingo webhook (HMAC, idempotent) + ticket.updated socket |
| TSK-042 | ST-26 | BE | 1 | Outbox worker (BullMQ, backoff x5) + nightly reconciliation 03:00 |
| TSK-043 | ST-27 | BE | 1 | Lead overview API + attention rules |
| TSK-044 | ST-27 | FE | 1 | Live team UI (SCR-06) as the «زنده» tab of /reports, role/version tabs, /lead redirect |
| TSK-045 | ST-28 | BE | 1 | Spike detector job + incidents API + SMS broadcast via Outbox |
| TSK-046 | ST-28 | FE | 0.5 | Incident declare/resolve dialogs |
| TSK-048 | ST-29 | FE | 2 | KB list (responsive columns) + editor drawer + preview panel |
| TSK-051 | ST-31 | FE | 1 | Import wizard UI + legacy FAQ cleanup report (content work with Aria) |
| TSK-088 | ST-53 | FE | 1.5 | S3 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-089 | ST-53 | BE | 1.5 | S3 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S3:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S4 · ۳ بهمن تا ۱۶ بهمن ۱۴۰۵ (2027-01-23 → 2027-02-05) · FE 6.5 / BE 8.5 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-047 | ST-29 | BE | 1 | KB CRUD API with versions and soft delete |
| TSK-050 | ST-31 | BE | 1 | Import (CSV/XLSX) dry-run with duplicate detection (pg_trgm >= 0.9) |
| TSK-052 | ST-32 | BE | 1 | Public HC API (home, search, article, feedback) |
| TSK-053 | ST-32 | FE | 2 | Help center home + topic + answer pages (SCR-11, SCR-12), 375px |
| TSK-054 | ST-33 | BE | 0.5 | Contact status (business hours, wait estimate) + callback form |
| TSK-056 | ST-35 | BE | 1 | Public chat sessions to queue + /public socket (no internal messages, contract test) |
| TSK-057 | ST-35 | FE | 1 | Chat widget (SCR-13) without bot |
| TSK-058 | ST-36 | FE | 1.5 | Settings pages (hours, users, SLA, macros, audit) |
| TSK-059 | ST-36 | BE | 1 | Settings APIs |
| TSK-070 | ST-46 | BE | 1 | Extend SheydaAccountAdapter: gatewayRef, paymentMethod, pending, account email/status, Rial→Toman; mock data |
| TSK-075 | ST-47 | BE | 0.5 | POST /audit/admin-link + SHEYDA_ADMIN_URL/SHEYDA_ADMIN_PATHS config (D-41) |
| TSK-076 | ST-47 | FE | 0.5 | AdminLink component (new tab, audit call, hidden when unset) in file; lookup rows in v2 |
| TSK-090 | ST-53 | FE | 1.5 | S4 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-091 | ST-53 | BE | 1.5 | S4 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S4:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S5 · ۱۷ بهمن تا ۳۰ بهمن ۱۴۰۵ (2027-02-06 → 2027-02-19) · FE 7.5 / BE 8.5 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-033 | ST-20 | FE | 1 | Lookup customers tab (merged page SCR-15, D-53): search, filters, table, open file |
| TSK-060 | ST-37 | BE | 1 | Activation API (idempotent, 20/day, audit) + dialog |
| TSK-061 | ST-38 | BE | 2 | Recording announce + retention job + transcript masking |
| TSK-062 | ST-39 | FE | 2 | Reports API + «عملکرد تیم» tab (/reports/team) charts + CSV |
| TSK-063 | ST-40 | BE | 2 | Callback queue + My requests (OTP) + two-way notes + category guide |
| TSK-071 | ST-48 | FE | 1 | File sections (account, gift codes) + transaction drawer with copy buttons |
| TSK-072 | ST-48 | BE | 0.5 | Diagnosis rule paymentPending + customer gift-codes API |
| TSK-073 | ST-49 | BE | 1 | Lookup API: transactions and gift codes with filters, cursor, 60s cache |
| TSK-074 | ST-49 | FE | 1 | Lookup page (SCR-15): tabs customers/transactions/gift codes/content/live, live filters, table, drawer, states |
| TSK-077 | ST-50 | BE | 0.5 | Search: transactions, gift codes, content groups + email |
| TSK-078 | ST-50 | FE | 0.5 | Palette groups and drawer routing |
| TSK-080 | ST-51 | FE | 0.5 | Content tab + contentTitle suggestions in escalation |
| TSK-092 | ST-54 | FE | 1.5 | S5 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-093 | ST-54 | BE | 1.5 | S5 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S5:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S6 · ۱ اسفند تا ۱۴ اسفند ۱۴۰۵ (2027-02-20 → 2027-03-05) · FE 1.5 / BE 3 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-079 | ST-51 | BE | 1 | SheydaCatalogAdapter interface + mock + live + lookup/content API |
| TSK-081 | ST-52 | BE | 0.5 | Live channels lookup + contract test: no stream key (D-39) |
| TSK-094 | ST-54 | FE | 1.5 | S6 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-095 | ST-54 | BE | 1.5 | S6 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S6:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S7 · ۱۴ فروردین تا ۲۷ فروردین ۱۴۰۶ (2027-04-03 → 2027-04-16) · FE 7 / BE 10 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-064 | ST-41 | BE | 3 | AiProvider + PII masking + bot orchestration (C2, B4, gift) |
| TSK-065 | ST-41 | FE | 1 | Bot UI with tool cards |
| TSK-066 | ST-42 | BE | 1 | Handoff card + SMS on reply |
| TSK-067 | ST-43 | FE | 2 | Suggestion pipeline + composer ghost text + outcome buttons |
| TSK-068 | ST-44 | BE | 3 | Learning jobs (collect, cluster, compare, promote, retire, expire) |
| TSK-069 | ST-45 | FE | 1 | Assistant quality page + kill switch + gate auto-downgrade |
| TSK-100 | ST-56 | BE | 1.5 | Monthly aggregate job + GET /reports/exec (closed months, Tehran boundaries, aggregates only) |
| TSK-101 | ST-56 | FE | 1.5 | «گزارش مدیریتی» tab: ReportSheet, KpiTile, TrendBars, month picker, summary edit |
| TSK-096 | ST-55 | FE | 1.5 | S7 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-097 | ST-55 | BE | 1.5 | S7 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S7:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## S8 · ۲۸ فروردین تا ۱۰ اردیبهشت ۱۴۰۶ (2027-04-17 → 2027-04-30) · FE 1.5 / BE 3.5 روز

| تسک | داستان | نقش | روز | شرح |
|---|---|---|---|---|
| TSK-102 | ST-56 | BE | 1 | Summary draft via AiProvider from aggregates only + PUT summary with versions (audit) |
| TSK-103 | ST-56 | BE | 1 | Server-side A4 PDF (headless Chromium, self-hosted font) + AuditLog report.export |
| TSK-098 | ST-55 | FE | 1.5 | S8 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint |
| TSK-099 | ST-55 | BE | 1.5 | S8 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint |

**خروج S8:** همهٔ سناریوهای `TS-*` داستان‌های این اسپرینت سبز؛ هیچ سناریوی قرمزی به اسپرینت بعد نمی‌رود.

## تعطیلات

نوروز ۲۹ اسفند ۱۴۰۵ تا ۱۳ فروردین ۱۴۰۶ (2027-03-20 → 2027-04-02): بدون اسپرینت. ۱۵ تا ۲۸ اسفند هم اسپرینت ساخت ندارد و برای پایلوت کامل ن۲ و رفع ایرادهای سناریو است.
