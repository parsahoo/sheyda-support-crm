# واژه‌نامه (Glossary)

قاعده (FR-UI-09): در رابط فقط واژهٔ ستون «فارسی» نوشته می‌شود. ترجمهٔ تحت‌اللفظی ممنوع است. در کد فقط ستون «شناسه در کد» استفاده می‌شود.

| فارسی | English | شناسه در کد | تعریف |
|---|---|---|---|
| مشتری | Customer | `Customer` | صاحب یک حساب شیدا. با یک یا چند شمارهٔ موبایل شناخته می‌شود (D-07) |
| شمارهٔ اصلی | Primary phone | `CustomerPhone.isPrimary` | اولین شمارهٔ تأییدشدهٔ حساب |
| گفتگو | Conversation | `Conversation` | یک رشتهٔ تعامل با مشتری در یک کانال: چت، تماس، تماس برگشتی یا فرم |
| کانال | Channel | `ChannelType` | `chat`، `call`، `callback`، `form`، `bot_handoff` |
| صف | Queue | `QueueView` | فهرست یکپارچهٔ گفتگوهای باز با فیلتر |
| تیکت | Ticket | `Ticket` | کار باقی‌مانده در CRM با مالک، اولویت و مهلت |
| مشکل مشترک | Shared issue | `SharedIssue` | یک مورد فلامینگو که چند تیکت به آن وصل‌اند |
| مورد فلامینگو | Flamingo item | `FlamingoItem` | رکورد در سیستم فلامینگو. شناسه با قالب `FLM-<عدد>` |
| فلامینگو | Flamingo | `flamingo` | سیستم تیکت فنی داخلی شیدا (D-34) |
| ارجاع | Escalation | `Escalation` | فرستادن یک تیکت به فلامینگو |
| پرونده | Customer file | `CustomerFile` | پنل اطلاعات مشتری کنار گفتگو: اشتراک، تراکنش، دستگاه، سابقه |
| کارت تشخیص | Diagnosis card | `DiagnosisCard` | جملهٔ ساخته‌شده از داده (نه AI) بالای پرونده |
| جمع‌بندی | Wrap-up | `WrapUp` | سه فیلد اجباری پایان هر گفتگو: دسته، نتیجه، خلاصه |
| دسته | Category | `CategoryCode` | یکی از ۸ کد D-21 |
| نتیجه | Outcome | `Outcome` | `resolved`، `escalated`, `follow_up`، `no_answer`، `spam` |
| پیگیری | Follow-up | `FollowUp` | یادآوری با سررسید برای یک گفتگو |
| حل شد | Resolve | `resolve` | پایان گفتگو با جمع‌بندی کامل |
| کار بعد از تماس | After-call work (ACW) | `acw` | وضعیت اپراتور بعد از قطع تماس تا ثبت فرم |
| داک تماس | Call dock | `CallDock` | نوار پایدار کنترل تماس در همهٔ صفحه‌ها |
| تماس برگشتی | Callback | `Callback` | درخواست تماس خارج از ساعت کاری یا در صف |
| مزاحم | Spam caller | `spam` | شماره‌ای که مسدود شده و به صف نمی‌رسد |
| تأیید هویت | Identity verification | `IdentityStatus` | `unverified`، `otp_verified`، `logged_in` |
| شمارهٔ پوشیده | Masked phone | `maskedPhone` | قالب `۰۹۱۲ ●●● ۴۵۶۷` |
| حادثه | Incident | `Incident` | حالت اعلام‌شده توسط مسئول تیم برای یک مشکل مشترک گسترده |
| جهش | Spike | `Spike` | افزایش غیرعادی حجم یک دسته (FR-LEAD-04) |
| وضعیت من | My status | `AgentStatus` | `available`، `break`، `offline`، `on_call`، `acw` |
| پرسش و پاسخ | Q&A item | `KbItem` | واحد دانش: چند شکل پرسش و یک جواب کامل (D-17) |
| شکل پرسش | Question variant | `KbQuestion` | یک جملهٔ دیگر برای همان پرسش |
| مخاطب | Audience | `KbAudience` | `customer` یا `agent_only` |
| رویهٔ داخلی | Internal procedure | `agent_only` | پرسش و پاسخی که فقط اپراتور می‌بیند |
| منتشر | Live | `live` | فعال در ربات و پیشنهاد |
| آزمایشی | Shadow | `shadow` | فقط به اپراتور پیشنهاد می‌شود |
| منتظر تأیید | In review | `review` | منتظر تأیید مالک دانش |
| تناقض | Conflict | `conflict` | با پرسش و پاسخ منتشرشدهٔ دیگری ناسازگار است |
| منقضی | Expired | `expired` | تاریخ بازبینی گذشته |
| غیرفعال‌شدهٔ خودکار | Auto-retired | `retired` | با نرخ شکست بالا کنار رفته |
| پیش‌نویس | Draft | `draft` | ساخته شده ولی ارسال نشده |
| سطح اتوماسیون | Automation level | `AutomationLevel` | `off`، `suggest`، `bot`، `tool` |
| دروازهٔ مجوز | Category gate | `CategoryGate` | شرط بالا رفتن سطح اتوماسیون یک دسته (D-29) |
| کلید خاموش | Kill switch | `aiKillSwitch` | خاموش کردن فوری همهٔ AI |
| دستیار | Assistant | `assistant` | AI در میز کار و ربات چت |
| پیشنهاد | Suggestion | `AiSuggestion` | خروجی AI برای اپراتور |
| تحویل | Handoff | `Handoff` | انتقال گفتگو از ربات به اپراتور با کارت خلاصه |
| مرکز راهنما | Help center | `help-center` | سایت عمومی پشتیبانی برای مشتری |
| دستیار چت | Chat assistant | `bot` | ربات چت مرکز راهنما |
| تیم زنده | Live team | `lead` | زبانهٔ «زنده» در گزارش‌ها؛ نمای لحظه‌ای مسئول تیم (D-55) |
| گزارش‌ها | Reports | `reports` | مورد ناوبری با سه زبانهٔ زنده، عملکرد تیم و گزارش مدیریتی |
| عملکرد تیم | Team performance | `teamReport` | زبانهٔ گزارش دوره‌ای با بازهٔ ۷، ۳۰ یا ۹۰ روز |
| گزارش مدیریتی | Management report | `execReport` | برگهٔ ماهانه با عدد تجمیعی برای مدیرعامل و هیئت‌مدیره؛ خروجی PDF |
| الان رسیدگی کنید | Needs attention now | `AttentionItem` | فهرست بالای داشبورد تیم زنده |
| مبنا | Baseline | `baseline` | مقدار متریک پیش از تغییر |
| آنلاین است | Online | `online` | به‌جای «روی هواست» |
| لاگ حسابرسی | Audit log | `AuditLog` | ثبت غیرقابل ویرایش هر اقدام حساس |
| پاسخ آماده | Saved reply | `Macro` | متن آماده با متغیر، با `#` فراخوانی می‌شود |
| یادداشت خصوصی | Internal note | `Message.isInternal` | پیامی که مشتری هرگز نمی‌بیند |
| مسئول تیم | Team lead | `team_lead` | نقش |
| اپراتور | Agent | `agent` | نقش |
| مالک دانش | Knowledge owner | `knowledge_owner` | نقش |
| مدیر سیستم | Admin | `admin` | نقش |
| استعلام | Lookup | `LookupPage` | صفحهٔ فقط‌خواندنی برای پیدا کردن تراکنش، کد هدیه، محتوا و کانال زنده بدون مشتری مشخص (SCR-15) |
| کد هدیه | Gift code | `GiftCode` | کد اشتراک رایگان یا تخفیف‌دار. در پنل مدیریت «کوپن» نام دارد؛ در رابط CRM فقط «کد هدیه» |
| کد گروه | Group code | `GiftCode.groupCode` | شناسهٔ دسته‌ای از کدهای هدیهٔ یک قرارداد |
| طرف قرارداد | Partner | `GiftCode.partner` | سازمان یا کمپینی که کدهای هدیه برایش ساخته شده |
| کد پیگیری درگاه | Gateway reference | `Transaction.gatewayRef` | کدی که بانک یا درگاه به مشتری می‌دهد؛ جدا از کد پیگیری ۱۲ رقمی شیدا |
| روش پرداخت | Payment method | `Transaction.paymentMethod` | درگاه بانکی، کیف پول، کد هدیه یا دیگر |
| در حال پرداخت | Pending | `TransactionStatus.pending` | پرداختی که هنوز از درگاه جواب نگرفته |
| محتوا | Content item | `ContentItem` | فیلم یا سریال در کاتالوگ شیدا |
| وضعیت اکران | Screening status | `ContentItem.screening` | نمایش در سایت، به‌زودی، پنهان |
| کانال زنده | Live channel | `LiveChannel` | پخش زندهٔ شیدا؛ کلید استریم هرگز در CRM نیست (D-39) |
| پنل مدیریت | Admin panel | `SHEYDA_ADMIN_URL` | سیستم مرجع محتوا و حساب‌های شیدا؛ CRM فقط می‌خواند و لینک می‌دهد (D-37، D-41) |
| مشاهده در پنل مدیریت | Open in admin panel | `AdminLink` | لینک رکورد به پنل مدیریت در زبانهٔ تازه با ثبت در لاگ |
