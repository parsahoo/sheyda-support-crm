# فهرست وضعیت فعلی (As-Is Inventory)

نسخه: 0.1 · تاریخ: ۱۶ آذر ۱۴۰۵ · وضعیت: پیش‌نویس فاز ۰ · مالک: PM (سعید)

## ۰. دامنهٔ بررسی (Scope of review)

| منبع | مسیر | خوانده شد؟ | توضیح |
|---|---|---|---|
| PRD فعلی | `benchmark/17-PRD-v1.md` | بله، کامل | مرجع اصلی ممیزی |
| ثبت تصمیم‌ها | `benchmark/00-decision-log.md` | بله | D1 تا D17 |
| خلاصهٔ تحویل | `HANDOFF.md` | بله | زمینه، نقش‌ها، سؤال‌های باز |
| زمینهٔ محصول | `PRODUCT.md` | بله | برند و کاربران |
| پروتوتایپ لو-فای ۳ | `reference/lofi-v3/` (۱۵ فایل، ۵۹۷۲ خط) | بله | تنها «کد» موجود |
| لو-فای ۲ | `lofi-v2/index.html` | نه | نسخهٔ قدیمی؛ لو-فای ۳ جایش را گرفته |
| کد و PRD قبلی | `src/`، `sheyda-support-PRD.*`، `sheyda-support-map.html` | **نه** | به دستور PM فقط برای مقایسه باز می‌شوند و آن قدم انجام شده است. ← Q-01 |
| اسناد بنچمارک | `benchmark/01` تا `16` | فقط ارجاع | منبع شواهد نیازمندی‌ها |

**نتیجهٔ کلیدی:** در این پوشه هیچ کد production وجود ندارد. «کد محصول» فقط یک پروتوتایپ HTML/JS بدون backend است. پس هیچ نیازمندی‌ای در وضعیت [EXISTING] به معنای «پیاده‌شده در production» نیست. در این بسته [EXISTING] فقط یعنی «در پروتوتایپ لو-فای ۳ نمایش داده شده».

## ۱. صفحه‌ها و routeها (Routes & screens)

همهٔ routeها hash-based و سمت کلاینت هستند. هیچ سرور یا routing واقعی نیست.

| Route | فایل | صفحه | وضعیت | توضیح |
|---|---|---|---|---|
| `workspace.html#work` | `reference/lofi-v3/workspace.html`، `desk.js`، `ai.js`، `call.js` | میز کار: صف، گفتگو، پرونده | کامل (نمایشی) | دادهٔ ثابت در `desk.js` (`CUST`، `FLM`) و آرایهٔ `convs` در `workspace.html` |
| `workspace.html#customers` | `pages.js` (`renderCustomers`) | مشتری‌ها | کامل (نمایشی) | جست‌وجو و فیلتر روی دادهٔ ثابت |
| `workspace.html#lead` | `workspace.html` | تیم زنده | کامل (نمایشی) | اعداد ثابت |
| `workspace.html#reports` | `pages.js` (`renderReports`) | گزارش‌ها | کامل (نمایشی) | در نمای نسخهٔ ۱ پنهان است |
| `workspace.html#settings` | `workspace.html` | تنظیمات | ناقص | ساعت کاری، جدول نقش‌ها، لاگ حسابرسی؛ ذخیره فقط toast نشان می‌دهد |
| `knowledge.html#kb` و `#kb-op` | `reference/lofi-v3/knowledge.html` | پایگاه دانش | کامل (نمایشی) | ویرایش، حذف، وارد کردن فایل و قواعد یادگیری در حافظهٔ صفحه |
| `knowledge.html#autonomy` | `reference/lofi-v3/knowledge.html` | کیفیت دستیار | کامل (نمایشی) | سطح اتوماسیون هر دسته و کلید خاموش |
| `help-center.html` (نماهای `home`، `requests`، `bot`) | `reference/lofi-v3/help-center.html` | مرکز راهنما و دستیار چت | کامل (نمایشی) | تابع‌های `show`، `home`، `showAnswer`، `showTopic`، `openBot` |
| — | — | ورود، خروج، بازیابی دسترسی، مدیریت کاربر | **وجود ندارد** | هیچ احراز هویتی در پروتوتایپ نیست |

## ۲. نقش‌ها، احراز هویت و دسترسی (Roles, auth, access)

| مورد | وضعیت | شاهد |
|---|---|---|
| نقش‌ها | چهار نقش داخلی تعریف شده: اپراتور، مسئول تیم، مالک دانش، مدیر سیستم | PRD §۴ و R-N04؛ جدول نقش‌ها در `workspace.html` (بخش تنظیمات) |
| ماتریس نقش × عمل | وجود ندارد | PRD فقط فهرست نقش دارد |
| احراز هویت کارکنان | وجود ندارد | هیچ صفحهٔ ورودی در `reference/lofi-v3/` نیست |
| احراز هویت مشتری | OTP پیامکی، شمارهٔ اول تأییدشده | D7؛ R-C11؛ شبیه‌سازی OTP در `desk.js` (`S.verify`) |
| کنترل دسترسی در پروتوتایپ | وجود ندارد | همهٔ صفحه‌ها برای همه باز است |

## ۳. موجودیت‌های داده و stateها (Entities & states)

| موجودیت (PRD §۱۰) | در پروتوتایپ | stateها در پروتوتایپ | stateها در PRD |
|---|---|---|---|
| مشتری (Customer) | `CUST` در `desk.js` | — | — |
| گفتگو (Conversation) | `convs` در `workspace.html` | فیلترها: mine، unassigned، all، closed، unanswered، followup | تعریف نشده |
| تیکت (Ticket) | `FLM` در `desk.js` | — | تعریف نشده |
| مشکل مشترک (Shared issue) | بنر حادثه و `sheyda-incident` | فعال، غیرفعال | تعریف نشده |
| پرسش و پاسخ (KB item) | `window.SHEYDA_KB` در `data.js` و `STATUS` در `knowledge.html` | `live`، `shadow`، `review`، `conflict`، `expired`، `retired`، `draft` | فقط فیلترها در §۵ و R-K11؛ state machine ندارد |
| وضعیت مورد فلامینگو | `FLM` در `desk.js` | در صف ارسال، ثبت شد، در حال بررسی، اطلاعات لازم است، منتشر شد، رد شد | R-F03، بدون کد enum |
| پیشنهاد AI | `ai.js` (`CONF`، `STB`) | live، shadow، conflict، tool، ticket | R-A05: استفاده، ویرایش، کمک نکرد |
| دسته (Category) | کدهای C1، C2، B1، B3، B4، F2، TV در `knowledge.html` (`CATS`) | سطح: off، suggest، bot، tool | Q3 باز: ۶ دسته یا ۱۴ زیردسته |
| لاگ حسابرسی | `S.audit` در `desk.js` | — | R-N03 |

## ۴. API و سرویس‌های بیرونی (APIs & third parties)

| سرویس | وضعیت | شاهد |
|---|---|---|
| endpointهای CRM | **وجود ندارد** | هیچ backend یا فایل قرارداد API نیست |
| APIهای شیدا (حساب، اشتراک، تراکنش، دستگاه، ISP، کد، OTP) | فقط فهرست نثری | PRD §۹ |
| فلامینگو | ۸ endpoint نثری، بدون schema، auth یا کد خطا | PRD §۹؛ D3، D10 |
| مرکز تلفن | نامعلوم («احتمالاً Asterisk») | D6؛ Q4 |
| مدل‌های AI (LLM، STT، Embedding) | نامعلوم | D4، D5 |
| پیامک و OTP | ارائه‌دهنده نامعلوم | PRD §۹ |
| CDNهای پروتوتایپ | `cdn.tailwindcss.com`، `cdn.jsdelivr.net` (فونت Vazirmatn) | `workspace.html:8-10`، `help-center.html:8` |

## ۵. رابط کاربری موجود (UI inventory)

**دو سیستم استایل موازی:**

| صفحه | روش | شاهد |
|---|---|---|
| میز کار | Tailwind (Play CDN) به‌علاوهٔ `desk.css`، `ai.css` و `!important`های تم تیره | `workspace.html:10`، `workspace.html:44-53` |
| پایگاه دانش | CSS دستی داخل فایل با متغیرهای `--bg`، `--panel` و … | `knowledge.html:9-13` |
| مرکز راهنما | CSS دستی داخل فایل با متغیرهای جدا | `help-center.html` |
| مشترک | `rail.css`، `shell.css`، `panels.css` | `reference/lofi-v3/` |

**ناهماهنگی‌ها:**

| مورد | شاهد |
|---|---|
| بنفش اصلی دو مقدار دارد: `#8b5cf6` و `#7c3aed` | `PRODUCT.md` در برابر به‌روزرسانی PRD؛ `knowledge.html:13` (`--brand:#8b5cf6`) در برابر `desk.css` |
| فونت اعلام‌شده `IranYekanX` بارگذاری نمی‌شود. فقط Vazirmatn از CDN می‌آید | `knowledge.html:15`، `help-center.html:17` و `:8` |
| آیکن‌ها گاهی کاراکترند (✎، 🗑، ⋯، ✦، ⏻، ↗، ←) و گاهی SVG | `knowledge.html`، `ai.js`، `rail.js` |
| مقیاس تایپ تخت است. متن ۱۰ تا ۱۲ پیکسلی زیاد است | PRD R-N08؛ `rail.css` (۱۰px) |
| عناصر مخصوص دمو در ناوبری اصلی: «دمو»، «کیو هلپ»، برچسب‌های ن۱ تا ن۳ | `rail.js`؛ `.ver` در همهٔ صفحه‌ها |
| تم پیش‌فرض: `PRODUCT.md` می‌گوید «داشبورد سفید»، D17 می‌گوید «پیش‌فرض تیره» | `PRODUCT.md`؛ `00-decision-log.md` D17 |

**الگوهای تکراری قابل استفاده:** دکمه‌ها (`.btn-primary/secondary/ghost/danger`)، تب تک‌خطی، `.badge`، `.count`، `.seg`، جدول `.tbl`، کشوی ویرایش، پنجرهٔ تأیید `dialog`، toast با «بازگرداندن»، منوی «⋯»، ستون کناری قابل تغییر عرض (`panels.js`)، سرصفحه و مسیر (`shell.css`).

## ۶. تنظیمات، feature flagها و i18n

| مورد | وضعیت | شاهد |
|---|---|---|
| متغیرهای محیطی | وجود ندارد | — |
| feature flagها | فقط شبیه‌سازی در `localStorage`: `sheyda-ver`، `sheyda-ai-off`، `sheyda-incident`، `sheyda-theme`، `sheyda-status`، `sheyda-pnl-*` | `rail.js`، `ai.js`، `knowledge.html`، `panels.js` |
| i18n | وجود ندارد. همهٔ متن‌ها داخل HTML و JS نوشته شده‌اند | همهٔ فایل‌های `reference/lofi-v3/` |
| RTL و اعداد فارسی | هست. تبدیل رقم با تابع `fa()` | `knowledge.html`، `desk.js` |

## ۷. بدهی فنی و ریسک‌ها (Tech debt & risks)

| ID | مورد | شاهد | اثر |
|---|---|---|---|
| TD-01 | پروتوتایپ بدون build، بدون تست و بدون type | کل `reference/lofi-v3/` | قابل استفاده به‌عنوان کد production نیست؛ فقط مرجع رفتار و چیدمان |
| TD-02 | Tailwind Play CDN و فونت از jsdelivr | `workspace.html:10`، `help-center.html:8` | در شبکهٔ ایران ممکن است بارگذاری نشود؛ در production مجاز نیست |
| TD-03 | فایل‌های یک‌تکهٔ بزرگ (CSS و JS داخل HTML) | `knowledge.html` (۷۱۱ خط)، `help-center.html` (۶۳۶ خط)، `workspace.html` (۶۲۹ خط) | نگهداری سخت |
| TD-04 | state در `localStorage` و حافظهٔ صفحه | بخش ۶ | هیچ پایداری یا هم‌زمانی واقعی نیست |
| TD-05 | ریشهٔ `sheyda-crm` مخزن git نیست (فقط `benchmark/.git` هست) | `ls -la` ریشه | تاریخچه و بازبینی تغییرات پروتوتایپ ندارد |
| TD-06 | دو سیستم استایل و دو مقدار رنگ برند | بخش ۵ | های-فای نباید از پروتوتایپ کپی شود |
