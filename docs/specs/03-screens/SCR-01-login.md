# SCR-01 — ورود (Sign in)

| مسیر | نقش‌ها | نسخه | جریان | نیازها | وضعیت |
|---|---|---|---|---|---|
| `/login` | همه، پیش از ورود | ن۱ | FL-07 | FR-AUTH-01..04 | [NEW] |

## هدف
ورود امن کارکنان در ۲ قدم: رمز و TOTP. شرط زمان: ≤ ۱۵ ثانیه برای کاربر آشنا.

## چیدمان (Layout)

| ناحیه | محتوا |
|---|---|
| مرکز صفحه، کارت ۴۰۰ پیکسل | لوگوی شیدا، عنوان `auth.title`، فرم |
| زیر کارت | متن `auth.help` (تماس با مدیر سیستم) |

بدون ناوبری اصلی. پس‌زمینه `color.bg.canvas`.

## اجزا
- `TextField` (ایمیل، `type=email`، `autocomplete=username`)
- `PasswordField` (`autocomplete=current-password`، دکمهٔ نمایش)
- `OtpInput` (۶ خانه، `inputmode=numeric`، `autocomplete=one-time-code`)
- `Button` primary (یکی)
- `InlineAlert` danger

## داده

| عمل | API |
|---|---|
| قدم ۱ | `POST /api/v1/auth/login` → `{ challengeId }` |
| قدم ۲ | `POST /api/v1/auth/totp` → `Set-Cookie: sid` و `{ user, defaultRoute }` |

## حالت‌ها

| حالت | رفتار | کلید |
|---|---|---|
| در حال ارسال | دکمه `loading`، فیلدها `readonly` | `common.loading` |
| رمز یا ایمیل غلط | پیام بالای فرم؛ مشخص نمی‌کند کدام غلط است | `auth.invalid` |
| قفل | پیام با شمارندهٔ دقیقه | `auth.locked` |
| TOTP غلط | پاک شدن خانه‌ها و focus روی اولی | `auth.totpInvalid` |
| session منقضی | پیام اطلاع بالای فرم؛ بعد از ورود بازگشت به `?next=` | `auth.expired` |

## تعامل
- `Enter` فرم را ارسال می‌کند.
- چسباندن کد ۶ رقمی همهٔ خانه‌ها را پر و فرم را ارسال می‌کند.
- ارقام فارسی پذیرفته و نرمال می‌شوند.

## دسترس‌پذیری
- برچسب دیدنی برای هر فیلد
- `aria-live="assertive"` برای خطا
- ترتیب focus: ایمیل، رمز، دکمه

## معیار پذیرش
- **Given** ایمیل و رمز درست **When** «ادامه» **Then** قدم TOTP بدون reload صفحه نمایش داده می‌شود.
- **Given** `?next=/work/CNV-20481` **When** ورود کامل شد **Then** به همان گفتگو می‌رود.
- **Given** کد `۱۲۳۴۵۶` با ارقام فارسی **Then** مثل `123456` پذیرفته می‌شود.
