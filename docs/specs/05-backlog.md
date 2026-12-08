# بک‌لاگ (Backlog)

تولیدشده از `scripts`ی که در جلسه اجرا شد؛ همان داده در `docs/backlog.csv` (قالب import در Jira، D-31). **هیچ آیتمی در فلامینگو یا Felomingo بدون تأیید PM ساخته نمی‌شود.**

تخمین به روز-نفر است و فرض می‌کند کد با ایجنت AI نوشته می‌شود؛ تخمین‌های قبلی ۴۰٪ کم شدند (D-54). ظرفیت هر اسپرینت ۲ هفته‌ای: ۱ FE × ۹ روز + ۱ BE × ۹ روز = ۱۸ روز-نفر (D-20، [ASSUMPTION]). از این ۱۸ روز، ۳ روز (۱٫۵ FE + ۱٫۵ BE) همیشه برای نوشتن و خودکار کردن سناریوهای تست همان اسپرینت رزرو است (EP-15).

## ۱. اپیک‌ها (Epics)

| ID | اپیک | English | نسخه | دامنه | روز-نفر |
|---|---|---|---|---|---|
| EP-01 | پایه و پوستهٔ رابط | Foundation & app shell | v1 | monorepo، دیزاین سیستم، ناوبری، i18n، CI | 7 |
| EP-02 | ورود و دسترسی | Auth & access control | v1 | ورود دومرحله‌ای، نقش‌ها، لاگ حسابرسی | 3.5 |
| EP-03 | صف و گفتگو | Queue & conversation | v1 | صف یکپارچه، قفل، جمع‌بندی، پیگیری، جست‌وجو | 12 |
| EP-04 | پرونده و هویت | Customer file & identity | v1 | پروندهٔ فقط خواندنی، کارت تشخیص، OTP، حالت قطعی | 7 |
| EP-05 | تماس | Calls | v1 | adapter تلفن، اعلان زنگ، داک، ACW | 4 |
| EP-06 | فلامینگو و ارجاع | Flamingo & escalation | v1 | ارجاع، مشکل مشترک، Outbox، وبهوک | 3.5 |
| EP-07 | تیم زنده و حادثه | Live team & incidents | v1 | الان رسیدگی کنید، جهش، حادثه | 3.5 |
| EP-08 | پایگاه دانش | Knowledge base | v1 | CRUD، نسخه، حذف نرم، وارد کردن، پاک‌سازی FAQ | 5.5 |
| EP-09 | مرکز راهنما و چت مشتری | Help center & public chat | v1 | خانه، جست‌وجو، جواب، تماس، چت به صف | 6 |
| EP-10 | تنظیمات | Settings & admin | v1 | ساعت کاری، کاربران، SLA، پاسخ آماده | 2.5 |
| EP-11 | اقدام، ضبط و گزارش | Actions, recording & reports | v2 | فعال‌سازی دستی، ضبط، گزارش‌ها، تماس برگشتی | 7 |
| EP-12 | ربات ابزاردار | Tool-using bot | v3 | ربات C2، B4، کد هدیه، تحویل | 5 |
| EP-13 | دستیار و یادگیری | Agent assist & learning | v3 | پیشنهاد، یادگیری خودکار، کیفیت دستیار | 6 |
| EP-14 | استعلام و پیوند پنل مدیریت | Admin panel lookups & links | v1 + v2 | دادهٔ تکمیلی تراکنش، لینک پنل با لاگ، صفحهٔ استعلام، کد هدیه، کاتالوگ، کانال زنده (D-37..D-42) | 8.5 |
| EP-15 | سناریوهای تست و دروازهٔ کیفیت | Test scenarios & quality gates | v1 + v2 + v3 | `10-test-scenarios.md`، مجموعهٔ سناریوی هر اسپرینت، دروازهٔ خروج نسخه | 24 |
| EP-16 | گزارش مدیریتی | Management report | v3 | برگهٔ ماهانه با عدد تجمیعی، خلاصهٔ دستیار، PDF با لاگ (D-55) | 5 |

## ۲. ظرفیت در برابر برنامه (Capacity check)

| اسپرینت | FE | BE | جمع (با ۳ روز تست) | ظرفیت | وضعیت |
|---|---|---|---|---|---|
| S1 | 8.5 | 9 | 17.5 | ۱۸ | در ظرفیت |
| S2 | 9 | 8.5 | 17.5 | ۱۸ | در ظرفیت |
| S3 | 9 | 8.5 | 17.5 | ۱۸ | در ظرفیت |
| S4 | 6.5 | 8.5 | 15 | ۱۸ | در ظرفیت؛ پایان ن۱ |
| S5 | 7.5 | 8.5 | 16 | ۱۸ | در ظرفیت؛ ن۲ + شروع پایلوت |
| S6 | 1.5 | 3 | 4.5 | ۱۸ | در ظرفیت؛ پایلوت و تثبیت؛ ظرفیت خالی برای رفع ایرادهای سناریو |
| S7 | 7 | 10 | 17 | ۱۸ | در ظرفیت؛ ن۳ |
| S8 | 1.5 | 3.5 | 5 | ۱۸ | در ظرفیت؛ تثبیت ن۳؛ ظرفیت خالی برای رفع ایرادهای سناریو |

**قاعدهٔ برش (MoSCoW):** اگر اسپرینتی بیش از ظرفیت شد، اول تسک‌های داستان‌های P1 همان اسپرینت به اسپرینت بعد می‌روند؛ P0 جابه‌جا نمی‌شود مگر با تصمیم ثبت‌شده در `DECISIONS.md`.

## ۳. داستان‌ها و تسک‌ها (Stories & Tasks)

### EP-01 — پایه و پوستهٔ رابط (Foundation & app shell) · v1

**ST-01** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم همهٔ صفحه‌ها یک ناوبری و سرصفحه داشته باشند تا دنبال جای چیزها نگردم

- نیازها: FR-UI-01, FR-UI-02, FR-UI-03, FR-UI-04
- صفحه‌ها: SCR-02, SCR-05, SCR-06, SCR-08 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-001 | Scaffold pnpm+Turborepo monorepo (apps/web, apps/api, packages/ui, packages/contracts), CI (lint, typecheck, test, gitleaks) | BE | 1 | S1 |
| TSK-002 | packages/ui: tokens.css from tokens.json, Button/IconButton/TextField/Badge/Tabs/FilterChips | FE | 2 | S1 |
| TSK-003 | AppRail + PageHeader + Breadcrumb from a single nav config with role filtering | FE | 1 | S1 |

**ST-02** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم ستون‌های کناری را جمع و پهن کنم تا روی مانیتور کوچک کار کنم

- نیازها: FR-UI-05
- صفحه‌ها: SCR-02, SCR-08 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-004 | ResizablePanel (drag, keyboard, Alt+[ / Alt+], persisted in uiPrefs) | FE | 1 | S1 |

**ST-03** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم تم تیره و روشن داشته باشم

- نیازها: FR-UI-06
- صفحه‌ها: SCR-02 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-005 | Theme toggle stored in uiPrefs; data-theme on html | FE | 0.5 | S1 |

**ST-04** · P0 · P-02 — به‌عنوان تیم، می‌خواهیم همهٔ متن‌ها از یک فایل بیایند و واژه‌ها یکسان باشند

- نیازها: FR-UI-09, FR-UI-10, NFR-I18N-01
- صفحه‌ها: — · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-006 | i18n: next-intl with locales/fa.json; lint rules no-persian-literal and glossary check | FE | 0.5 | S1 |
| TSK-007 | Utils: normalizeDigits, normalizePhone, formatJalali, formatNumber (+ unit tests) | FE | 0.5 | S1 |

**ST-05** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم میانبرها و تور راهنما را ببینم

- نیازها: FR-UI-07, FR-UI-08
- صفحه‌ها: SCR-02 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-008 | Shortcuts dialog (?) and 5-step tour from Help menu | FE | 0.5 | S1 |

### EP-02 — ورود و دسترسی (Auth & access control) · v1

**ST-06** · P0 · P-02 — به‌عنوان کارمند، می‌خواهم با رمز و کد دومرحله‌ای وارد شوم

- نیازها: FR-AUTH-01, FR-AUTH-02, FR-AUTH-03, FR-AUTH-04
- صفحه‌ها: SCR-01 · جریان‌ها: FL-07
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-009 | Auth module: argon2id, TOTP, session cookie, lockout, /me | BE | 1.5 | S1 |
| TSK-010 | SCR-01 login UI (two steps, OtpInput) | FE | 0.5 | S1 |

**ST-07** · P0 · P-05 — به‌عنوان مدیر، می‌خواهم دسترسی هر نقش در سرور اجرا شود

- نیازها: FR-ADMIN-02
- صفحه‌ها: SCR-10 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-011 | RBAC guard @Can(action) with permission matrix from PRD §4.2 (+ tests per role) | BE | 1 | S1 |

**ST-08** · P0 · P-03 — به‌عنوان مسئول تیم، می‌خواهم هر اقدام حساس در لاگ غیرقابل ویرایش ثبت شود

- نیازها: FR-ADMIN-03
- صفحه‌ها: SCR-10 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-012 | AuditLog service (append-only grant) and interceptor for ✓ل actions | BE | 0.5 | S1 |

### EP-03 — صف و گفتگو (Queue & conversation) · v1

**ST-09** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم همهٔ کانال‌ها در یک صف با ترتیب درست باشند

- نیازها: FR-QUEUE-01, FR-QUEUE-02, FR-QUEUE-03, FR-QUEUE-16, FR-DASH-01..06
- صفحه‌ها: SCR-02, SCR-16 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-013 | Prisma schema + migrations from contracts/schema.prisma; seed script with synthetic data | BE | 1 | S1 |
| TSK-014 | Queue API (views, ordering, counts) + Socket.IO queue.updated | BE | 1 | S1 |
| TSK-015 | QueuePanel UI (filters, rows, J/K, skeleton, empty state) | FE | 1 | S2 |
| TSK-082 | Dashboard API (/me/today with todo and done, /me/escalations, seen) | BE | 1 | S1 |
| TSK-083 | Dashboard page SCR-16 (search, quick tiles, todo, done today, incident, my escalations drawer) + callback chip | FE | 1 | S2 |

**ST-10** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم دو نفر یک گفتگو را هم‌زمان برندارند و سقف هم‌زمانی رعایت شود

- نیازها: FR-QUEUE-04, FR-QUEUE-05
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-016 | Take with optimistic lock (If-Match) and capacity rule | BE | 0.5 | S2 |

**ST-11** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم پاسخ، یادداشت خصوصی و پاسخ آماده بفرستم

- نیازها: FR-CONV-01, FR-CONV-02, FR-CONV-08
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-017 | Messages API + internal note + macros expansion | BE | 0.5 | S2 |
| TSK-018 | ConversationPane: thread, composer (reply/note tabs, # macros, draft persistence) | FE | 1.5 | S2 |

**ST-12** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم گفتگو را فقط با جمع‌بندی سه‌فیلدی ببندم

- نیازها: FR-CONV-03, FR-CONV-04
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-019 | Resolve API with WrapUp validation | BE | 0.5 | S1 |
| TSK-020 | WrapUp form (category, outcome, summary, UNK reason) | FE | 0.5 | S2 |

**ST-13** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم پیگیری با سررسید بگذارم و وضعیتم را تعیین کنم

- نیازها: FR-CONV-05, FR-CONV-06, FR-QUEUE-12
- صفحه‌ها: SCR-02 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-021 | Follow-up + auto-close job (24h reminder, 48h close) + agent status API | BE | 1 | S2 |
| TSK-022 | Status menu and follow-up picker (Jalali) | FE | 0.5 | S2 |

**ST-14** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم مشتری را با هر شکلی از شماره، کد یا FLM پیدا کنم

- نیازها: FR-CONV-07
- صفحه‌ها: SCR-04 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-023 | Search API (pg_trgm + normalized phone index) | BE | 1 | S2 |
| TSK-024 | CommandPalette UI (SCR-04) | FE | 0.5 | S2 |

**ST-15** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم مزاحم را مسدود کنم و گفتگو را جابه‌جا کنم

- نیازها: FR-QUEUE-08, FR-QUEUE-10, FR-CONV-09
- صفحه‌ها: SCR-02 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-025 | Block + transfer + kb-gap APIs | BE | 0.5 | S2 |

### EP-04 — پرونده و هویت (Customer file & identity) · v1

**ST-16** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم پیش از جواب وضعیت اشتراک و آخرین پرداخت را ببینم

- نیازها: FR-CASE-01, FR-CASE-02, FR-QUEUE-06, FR-QUEUE-07
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-026 | SheydaAccountAdapter interface + mock + circuit breaker | BE | 1 | S2 |
| TSK-027 | Customer file API with diagnosis rules engine (contracts/diagnosis-rules.json) | BE | 1 | S2 |
| TSK-028 | CustomerFilePanel UI (diagnosis card, sections, multi-account, unknown caller) | FE | 1.5 | S2 |

**ST-17** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم هویت را با OTP تأیید کنم و شماره فقط با ثبت در لاگ دیده شود

- نیازها: FR-CASE-03, FR-CASE-04, FR-CASE-05
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-029 | OTP send/verify (D-26 limits) via SmsAdapter mock; phone reveal with audit | BE | 1 | S2 |
| TSK-030 | Identity badge, OTP flow and reveal UI | FE | 0.5 | S2 |

**ST-18** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم کد پیگیری، کد هدیه و ISP را استعلام کنم

- نیازها: FR-CASE-06
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-031 | Lookup tools API (transaction, gift code, ISP) + UI | BE | 0.5 | S2 |

**ST-19** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم اگر سرویس شیدا قطع بود باز هم گفتگو را ثبت کنم

- نیازها: FR-CASE-09
- صفحه‌ها: SCR-02 · جریان‌ها: FL-12
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-032 | Stale/unavailable sections and manual entry in WrapUp | FE | 0.5 | S3 |

**ST-20** · ن۲ (D-53) · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم صفحهٔ مشتری‌ها با جست‌وجو و فیلتر داشته باشم

- نیازها: FR-CASE-11
- صفحه‌ها: SCR-05 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-033 | Lookup customers tab (merged page SCR-15, D-53): search, filters, table, open file | FE | 1 | S5 |

### EP-05 — تماس (Calls) · v1

**ST-21** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم زنگ را به شکل اعلان با پرونده ببینم و داک در همهٔ صفحه‌ها بماند

- نیازها: FR-CALL-01, FR-CALL-02
- صفحه‌ها: SCR-03 · جریان‌ها: FL-02
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-034 | TelephonyAdapter interface + mock + ARI spike (Q-07) | BE | 1.5 | S3 |
| TSK-035 | RingToast + CallDock UI | FE | 1 | S3 |

**ST-22** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم بعد از قطع، فرم کار بعد از تماس را با یک دکمه ثبت کنم

- نیازها: FR-CALL-03, FR-CALL-04, FR-CALL-05, FR-CALL-06
- صفحه‌ها: SCR-03 · جریان‌ها: FL-02
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-036 | ACW state, setReady, ACW API | BE | 0.5 | S3 |
| TSK-037 | AcwForm with field-source chips | FE | 0.5 | S3 |

**ST-23** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم تماس خروجی بگیرم و دلیل تماس بی‌پاسخ ثبت شود

- نیازها: FR-CALL-07, FR-CALL-08
- صفحه‌ها: SCR-03 · جریان‌ها: FL-02
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-038 | Outbound call + end reasons | BE | 0.5 | S3 |

### EP-06 — فلامینگو و ارجاع (Flamingo & escalation) · v1

**ST-24** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم با یک کلیک و فیلدهای پیش‌پر به فلامینگو ارجاع دهم

- نیازها: FR-FLM-01, FR-FLM-02, FR-FLM-03, FR-FLM-07
- صفحه‌ها: SCR-14 · جریان‌ها: FL-03
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-039 | FlamingoAdapter + mock + category-fields validation + similar search | BE | 1 | S3 |
| TSK-040 | Escalation dialog (SCR-14) | FE | 1 | S3 |

**ST-25** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم وضعیت تیکت در ≤ ۶۰ ثانیه در پرونده دیده شود

- نیازها: FR-FLM-04, FR-FLM-05
- صفحه‌ها: SCR-02 · جریان‌ها: FL-03
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-041 | Flamingo webhook (HMAC, idempotent) + ticket.updated socket | BE | 0.5 | S3 |

**ST-26** · P0 · P-06 — به‌عنوان تیم فنی، می‌خواهیم ارجاع حتی در قطعی فلامینگو گم نشود

- نیازها: FR-FLM-06
- صفحه‌ها: SCR-14 · جریان‌ها: FL-03
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-042 | Outbox worker (BullMQ, backoff x5) + nightly reconciliation 03:00 | BE | 1 | S3 |

### EP-07 — تیم زنده و حادثه (Live team & incidents) · v1

**ST-27** · P0 · P-03 — به‌عنوان مسئول تیم، می‌خواهم اول کارهای فوری را ببینم

- نیازها: FR-LEAD-01, FR-LEAD-02, FR-LEAD-05, FR-LEAD-06, FR-REP-06
- صفحه‌ها: SCR-06 · جریان‌ها: FL-04
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-043 | Lead overview API + attention rules | BE | 1 | S3 |
| TSK-044 | Live team UI (SCR-06) as the «زنده» tab of /reports, role/version tabs, /lead redirect | FE | 1 | S3 |

**ST-28** · P0 · P-03 — به‌عنوان مسئول تیم، می‌خواهم جهش را همان ساعت ببینم و حادثه اعلام کنم

- نیازها: FR-LEAD-03, FR-LEAD-04, FR-QUEUE-09
- صفحه‌ها: SCR-06 · جریان‌ها: FL-04
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-045 | Spike detector job + incidents API + SMS broadcast via Outbox | BE | 1 | S3 |
| TSK-046 | Incident declare/resolve dialogs | FE | 0.5 | S3 |

### EP-08 — پایگاه دانش (Knowledge base) · v1

**ST-29** · P0 · P-04 — به‌عنوان مالک دانش، می‌خواهم پرسش و پاسخ بسازم، ویرایش کنم و نسخه‌ها را ببینم

- نیازها: FR-KB-01, FR-KB-02, FR-KB-03, FR-KB-06
- صفحه‌ها: SCR-08 · جریان‌ها: FL-08
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-047 | KB CRUD API with versions and soft delete | BE | 1 | S4 |
| TSK-048 | KB list (responsive columns) + editor drawer + preview panel | FE | 2 | S3 |

**ST-30** · P1 · P-04 — به‌عنوان مالک دانش، می‌خواهم حذف با تأیید و بازگرداندن باشد

- نیازها: FR-KB-04
- صفحه‌ها: SCR-08 · جریان‌ها: FL-08
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-049 | RowMenu, confirm dialog, undo toast | FE | 0.5 | S1 |

**ST-31** · P0 · P-04 — به‌عنوان مالک دانش، می‌خواهم FAQ قدیمی را پاک‌سازی و وارد کنم

- نیازها: FR-KB-05, FR-KB-09
- صفحه‌ها: SCR-08 · جریان‌ها: FL-08
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-050 | Import (CSV/XLSX) dry-run with duplicate detection (pg_trgm >= 0.9) | BE | 1 | S4 |
| TSK-051 | Import wizard UI + legacy FAQ cleanup report (content work with Aria) | FE | 1 | S3 |

### EP-09 — مرکز راهنما و چت مشتری (Help center & public chat) · v1

**ST-32** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم با جست‌وجو و موضوع‌ها به جواب برسم

- نیازها: FR-HC-01, FR-HC-02, FR-HC-03, FR-HC-12, FR-HC-13, FR-HC-14
- صفحه‌ها: SCR-11, SCR-12 · جریان‌ها: FL-05
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-052 | Public HC API (home, search, article, feedback) | BE | 1 | S4 |
| TSK-053 | Help center home + topic + answer pages (SCR-11, SCR-12), 375px | FE | 2 | S4 |

**ST-33** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم اگر جواب نگرفتم، چت یا تلفن را با زمان انتظار ببینم

- نیازها: FR-HC-05, FR-HC-06, FR-HC-07
- صفحه‌ها: SCR-12 · جریان‌ها: FL-05, FL-06
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-054 | Contact status (business hours, wait estimate) + callback form | BE | 0.5 | S4 |

**ST-34** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم در زمان حادثه بنر ببینم

- نیازها: FR-HC-08, FR-HC-09
- صفحه‌ها: SCR-11 · جریان‌ها: FL-04
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-055 | Incident banner + pinned questions | FE | 0.5 | S2 |

**ST-35** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم از مرکز راهنما با پشتیبان چت کنم

- نیازها: FR-BOT-01, FR-BOT-10
- صفحه‌ها: SCR-13 · جریان‌ها: FL-05
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-056 | Public chat sessions to queue + /public socket (no internal messages, contract test) | BE | 1 | S4 |
| TSK-057 | Chat widget (SCR-13) without bot | FE | 1 | S4 |

### EP-10 — تنظیمات (Settings & admin) · v1

**ST-36** · P0 · P-05 — به‌عنوان مدیر، می‌خواهم ساعت کاری، SLA و پاسخ‌های آماده را تنظیم کنم

- نیازها: FR-ADMIN-01, FR-ADMIN-04, FR-ADMIN-05
- صفحه‌ها: SCR-10 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-058 | Settings pages (hours, users, SLA, macros, audit) | FE | 1.5 | S4 |
| TSK-059 | Settings APIs | BE | 1 | S4 |

### EP-11 — اقدام، ضبط و گزارش (Actions, recording & reports) · v2

**ST-37** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم اشتراک پول‌داده را با OTP و دلیل فعال کنم

- نیازها: FR-CASE-07, FR-CASE-08
- صفحه‌ها: SCR-02 · جریان‌ها: FL-09
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-060 | Activation API (idempotent, 20/day, audit) + dialog | BE | 1 | S5 |

**ST-38** · P0 · P-05 — به‌عنوان مدیر، می‌خواهم ضبط با اعلام و پوشاندن دادهٔ حساس باشد

- نیازها: FR-CALL-09, FR-CALL-10
- صفحه‌ها: SCR-03 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-061 | Recording announce + retention job + transcript masking | BE | 2 | S5 |

**ST-39** · P1 · P-03 — به‌عنوان مسئول تیم، می‌خواهم گزارش‌های دوره‌ای داشته باشم

- نیازها: FR-REP-01
- صفحه‌ها: SCR-07 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-062 | Reports API + «عملکرد تیم» tab (/reports/team) charts + CSV | FE | 2 | S5 |

**ST-40** · P1 · P-01 — به‌عنوان مشتری، می‌خواهم تماس برگشتی بگیرم و درخواست‌هایم را ببینم

- نیازها: FR-QUEUE-11, FR-HC-10, FR-HC-11, FR-AUTH-05, FR-FLM-08, FR-CASE-10
- صفحه‌ها: SCR-12 · جریان‌ها: FL-06
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-063 | Callback queue + My requests (OTP) + two-way notes + category guide | BE | 2 | S5 |

### EP-12 — ربات ابزاردار (Tool-using bot) · v3

**ST-41** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم ربات C2 و B4 را با ابزار بررسی کند

- نیازها: FR-BOT-02, FR-BOT-03, FR-BOT-04, FR-BOT-05, FR-BOT-06, FR-BOT-09
- صفحه‌ها: SCR-13 · جریان‌ها: FL-10
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-064 | AiProvider + PII masking + bot orchestration (C2, B4, gift) | BE | 3 | S7 |
| TSK-065 | Bot UI with tool cards | FE | 1 | S7 |

**ST-42** · P0 · P-01 — به‌عنوان مشتری، می‌خواهم بدون تکرار به آدم وصل شوم

- نیازها: FR-BOT-07, FR-BOT-08, FR-AI-05
- صفحه‌ها: SCR-13, SCR-02 · جریان‌ها: FL-10
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-066 | Handoff card + SMS on reply | BE | 1 | S7 |

### EP-13 — دستیار و یادگیری (Agent assist & learning) · v3

**ST-43** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم پیشنهاد جواب را داخل جعبهٔ پاسخ ببینم

- نیازها: FR-AI-01, FR-AI-02, FR-AI-03, FR-AI-04, FR-AI-06, FR-AI-07
- صفحه‌ها: SCR-02 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-067 | Suggestion pipeline + composer ghost text + outcome buttons | FE | 2 | S7 |

**ST-44** · P0 · P-04 — به‌عنوان مالک دانش، می‌خواهم یادگیری خودکار با دروازه و برگشت خودکار باشد

- نیازها: FR-LEARN-01, FR-LEARN-02, FR-LEARN-04, FR-KB-07, FR-KB-08
- صفحه‌ها: SCR-08 · جریان‌ها: FL-11
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-068 | Learning jobs (collect, cluster, compare, promote, retire, expire) | BE | 3 | S7 |

**ST-45** · P0 · P-04 — به‌عنوان مالک دانش، می‌خواهم سطح اتوماسیون هر دسته و کلید خاموش داشته باشم

- نیازها: FR-LEARN-03, FR-AI-08, FR-REP-02, FR-HC-04, FR-CALL-11
- صفحه‌ها: SCR-09 · جریان‌ها: FL-11
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-069 | Assistant quality page + kill switch + gate auto-downgrade | FE | 1 | S7 |

### EP-14 — استعلام و پیوند پنل مدیریت (Admin panel lookups & links) · v1 + v2

منبع: `09-admin-panel-merge.md`. ن۱ فقط ST-46 و ST-47 (D-42).

**ST-46** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم کد پیگیری درگاه، روش پرداخت و پرداخت‌های در حال انجام را در پرونده ببینم

- نیازها: FR-CASE-01, FR-CASE-06
- صفحه‌ها: SCR-02 · جریان‌ها: FL-01, FL-13
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-070 | Extend SheydaAccountAdapter: gatewayRef, paymentMethod, pending, account email/status, Rial→Toman; mock data | BE | 1 | S4 |

**ST-47** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم از هر رکورد به همان صفحه در پنل مدیریت بروم تا دادهٔ کامل را ببینم

- نیازها: FR-CASE-14
- صفحه‌ها: SCR-02, SCR-05, SCR-15 · جریان‌ها: FL-13
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-075 | POST /audit/admin-link + SHEYDA_ADMIN_URL/SHEYDA_ADMIN_PATHS config (D-41) | BE | 0.5 | S4 |
| TSK-076 | AdminLink component (new tab, audit call, hidden when unset) in file; lookup rows in v2 | FE | 0.5 | S4 |

**ST-48** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم جزئیات تراکنش و کدهای هدیهٔ مشتری را در پرونده ببینم

- نیازها: FR-CASE-12, FR-CASE-13, FR-CASE-02
- صفحه‌ها: SCR-02, SCR-15 · جریان‌ها: FL-13
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-071 | File sections (account, gift codes) + transaction drawer with copy buttons | FE | 1 | S5 |
| TSK-072 | Diagnosis rule paymentPending + customer gift-codes API | BE | 0.5 | S5 |

**ST-49** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم تراکنش یا کد هدیه را بدون مشتری مشخص استعلام کنم

- نیازها: FR-LOOK-01, FR-LOOK-02, FR-LOOK-03, FR-LOOK-06
- صفحه‌ها: SCR-15 · جریان‌ها: FL-13
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-073 | Lookup API: transactions and gift codes with filters, cursor, 60s cache | BE | 1 | S5 |
| TSK-074 | Lookup page (SCR-15): tabs customers/transactions/gift codes/content/live, live filters, table, drawer, states | FE | 1 | S5 |

**ST-50** · P0 · P-02 — به‌عنوان اپراتور، می‌خواهم با کد درگاه، ایمیل، کد هدیه و عنوان محتوا جست‌وجو کنم

- نیازها: FR-CONV-07
- صفحه‌ها: SCR-04 · جریان‌ها: FL-13, FL-14
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-077 | Search: transactions, gift codes, content groups + email | BE | 0.5 | S5 |
| TSK-078 | Palette groups and drawer routing | FE | 0.5 | S5 |

**ST-51** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم وضعیت یک فیلم یا سریال را ببینم و ارجاع B1 با عنوان درست بدهم

- نیازها: FR-LOOK-04, FR-FLM-02
- صفحه‌ها: SCR-15, SCR-14 · جریان‌ها: FL-14
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-079 | SheydaCatalogAdapter interface + mock + live + lookup/content API | BE | 1 | S6 |
| TSK-080 | Content tab + contentTitle suggestions in escalation | FE | 0.5 | S5 |

**ST-52** · P1 · P-02 — به‌عنوان اپراتور، می‌خواهم وضعیت کانال‌های زنده را ببینم

- نیازها: FR-LOOK-05
- صفحه‌ها: SCR-15 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + تست E2E جریان‌های بالا سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-081 | Live channels lookup + contract test: no stream key (D-39) | BE | 0.5 | S6 |

### EP-15 — سناریوهای تست و دروازهٔ کیفیت (Test scenarios & quality gates) · v1 + v2 + v3

منبع: `docs/specs/10-test-scenarios.md`. هر اسپرینت دو تسک دارد: سناریوهای رابط (Playwright و axe) و سناریوهای API و قرارداد. سناریو پیش از کد نوشته می‌شود و تسک وقتی بسته است که همهٔ سناریوهای مرتبط با داستان‌های همان اسپرینت سبز باشند.

**ST-53** · P0 · P-02..P-05 — به‌عنوان تیم، می‌خواهم هر سناریوی v1 پیش از بستن اسپرینت خودکار و سبز باشد تا ایراد به پایلوت نرسد

- نسخه: v1
- معیار پذیرش: همهٔ سناریوهای `TS-*` نگاشت‌شده به داستان‌های اسپرینت در CI سبز؛ هر سناریو حالت منفی و مرزی هم دارد.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-084 | S1 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S1 |
| TSK-085 | S1 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S1 |
| TSK-086 | S2 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S2 |
| TSK-087 | S2 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S2 |
| TSK-088 | S3 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S3 |
| TSK-089 | S3 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S3 |
| TSK-090 | S4 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S4 |
| TSK-091 | S4 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S4 |

**ST-54** · P0 · P-02..P-05 — به‌عنوان تیم، می‌خواهم هر سناریوی v2 پیش از بستن اسپرینت خودکار و سبز باشد تا ایراد به پایلوت نرسد

- نسخه: v2
- معیار پذیرش: همهٔ سناریوهای `TS-*` نگاشت‌شده به داستان‌های اسپرینت در CI سبز؛ هر سناریو حالت منفی و مرزی هم دارد.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-092 | S5 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S5 |
| TSK-093 | S5 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S5 |
| TSK-094 | S6 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S6 |
| TSK-095 | S6 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S6 |

**ST-55** · P0 · P-02..P-05 — به‌عنوان تیم، می‌خواهم هر سناریوی v3 پیش از بستن اسپرینت خودکار و سبز باشد تا ایراد به پایلوت نرسد

- نسخه: v3
- معیار پذیرش: همهٔ سناریوهای `TS-*` نگاشت‌شده به داستان‌های اسپرینت در CI سبز؛ هر سناریو حالت منفی و مرزی هم دارد.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-096 | S7 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S7 |
| TSK-097 | S7 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S7 |
| TSK-098 | S8 scenario suite: Playwright + axe scenarios (UI flows, states, RTL, mobile) for stories closed in this sprint | FE | 1.5 | S8 |
| TSK-099 | S8 scenario suite: API, contract and integration scenarios (RBAC negative, audit row, PII mask, idempotency, outage) for stories closed in this sprint | BE | 1.5 | S8 |

### EP-16 — گزارش مدیریتی (Management report) · v3

**ST-56** · P1 · P-03، P-07 — به‌عنوان مسئول تیم، می‌خواهم گزارش ماهانهٔ مدیریتی را با یک کلیک PDF بگیرم تا برای مدیرعامل و هیئت‌مدیره بفرستم

- نیازها: FR-REP-03, FR-REP-04, FR-REP-05
- صفحه‌ها: SCR-07 · جریان‌ها: —
- معیار پذیرش: همهٔ Given/When/Then نیازهای بالا در `01-prd.md` §۷ و صفحه‌ها در `03-screens/` + سناریوهای TS-REP-04..09 سبز + axe بدون خطای serious.

| تسک | شرح | نقش | روز | اسپرینت |
|---|---|---|---|---|
| TSK-100 | Monthly aggregate job + GET /reports/exec (closed months, Tehran boundaries, aggregates only) | BE | 1.5 | S7 |
| TSK-101 | «گزارش مدیریتی» tab: ReportSheet, KpiTile, TrendBars, month picker, summary edit | FE | 1.5 | S7 |
| TSK-102 | Summary draft via AiProvider from aggregates only + PUT summary with versions (audit) | BE | 1 | S8 |
| TSK-103 | Server-side A4 PDF (headless Chromium, self-hosted font) + AuditLog report.export | BE | 1 | S8 |

## ۴. تعریف «انجام شد» (Definition of Done)

- کد با `pnpm lint && pnpm typecheck && pnpm test` سبز؛ پوشش تست واحد ماژول ≥ ۸۰٪.
- معیارهای پذیرش FRهای داستان با تست خودکار (Vitest یا Playwright) پوشش داده شده‌اند.
- همهٔ سناریوهای `TS-*` مرتبط با داستان در `10-test-scenarios.md` خودکار شده‌اند و سبزند، از جمله حالت منفی (نقش بی‌دسترسی)، مرزی و قطعی سرویس.
- سناریو قبل از کد نوشته شده و در PR شناسهٔ `TS-*` آن آمده است.
- هیچ رشتهٔ فارسی در کد نیست؛ کلیدها در `locales/fa.json`.
- axe-core: ۰ خطای serious و critical در هر دو تم.
- دسترسی در سرور تست شده (یک تست منفی برای هر نقش بی‌دسترسی).
- `docs/specs/06-traceability.md` به‌روز است.
