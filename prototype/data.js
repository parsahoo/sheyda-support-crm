// SYNTHETIC data for the visual prototype only. Not product content, not real customers.
// Prototype-only control labels (D-32: never in the product, so not in locales/fa.json).
export const PROTO = {
  ringTool: 'پروتوتایپ · زنگ آزمایشی',
  otpHint: 'کد آزمایشی: ۱۲۳۴۵',
  flmDown: 'قطعی فلامینگو',
  flmNext: 'وبهوک: وضعیت بعدی',
};

export const ME = { name: 'سارا رحیمی', initial: 'س', status: 'available' };

export const QUEUE = [
  { id: 'CNV-20481', name: 'نگار احمدی', channel: 'bot_handoff', cat: 'C2', pri: 'critical', wait: 4, sla: 'breach', preview: 'پول کم شد ولی اشتراکم فعال نشد', mine: true },
  { id: 'CNV-20479', name: 'رضا کریمی', channel: 'chat', cat: 'C1', pri: 'urgent', wait: 3, sla: 'near', preview: 'کد ورود برام نمیاد', mine: true },
  { id: 'CNV-20476', name: 'مهسا نوری', channel: 'call', cat: 'TV', pri: 'normal', wait: 9, preview: 'روی تلویزیون سامسونگ تصویر قطع میشه', mine: true },
  { id: 'CNV-20472', name: '۰۹۱۲•••۴۸۲۱', channel: 'callback', cat: 'B4', pri: 'normal', wait: 12, preview: 'درخواست تماس برگشتی · اینترنت رایگان', mine: false },
  { id: 'CNV-20470', name: 'علی موسوی', channel: 'chat', cat: 'B3', pri: 'normal', wait: 6, preview: 'کد هدیه‌ام می‌گه منقضی شده', mine: false },
  { id: 'CNV-20466', name: 'زهرا صادقی', channel: 'form', cat: 'B1', pri: 'normal', wait: 14, preview: 'فیلم «...» زیرنویس نداره', mine: false },
  { id: 'CNV-20463', name: 'حامد شریفی', channel: 'chat', cat: 'UNK', pri: 'normal', wait: 2, preview: 'سلام وقت بخیر', mine: false },
  { id: 'CNV-20460', name: 'پریا جعفری', channel: 'bot_handoff', cat: 'C2', pri: 'urgent', wait: 5, preview: 'دو بار پول کم شده', mine: false },
];

export const THREAD = [
  { kind: 'sys', text: 'گفتگو از ربات به صف آمد · ۱۰:۴۲' },
  { kind: 'handoff', why: 'پرداخت موفق ولی اشتراک فعال نشده', did: 'کد پیگیری را گرفت · پرداخت را در درگاه پیدا کرد', left: 'بررسی و فعال‌سازی اشتراک' },
  { kind: 'in', text: 'سلام. ساعت ۱۰ پرداخت کردم، پول از حسابم کم شد ولی هنوز اشتراکم فعال نشده.', at: '۱۰:۳۹' },
  { kind: 'in', text: 'کد پیگیری: ۸۴۷۲۱۰۳۹۵۶۲۱', at: '۱۰:۴۰' },
  { kind: 'note', text: 'تراکنش در درگاه موفق است. سرویس اشتراک پاسخ نداده بود. ارجاع C2 لازم است.', by: 'سارا رحیمی', at: '۱۰:۴۴' },
  { kind: 'out', text: 'سلام نگار جان، پرداخت شما را پیدا کردم و موفق است. الان پیگیری می‌کنم.', by: 'سارا رحیمی', at: '۱۰:۴۵' },
];

export const CUSTOMER = {
  id: 'CUS-118204', name: 'نگار احمدی', phone: '۰۹۱۲•••۷۳۰۴', phone2: '۰۹۳۵•••۱۱۸۰',
  email: 'ne•••@example.com', account: 'active', joined: '۱۱ اردیبهشت ۱۴۰۳',
  plan: 'یک‌ماهه', until: '—', source: 'درگاه بانک',
  diagTime: '۱۰:۰۲',
  txns: ['TX-9001', 'TX-8874', 'TX-8410'],
  devices: ['تلویزیون سامسونگ · Tizen', 'اندروید · نسخهٔ ۵.۸'],
  tickets: [{ id: 'FLM-1018', title: 'زیرنویس فیلم', status: 'fixed' }],
  history: [{ at: '۱۲ مهر', cat: 'B1', outcome: 'resolved' }],
};

export const SIMILAR = { id: 'FLM-1031', title: 'پرداخت موفق · اشتراک فعال نشد · درگاه بانک', count: 14 };

// Operator dashboard (SCR-16, FR-DASH-01..06): my escalations, active incident, today's work. Synthetic.
export const MY_ESC = [
  { id: 'FLM-1038', conv: 'CNV-20455', name: 'کاوه رضایی', title: 'اینترنت رایگان · ایرانسل · اشتراک فعال نشد', status: 'needs_info', at: '۱۰:۳۱', unseen: true },
  { id: 'FLM-1027', conv: 'CNV-20412', name: 'سمیرا نادری', title: 'پخش زنده روی اندروید TV قطع می‌شود', status: 'fixed', at: '۰۹:۵۸', unseen: true },
  { id: 'FLM-1040', conv: 'CNV-20458', name: 'امید کاظمی', title: 'پرداخت دوبار کسر شد', status: 'in_review', at: '۱۰:۱۲', unseen: false },
];
export const INCIDENT = { id: 'FLM-1031', cat: 'C2', title: 'پرداخت موفق · اشتراک فعال نشد · درگاه بانک', count: 14, since: '۰۹:۴۰' };
export const DASH = {
  done: { resolved: 11, escalated: 4, calls: 9, aht: '۶:۱۰' },
  mix: [{ cat: 'C2', n: 5 }, { cat: 'C1', n: 3 }, { cat: 'TV', n: 2 }, { cat: 'B3', n: 1 }],
  recent: [
    { id: 'CNV-20468', name: 'لیلا امینی', cat: 'B3', at: '۱۰:۴۱', outcome: 'resolved' },
    { id: 'CNV-20465', name: 'بهراد سلطانی', cat: 'C2', at: '۱۰:۲۷', outcome: 'escalated' },
    { id: 'CNV-20459', name: 'مریم توکلی', cat: 'C1', at: '۱۰:۰۵', outcome: 'resolved' },
  ],
};

// Escalation context per conversation (FR-FLM-02). Required keys and destination follow contracts/category-fields.json.
// src: where the prefilled value came from (file = customer file, conversation = chat thread, agent = typed by the agent).
export const ESC = {
  'CNV-20481': {
    cat: 'C2', dest: 'finance', similar: true, nextId: 'FLM-1044',
    summary: 'پرداخت موفق ۱۰:۰۲ · اشتراک فعال نشد · درگاه بانک',
    fields: [
      { key: 'trackingCode', value: '۸۴۷۲۱۰۳۹۵۶۲۱', src: 'conversation', required: true },
      { key: 'gateway', value: 'سامان', src: 'file', required: true },
      { key: 'amountToman', value: '۲۴۹٬۰۰۰', src: 'file', required: true },
      { key: 'paidAt', value: 'امروز ۱۰:۰۲', src: 'file', required: true },
      { key: 'gatewayRef', value: '۶۱۰۲۴۸۸۳۷۱۵۹', src: 'file', required: false },
    ],
  },
  'CNV-20490': {
    cat: 'C1', dest: 'backend', similar: false, nextId: 'FLM-1045',
    summary: 'ورود با کد روی تلویزیون ال‌جی سه بار ناموفق · پیام «کد نامعتبر»',
    fields: [
      { key: 'deviceModel', value: 'LG webOS 6.0', src: 'file', required: true },
      { key: 'appVersion', value: '۵.۷.۲', src: 'file', required: false },
      { key: 'errorCode', value: '', src: 'agent', required: false },
    ],
  },
};

export const MACROS = [
  { key: '#پرداخت-موفق', text: 'پرداخت شما موفق ثبت شده و اشتراک تا چند دقیقهٔ دیگر فعال می‌شود.' },
  { key: '#ارجاع-فنی', text: 'موضوع را به تیم فنی ارجاع دادم. نتیجه را پیامک می‌کنیم.' },
  { key: '#کد-پیگیری', text: 'لطفاً کد پیگیری ۱۲ رقمی پرداخت را بفرستید.' },
];

export const CALL = { id: 'CNV-20490', cat: 'C1', name: 'مهدی رستمی', phone: '۰۹۱۹•••۲۲۰۶', plan: 'سه‌ماهه · فعال تا ۲۰ بهمن', lastCall: '۳ روز پیش · C1 · حل شد', lastTxn: 'موفق · ۲۸ آبان', at: '۱۰:۵۴' };

// Caller's file, opened automatically when the call is answered (screen pop, FR-CALL-01).
export const CALLER = {
  id: 'CUS-120577', name: 'مهدی رستمی', phone: '۰۹۱۹•••۲۲۰۶', phone2: '۰۲۱•••۴۴۱۸',
  email: 'ma•••@example.com', account: 'active', joined: '۲ آذر ۱۴۰۲',
  plan: 'سه‌ماهه', until: '۲۰ بهمن', source: 'اپ اندروید',
  diag: { key: 'tvLoginFailed', n: 3, time: '۱۰:۵۰' },
  txns: ['TX-8655'],
  devices: ['تلویزیون ال‌جی · webOS', 'آیفون · نسخهٔ ۵.۷'],
  tickets: [],
  history: [{ at: '۳ روز پیش', cat: 'C1', outcome: 'resolved' }],
};

// Live transcript lines (speech-to-text in the real product, FR-CALL-11). Card numbers arrive already masked (FR-CALL-10).
export const TRANSCRIPT = [
  { who: 'agent', at: '۰:۰۲', text: 'سلام، پشتیبانی شیدا، رحیمی هستم. بفرمایید.' },
  { who: 'customer', at: '۰:۰۶', text: 'سلام. می‌خوام روی تلویزیون ال‌جی وارد بشم، کد رو می‌زنم ولی می‌گه نامعتبره.' },
  { who: 'agent', at: '۰:۱۴', text: 'متوجه شدم. کدی که روی تلویزیون می‌بینید را کجا وارد می‌کنید؟' },
  { who: 'customer', at: '۰:۱۹', text: 'از گوشی، توی اپ، قسمت ورود با کد. سه بار زدم.' },
  { who: 'customer', at: '۰:۲۵', text: 'شمارهٔ کارتم هم ●●●● ●●●● ●●●● ۴۴۱۲ هست اگه لازمه.' },
  { who: 'agent', at: '۰:۳۱', text: 'نیازی به شمارهٔ کارت نیست. لطفاً اپ تلویزیون را یک بار ببندید و باز کنید تا کد تازه بیاید.' },
  { who: 'customer', at: '۰:۴۸', text: 'باشه… کد جدید اومد. زدم، وارد شد!' },
];

// Assistant suggestions (generated from the knowledge base in the real product, FR-AI-01..06).
export const AI = {
  'CNV-20481': { src: 'KB-0142', conf: 'high', text: 'نگار جان، پرداخت شما ساعت ۱۰:۰۲ موفق ثبت شده ولی اشتراک خودکار فعال نشده. موضوع را برای فعال‌سازی به تیم پرداخت ارجاع دادم و نتیجه را تا یک ساعت دیگر پیامک می‌کنیم.' },
  'CNV-20490': { src: 'KB-0176', conf: 'high', after: 4, text: 'کد ورود تلویزیون فقط ۵ دقیقه اعتبار دارد و بعد از ۳ بار اشتباه باطل می‌شود. از مشتری بخواهید اپ تلویزیون را ببندد و باز کند تا کد تازه بسازد، بعد آن را در اپ موبایل، بخش «ورود با کد»، بزند.' },
};

export const CUSTOMERS = [
  { id: 'CUS-118204', name: 'نگار احمدی', phone: '۰۹۱۲•••۷۳۰۴', email: 'ne•••@example.com', acct: 'active', sub: 'inactive', last: 'امروز ۱۰:۳۹', ticket: '—' },
  { id: 'CUS-120577', name: 'مهدی رستمی', phone: '۰۹۱۹•••۲۲۰۶', email: 'ma•••@example.com', acct: 'active', sub: 'active', last: '۳ روز پیش', ticket: '—' },
  { id: 'CUS-119930', name: 'رضا کریمی', phone: '۰۹۱۰•••۵۵۱۲', email: 're•••@example.com', acct: 'active', sub: 'active', last: 'امروز ۱۰:۵۱', ticket: '—' },
  { id: 'CUS-104417', name: 'زهرا صادقی', phone: '۰۹۳۶•••۸۰۴۱', email: 'za•••@example.com', acct: 'active', sub: 'active', last: 'دیروز', ticket: 'FLM-1027' },
  { id: 'CUS-131402', name: 'علی موسوی', phone: '۰۹۱۷•••۹۹۰۳', email: 'al•••@example.com', acct: 'active', sub: 'inactive', last: 'امروز ۰۹:۵۸', ticket: '—' },
  { id: 'CUS-127765', name: 'پریا جعفری', phone: '۰۹۰۱•••۳۳۷۵', email: 'pa•••@example.com', acct: 'active', sub: 'active', last: 'امروز ۱۰:۴۸', ticket: 'FLM-1031' },
  { id: 'CUS-098812', name: 'کیان رحمانی', phone: '۰۹۳۹•••۶۰۲۷', email: 'ki•••@example.com', acct: 'blocked', sub: 'inactive', last: '۲ هفته پیش', ticket: '—' },
];

// Admin panel data (synthetic; read via SheydaAccountAdapter / SheydaCatalogAdapter, D-38). Amounts already converted from Rial.
// No value here comes from the real admin panel.
export const TXNS = [
  { id: 'TX-9001', ref: '۸۴۷۲۱۰۳۹۵۶۲۱', gatewayRef: '۶۱۰۲۴۸۸۳۷۱۵۹', cust: 'CUS-118204', phone: '۰۹۱۲•••۷۳۰۴', plan: 'یک‌ماهه', amount: 249000, method: 'bank_gateway', gateway: 'سامان', status: 'success', at: 'امروز ۱۰:۰۲', today: true },
  { id: 'TX-9004', ref: '۸۴۷۲۱۰۴۴۱۸۰۷', gatewayRef: '۷۳۳۰۹۱۵۵۲۰۴۸', cust: 'CUS-131402', phone: '۰۹۱۷•••۹۹۰۳', plan: 'سه‌ماهه', amount: 599000, method: 'bank_gateway', gateway: 'ملت', status: 'pending', at: 'امروز ۱۰:۱۸', minutes: 35, today: true },
  { id: 'TX-9007', ref: '۸۴۷۲۱۰۴۶۲۲۳۹', gatewayRef: '۵۵۸۱۰۲۲۴۷۶۶۰', cust: null, phone: '۰۹۳۰•••۵۱۲۸', plan: 'یک‌ماهه', amount: 249000, method: 'bank_gateway', gateway: 'پارسیان', status: 'success', at: 'امروز ۱۰:۲۵', today: true },
  { id: 'TX-9010', ref: '۸۴۷۲۱۰۴۷۰۰۵۱', gatewayRef: '—', cust: 'CUS-127765', phone: '۰۹۰۱•••۳۳۷۵', plan: 'یک‌ماهه', amount: 249000, method: 'bank_gateway', gateway: 'سامان', status: 'failed', at: 'امروز ۱۰:۳۱', today: true },
  { id: 'TX-9012', ref: '۸۴۷۲۱۰۴۸۹۹۱۲', gatewayRef: '—', cust: 'CUS-119930', phone: '۰۹۱۰•••۵۵۱۲', plan: 'شش‌ماهه', amount: 0, method: 'gift_code', gateway: '—', status: 'success', at: 'امروز ۱۰:۴۰', today: true },
  { id: 'TX-9015', ref: '۸۴۷۲۱۰۵۰۲۲۷۴', gatewayRef: '—', cust: 'CUS-104417', phone: '۰۹۳۶•••۸۰۴۱', plan: 'یک‌ماهه', amount: 249000, method: 'wallet', gateway: 'کیف پول شیدا', status: 'success', at: 'امروز ۱۰:۴۴', today: true },
  { id: 'TX-8874', ref: '۸۴۶۹۹۲۱۰۳۳۸۴', gatewayRef: '۴۰۰۲۷۱۸۸۳۹۰۱', cust: 'CUS-118204', phone: '۰۹۱۲•••۷۳۰۴', plan: 'یک‌ماهه', amount: 249000, method: 'bank_gateway', gateway: 'سامان', status: 'success', at: '۱۲ مهر' },
  { id: 'TX-8410', ref: '۸۴۶۲۰۳۳۸۱۱۹۰', gatewayRef: '—', cust: 'CUS-118204', phone: '۰۹۱۲•••۷۳۰۴', plan: 'سه‌ماهه', amount: 0, method: 'gift_code', gateway: '—', status: 'success', at: '۳ تیر' },
  { id: 'TX-8655', ref: '۸۴۶۵۵۰۱۹۸۲۴۳', gatewayRef: '۳۹۸۸۱۰۲۷۴۵۵۱', cust: 'CUS-120577', phone: '۰۹۱۹•••۲۲۰۶', plan: 'سه‌ماهه', amount: 599000, method: 'bank_gateway', gateway: 'ملت', status: 'success', at: '۲۸ آبان' },
];

export const GIFTS = [
  { code: 'ALF-7KQ2WZ', group: 'ALF-2405', partner: 'باشگاه مشتریان آلفا', plan: 'سه‌ماهه', discount: 100, expires: '۳۱ خرداد ۱۴۰۶', max: 1, used: 1, status: 'used', usedBy: 'CUS-118204', usedPhone: '۰۹۱۲•••۷۳۰۴', usedAt: '۳ تیر ۱۴۰۵' },
  { code: 'ALF-M3T8PX', group: 'ALF-2405', partner: 'باشگاه مشتریان آلفا', plan: 'سه‌ماهه', discount: 100, expires: '۳۱ خرداد ۱۴۰۶', max: 1, used: 0, status: 'active' },
  { code: 'NWZ-9RB4LC', group: 'NWZ-1405', partner: 'کمپین نوروز ۱۴۰۵', plan: 'یک‌ماهه', discount: 50, expires: '۱۵ فروردین ۱۴۰۵', max: 1, used: 0, status: 'expired' },
  { code: 'NWZ-2HD7QE', group: 'NWZ-1405', partner: 'کمپین نوروز ۱۴۰۵', plan: 'یک‌ماهه', discount: 50, expires: '۱۵ فروردین ۱۴۰۵', max: 1, used: 0, status: 'expired' },
  { code: 'BTA-6YW1NS', group: 'BTA-0903', partner: 'شرکت بتا (کارکنان)', plan: 'شش‌ماهه', discount: 100, expires: '۳۰ آذر ۱۴۰۶', max: 1, used: 1, status: 'used', usedBy: 'CUS-119930', usedPhone: '۰۹۱۰•••۵۵۱۲', usedAt: 'امروز ۱۰:۴۰' },
  { code: 'BTA-4FG8VK', group: 'BTA-0903', partner: 'شرکت بتا (کارکنان)', plan: 'شش‌ماهه', discount: 100, expires: '۳۰ آذر ۱۴۰۶', max: 1, used: 0, status: 'active' },
];

export const CONTENT = [
  { id: 'CNT-5521', fa: 'شب‌های بی‌پایان', en: 'Endless Nights', type: 'movie', year: '۱۴۰۳', age: '+۱۵', status: 'active', screening: 'on_site' },
  { id: 'CNT-5530', fa: 'خانهٔ کنار دریا', en: 'The House by the Sea', type: 'series', year: '۱۴۰۴', age: '+۱۲', status: 'active', screening: 'on_site', episodes: [8, 12] },
  { id: 'CNT-5544', fa: 'ردپا', en: 'Footprint', type: 'movie', year: '۱۴۰۵', age: '+۱۸', status: 'active', screening: 'coming_soon' },
  { id: 'CNT-5402', fa: 'آخرین ایستگاه', en: 'Last Station', type: 'movie', year: '۱۴۰۱', age: '+۱۲', status: 'inactive', screening: 'hidden' },
  { id: 'CNT-5561', fa: 'جادهٔ طولانی', en: 'The Long Road', type: 'movie', year: '۲۰۲۶', age: '+۱۵', status: 'active', screening: 'on_site' },
  { id: 'CNT-5377', fa: 'کوچهٔ اقاقیا', en: 'Acacia Alley', type: 'series', year: '۱۴۰۲', age: 'همه', status: 'active', screening: 'on_site', episodes: [24, 24] },
];

// Stream keys are never part of this shape (D-39).
export const LIVE = [
  { id: 'LIV-01', title: 'کانال خانواده', published: true, status: 'active', access: 'free' },
  { id: 'LIV-02', title: 'کانال ورزش', published: false, status: 'inactive', access: 'subscription' },
];

export const AGENTS = [
  { name: 'سارا رحیمی', status: 'available', open: 3, handled: 21, aht: '۶:۱۰' },
  { name: 'امید فرهادی', status: 'on_call', open: 2, handled: 18, aht: '۷:۴۲' },
  { name: 'نازنین کاظمی', status: 'acw', open: 1, handled: 24, aht: '۵:۳۵' },
  { name: 'کیان مرادی', status: 'break', open: 0, handled: 15, aht: '۸:۰۱' },
  { name: 'الهام یزدانی', status: 'available', open: 3, handled: 19, aht: '۶:۵۰' },
];

export const VOLUME = [
  { cat: 'C2', n: 38, avg: 14 }, { cat: 'C1', n: 22, avg: 19 }, { cat: 'TV', n: 11, avg: 12 },
  { cat: 'B4', n: 9, avg: 8 }, { cat: 'B3', n: 6, avg: 7 }, { cat: 'B1', n: 4, avg: 5 }, { cat: 'UNK', n: 3, avg: 4 },
];

export const KB = [
  { id: 'KB-0142', title: 'پول کم شد ولی اشتراک فعال نشد', status: 'live', cat: 'C2', uses: 412, rate: 81, reviewed: '۲ آذر', hc: true },
  { id: 'KB-0167', title: 'کد ورود پیامک نمی‌شود', status: 'live', cat: 'C1', uses: 288, rate: 74, reviewed: '۲۸ آبان', hc: true },
  { id: 'KB-0201', title: 'اینترنت رایگان روی ایرانسل', status: 'review', cat: 'B4', uses: 0, rate: null, reviewed: '—', hc: true, learned: [6, 3] },
  { id: 'KB-0198', title: 'تصویر روی تلویزیون قطع و وصل می‌شود', status: 'shadow', cat: 'TV', uses: 7, rate: 86, reviewed: '۵ آذر', hc: false },
  { id: 'KB-0155', title: 'کد هدیه منقضی شده', status: 'conflict', cat: 'B3', uses: 54, rate: 52, reviewed: '۱ مهر', hc: true },
  { id: 'KB-0120', title: 'تغییر شمارهٔ حساب', status: 'expired', cat: 'C1', uses: 31, rate: 68, reviewed: '۱۰ شهریور', hc: false },
  { id: 'KB-0099', title: 'زیرنویس فیلم‌ها', status: 'live', cat: 'B1', uses: 96, rate: 77, reviewed: '۲۰ آبان', hc: true },
  { id: 'KB-0088', title: 'خرید دوباره بعد از خطای درگاه', status: 'retired', cat: 'C2', uses: 20, rate: 35, reviewed: '۱۴ آبان', hc: false },
];

export const KB_PREVIEW = {
  q: 'پول از حسابم کم شده ولی اشتراک فعال نیست',
  a: 'اگر پرداخت موفق بوده، اشتراک معمولاً تا ۱۵ دقیقه فعال می‌شود. بعد از آن، کد پیگیری ۱۲ رقمی را بفرستید تا پشتیبان بررسی کند.',
  variants: ['پرداخت کردم فعال نشد', 'پول کم شد اشتراک نیومد', 'خرید کردم ولی هنوز رایگانم'],
};

export const QUALITY = [
  { cat: 'C1', level: 'bot', gate: 47 }, { cat: 'C2', level: 'suggest', gate: 41, downgraded: '۴ آذر' },
  { cat: 'B1', level: 'bot', gate: 46 }, { cat: 'B3', level: 'suggest', gate: 38 },
  { cat: 'B4', level: 'suggest', gate: 44 }, { cat: 'TV', level: 'suggest', gate: 39 },
  { cat: 'F2', level: 'off', gate: 0 }, { cat: 'UNK', level: 'off', gate: 0 },
];

export const HOURS = [
  ['شنبه', '۰۹:۰۰', '۲۱:۰۰'], ['یکشنبه', '۰۹:۰۰', '۲۱:۰۰'], ['دوشنبه', '۰۹:۰۰', '۲۱:۰۰'],
  ['سه‌شنبه', '۰۹:۰۰', '۲۱:۰۰'], ['چهارشنبه', '۰۹:۰۰', '۲۱:۰۰'], ['پنج‌شنبه', '۰۹:۰۰', '۱۴:۰۰'], ['جمعه', null, null],
];

// Help center (public) content
export const HC_TOP = [
  { icon: 'card', id: 'KB-0142', title: 'پول کم شد ولی اشتراک فعال نشد' },
  { icon: 'key', id: 'KB-0167', title: 'کد ورود پیامک نمی‌شود' },
  { icon: 'wifi', id: 'KB-0201', title: 'اینترنت رایگان فعال نیست' },
  { icon: 'gift', id: 'KB-0155', title: 'کد هدیه کار نمی‌کند' },
];
export const HC_TOPICS = [
  { cat: 'C2', icon: 'card', items: ['پرداخت موفق، اشتراک فعال نشد', 'دو بار پول کم شده', 'لغو تمدید خودکار'] },
  { cat: 'C1', icon: 'key', items: ['کد ورود نمی‌آید', 'تغییر شمارهٔ حساب', 'خروج از دستگاه‌های دیگر'] },
  { cat: 'TV', icon: 'tv', items: ['نصب روی تلویزیون سامسونگ و ال‌جی', 'تصویر قطع و وصل می‌شود', 'ورود با کد روی تلویزیون'] },
  { cat: 'B4', icon: 'wifi', items: ['اینترنت رایگان روی کدام اپراتورها', 'چرا ترافیک حساب شد؟'] },
  { cat: 'B3', icon: 'gift', items: ['کد هدیه منقضی شده', 'کجا کد تخفیف را وارد کنم؟'] },
  { cat: 'B1', icon: 'film', items: ['زیرنویس و دوبله', 'فیلمی که دنبالش هستم نیست'] },
];
export const HC_ANSWER = {
  title: 'پول کم شد ولی اشتراک فعال نشد',
  steps: [
    'تا ۱۵ دقیقه صبر کنید؛ بیشتر پرداخت‌ها در این مدت خودکار فعال می‌شوند.',
    'از برنامه خارج شوید و دوباره وارد شوید.',
    'اگر هنوز فعال نشده، کد پیگیری ۱۲ رقمی پیامک بانک را آماده کنید و با پشتیبانی گفتگو کنید.',
  ],
  note: 'اگر پرداخت ناموفق بوده، مبلغ تا ۷۲ ساعت خودکار به حساب شما برمی‌گردد.',
  related: ['دو بار پول کم شده', 'لغو تمدید خودکار', 'کد ورود نمی‌آید'],
};

// Prefilled form values (assistant drafts in the real product).
export const SAMPLE = {
  flmSummary: 'پرداخت موفق ۱۰:۰۲ · اشتراک فعال نشد · درگاه بانک',
  acwSummary: 'کد ورود روی تلویزیون نمی‌آمد؛ با خروج و ورود دوباره حل شد.',
  incidentBot: 'پرداخت‌ها ثبت شده‌اند و اشتراک‌ها تا ساعتی دیگر خودکار فعال می‌شوند.',
};

// Reports (SCR-07, D-55). Team performance for the chosen range, and the monthly management report. Aggregates only: no customer data.
export const REPORT_TEAM = {
  kpis: [
    { id: 'M-03', key: 'caseTime', value: '۱۸ دقیقه', delta: -12, good: 'down' },
    { id: 'M-02', key: 'escCoverage', value: '۹۱٪', delta: 6, good: 'up' },
    { id: 'M-08', key: 'recontact', value: '۹٪', delta: -2, good: 'down' },
    { id: 'M-05', key: 'spamShare', value: '۴٪', delta: -9, good: 'down' },
    { id: 'M-12', key: 'acw', value: '۴۸ ثانیه', delta: -15, good: 'down' },
    { id: 'M-06', key: 'catAccuracy', value: null },
  ],
  byCat: [
    { cat: 'C2', n: 912, prev: 780 }, { cat: 'C1', n: 604, prev: 650 }, { cat: 'TV', n: 331, prev: 298 },
    { cat: 'B4', n: 240, prev: 251 }, { cat: 'B3', n: 188, prev: 176 }, { cat: 'B1', n: 120, prev: 133 }, { cat: 'UNK', n: 71, prev: 102 },
  ],
  byChannel: [{ ch: 'chat', n: 1688 }, { ch: 'phone', n: 778 }],
  agents: [
    { name: 'سارا رحیمی', handled: 512, aht: '۶:۱۰', esc: '۱۱٪', recontact: '۸٪' },
    { name: 'امید فرهادی', handled: 455, aht: '۷:۴۲', esc: '۱۴٪', recontact: '۱۰٪' },
    { name: 'نازنین کاظمی', handled: 561, aht: '۵:۳۵', esc: '۹٪', recontact: '۷٪' },
    { name: 'کیان مرادی', handled: 402, aht: '۸:۰۱', esc: '۱۶٪', recontact: '۱۲٪' },
    { name: 'الهام یزدانی', handled: 536, aht: '۶:۵۰', esc: '۱۰٪', recontact: '۹٪' },
  ],
};

export const REPORT_EXEC = {
  months: ['آبان ۱۴۰۵'], // the prototype has one month of sample data; the product lists every closed month
  headline: [
    { key: 'volume', value: '۱۰٬۴۲۰', delta: 8, good: 'none' },
    { key: 'caseTime', value: '۱۹ دقیقه', delta: -14, good: 'down' },
    { key: 'recontact', value: '۹٪', delta: -3, good: 'down' },
    { key: 'escalated', value: '۱٬۱۴۰', delta: 5, good: 'none' },
  ],
  trend: [
    { m: 'خرداد', n: 8120 }, { m: 'تیر', n: 8740 }, { m: 'مرداد', n: 9310 },
    { m: 'شهریور', n: 9020 }, { m: 'مهر', n: 9650 }, { m: 'آبان', n: 10420 },
  ],
  topIssues: [
    { cat: 'C2', share: '۳۷٪', delta: 17 }, { cat: 'C1', share: '۲۴٪', delta: -7 }, { cat: 'TV', share: '۱۳٪', delta: 11 },
  ],
  incidents: [
    { cat: 'C2', date: '۱۲ آبان', hours: '۳ ساعت', linked: 214 },
    { cat: 'TV', date: '۲۵ آبان', hours: '۱ ساعت', linked: 46 },
  ],
  summary: 'حجم گفتگو نسبت به مهر ۸٪ بیشتر شد و بیشترش از پرداخت و فعال‌سازی بود؛ حادثهٔ درگاه در ۱۲ آبان به‌تنهایی ۲۱۴ گفتگو ساخت. با این حال زمان کل هر مورد ۱۴٪ کوتاه‌تر شد و سهم مشتری‌هایی که تا ۷ روز دوباره تماس گرفتند به ۹٪ رسید.',
};
