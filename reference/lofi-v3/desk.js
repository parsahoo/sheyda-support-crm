// میز کار نسخهٔ ۳٫۱ — تغییرهای P0 و P1 از benchmark/17-PRD-v1.md
// هویت (R-O18)، شمارهٔ پوشیده (R-O22)، پروندهٔ داده‌محور و کارت تشخیص (R-O03/R-O17)، چند حساب و ناشناس (R-Q06)،
// قطعی سرویس (R-O23)، راهنمای قدم‌به‌قدم (R-O24)، صف با آیکون کانال (R-O02)، قفل کار (R-O16)، جمع‌بندی سه‌فیلدی (R-O19)،
// جست‌وجوی سراسری (R-O20)، وضعیت من با تلفن (R-O14)، «+ جدید» (R-T13)، میانبرها (R-N07)، لاگ حسابرسی (R-N03)، کلید نسخه
(() => {
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const toEn = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  const digits = s => toEn(s).replace(/\D/g, '');
  const normPhone = s => { const d = digits(s);
    if (d.startsWith('0098')) return '0' + d.slice(4);
    if (d.startsWith('98') && d.length >= 12) return '0' + d.slice(2);
    if (d.startsWith('9') && d.length === 10) return '0' + d;
    return d; };
  const now = () => { const d = new Date(); return fa(String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')); };
  const mask = p => String(p).replace(/^(\S+)\s+\S+\s+(\S+)$/, '$1 ●●● $2');
  const svg = (p, s = 13) => `<svg width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const PH = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2';
  const ICON = {
    chat: '<path d="M4 5h16v10H8l-4 4z"/>', call: `<path d="${PH}"/>`, out: `<path d="${PH}"/><path d="M15 3h6v6M21 3l-6 6"/>`,
    missed: `<path d="${PH}"/><path d="M15 3l6 6M21 3l-6 6"/>`, callback: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    follow: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>',
    bot: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', ask: '<path d="M4 5h16v10H8l-4 4z"/><path d="M10 8.5a2 2 0 1 1 2.5 2c-.4.2-.5.5-.5 1M12 13.5v.01"/>',
    msg: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  };
  const CH = { 'چت': 'chat', 'تماس بی‌پاسخ': 'missed', 'تماس ورودی': 'call', 'تماس خروجی': 'out', 'تماس برگشتی': 'callback', 'پیگیری': 'follow',
    'سؤال دستیار': 'ask', 'چت · از QR تلویزیون': 'tv', 'چت · از دستیار': 'bot', 'پیام خروجی': 'msg' };

  // ---------- داده: هر گفتگو به یک مشتری وصل است ----------
  const T = (code, amt, at, st) => ({ code, amt, at, st });
  const C = (name, since, cid, phones, sub, tx, dev, hist, diag) => ({ name, since, cid, phones, sub, tx, dev, hist, diag });
  const S3 = (plan, src, on, end) => ({ plan, src, on, end });
  const CUST = {
    maryam: C('مریم احمدی', '۱۴۰۲', 'CU-●●●۴۸۲۱', [['۰۹۱۲ ۳۴۵ ۶۷۸۹', 'اصلی'], ['۰۹۳۵ ۱۱۱ ۲۲۳۳', 'فرعی']], S3('سه‌ماهه', 'خرید مستقیم', false, '—'),
      [T('۸۴۲۱۹۳', '۲۸۹٬۰۰۰', 'امروز ۱۰:۳۸', 'gw'), T('۶۱۰۲۲۸', '۲۸۹٬۰۰۰', '۱۵ شهریور', 'ok')], ['Android · Galaxy A54 · اپ ۳٫۶٫۰', 'وب · کروم'],
      [['امروز ۱۰:۴۲', 'چت · «پول کم شد ولی فعال نشد»'], ['امروز ۱۰:۳۸', 'تراکنش ۲۸۹٬۰۰۰ تومان · درگاه موفق'], ['۱۲ آذر', 'تماس ۳:۱۲ · نصب روی تلویزیون · حل شد'], ['۲ آبان', 'تیکت FLM-0877 · مالی · بسته']],
      ['warn', 'پرداخت ۲۸۹٬۰۰۰ تومان امروز ۱۰:۳۸ موفق بوده (کد ۸۴۲۱۹۳) ولی اشتراک فعال نیست.', 'act']),
    reza: C('رضا کریمی', '۱۴۰۱', 'CU-●●●۲۲۰۷', [['۰۹۱۲ ۵۵۵ ۰۰۱۱', 'اصلی'], ['۰۹۱۲ ۹۸۷ ۶۵۴۳', 'فرعی']], S3('سه‌ماهه', 'خرید مستقیم', false, '—'),
      [T('۷۷۱۲۰۴', '۲۸۹٬۰۰۰', 'دیروز ۲۱:۴۰', 'gw'), T('۵۹۰۳۱۱', '۹۹٬۰۰۰', '۸ مهر', 'ok')], ['Android TV · Mi Box S · اپ ۳٫۴٫۱', 'iPhone 13 · اپ ۳٫۵٫۰'],
      [['امروز ۱۰:۵۰', 'تماس · قطع در صف بعد از ۰۲:۱۰'], ['دیروز ۲۱:۴۰', 'تراکنش ۲۸۹٬۰۰۰ · درگاه موفق'], ['۸ مهر', 'چت · کد تخفیف · حل شد']],
      ['warn', 'پرداخت ۲۸۹٬۰۰۰ تومان دیروز ۲۱:۴۰ موفق بوده (کد ۷۷۱۲۰۴) ولی اشتراک فعال نیست. امروز یک بار در صف قطع کرده.', 'act']),
    ali: C('علی محمدی', '۱۴۰۳', 'CU-●●●۹۱۳۰', [['۰۹۱۹ ۲۲۲ ۴۴۵۵', 'اصلی']], S3('یک‌ماهه', 'خرید مستقیم', true, '۲۰ آذر ۱۴۰۵'),
      [T('۷۰۱۹۸۲', '۹۹٬۰۰۰', '۲۰ آبان', 'ok')], ['Android TV · Mi Box S · اپ ۳٫۴٫۱', 'Android · Pixel 7 · اپ ۳٫۶٫۰'],
      [['امروز ۱۰:۴۹', 'چت از QR تلویزیون · PB-204'], ['۲۰ آبان', 'خرید یک‌ماهه']],
      ['info', 'اشتراک فعال است. اپ تلویزیون ۳٫۴٫۱ قدیمی است (آخرین ۳٫۶٫۰) و خطای PB-204 در ۲۴ ساعت گذشته ۳ بار ثبت شده.', 'update']),
    sara: C('سارا رحیمی', '۱۴۰۵', 'CU-●●●۶۶۰۲', [['۰۹۱۳ ۷۷۷ ۱۲۱۲', 'اصلی']], S3('رایگان اینترنت', 'اپراتور اینترنت', false, '—'), [],
      ['Android · Redmi Note 12 · اپ ۳٫۶٫۰'], [['امروز ۱۰:۵۱', 'چت · اینترنت مخابرات']],
      ['warn', 'تشخیص اپراتور اینترنت ناموفق بود (IP خارج از بازه‌های شناخته‌شده). مشتری می‌گوید مخابرات FTTH.', 'esc']),
    negar: C('نگار موسوی', '۱۴۰۴', 'CU-●●●۳۰۱۸', [['۰۹۳۶ ۴۰۰ ۹۸۹۸', 'اصلی']], S3('یک‌ماههٔ هدیه', 'کد هدیه', false, '—'), [],
      ['iPhone 12 · اپ ۳٫۵٫۲'], [['امروز ۱۰:۵۳', 'چت · کد هدیه']], ['warn', 'کد GIFT-7Q2K معتبر و استفاده‌نشده است ولی روی حساب اعمال نشده.', 'code']),
    hossein: C('حسین رضایی', '۱۴۰۰', 'CU-●●●۱۱۷۵', [['۰۹۱۲ ۰۰۰ ۳۳۴۴', 'اصلی']], S3('سالانه', 'خرید مستقیم', true, '۳ مهر ۱۴۰۶'),
      [T('۵۵۲۰۹۱', '۸۹۰٬۰۰۰', '۳ مهر', 'ref')], ['وب · فایرفاکس'], [['۱۳ آذر', 'تیکت FLM-1031 · بازگشت وجه'], ['۳ مهر', 'خرید سالانه']],
      ['info', 'تیکت FLM-1031 (مالی، بازگشت وجه) در حال بررسی است. قول پاسخ به مشتری: امروز ۱۴:۰۰.', 'follow']),
    parisa: C('پریسا نوری', '۱۴۰۴', 'CU-●●●۸۸۴۰', [['۰۹۱۲ ۶۶۶ ۱۰۱۰', 'اصلی']], S3('یک‌ماههٔ هدیه', 'کد هدیه', false, '—'), [],
      ['Android · Galaxy S21 · اپ ۳٫۶٫۰'], [['امروز ۱۰:۴۰', 'دستیار چت · کد هدیه · تحویل به پشتیبان']], ['warn', 'کد GIFT-9M4T معتبر است ولی اعمال نشده.', 'code']),
    kamran: C('کامران صادقی', '۱۴۰۳', 'CU-●●●۵۲۱۹', [['۰۹۱۵ ۳۲۱ ۸۸۰۰', 'اصلی']], S3('سه‌ماهه', 'خرید مستقیم', true, '۱ بهمن ۱۴۰۵'),
      [T('۶۹۹۰۲۱', '۲۸۹٬۰۰۰', '۱ آبان', 'ok')], ['iPhone 14 · اپ ۳٫۶٫۰'], [['دیشب ۲۲:۱۰', 'درخواست تماس برگشتی از مرکز راهنما']],
      ['warn', 'سه کد ورود دیشب به این شماره فرستاده شده و هیچ‌کدام تحویل نشده (خطای سامانهٔ پیامک).', 'login']),
    mahsa: C('مهسا رستمی', '۱۴۰۵', 'CU-●●●۷۷۳۴', [['۰۹۰۲ ۴۴۴ ۵۱۶۰', 'اصلی']], S3('یک‌ماهه', 'خرید مستقیم', true, '۱۰ دی ۱۴۰۵'), [],
      ['Android · Galaxy A34 · اپ ۳٫۶٫۰'], [['امروز ۱۰:۵۵', 'دستیار چت · سؤال دربارهٔ اکران']], ['info', 'اشتراک یک‌ماهه فعال است. دستیار برای جواب دادن، یک سؤال از شما دارد.', 'none']),
    leila: C('لیلا حسینی', '۱۴۰۲', 'CU-●●●۴۰۹۹', [['۰۹۳۵ ۸۰۸ ۲۲۴۱', 'اصلی']], S3('سالانه', 'خرید مستقیم', true, '۱۸ خرداد ۱۴۰۶'), [],
      ['Android TV · Sony Bravia · اپ ۳٫۶٫۰'], [['امروز ۱۰:۳۰', 'تماس ۰۰:۴۰ · قطع حین مکالمه']], ['info', 'تماس امروز ۱۰:۳۰ بعد از ۴۰ ثانیه مکالمه قطع شد (قطع حین مکالمه، نه در صف).', 'callback']),
    samira: C('سمیرا نادری', '۱۳۹۹', 'CU-●●●۰۴۴۶', [['۰۹۱۲ ۲۰۲ ۴۴۱۰', 'مشترک خانواده']], S3('خانوادگی', 'خرید مستقیم', false, '—'),
      [T('۸۰۰۴۱۷', '۴۹۰٬۰۰۰', 'امروز ۰۹:۱۵', 'gw')], ['Android TV · TCL · اپ ۳٫۶٫۰'], [['امروز ۰۹:۱۵', 'تمدید خانوادگی · درگاه موفق']],
      ['warn', 'تمدید خانوادگی امروز ۰۹:۱۵ پرداخت شده (کد ۸۰۰۴۱۷) ولی اشتراک فعال نیست.', 'act']),
    kian: C('کیان نادری', '۱۴۰۴', 'CU-●●●۰۴۴۷', [['۰۹۱۲ ۲۰۲ ۴۴۱۰', 'مشترک خانواده']], S3('یک‌ماهه', 'خرید مستقیم', true, '۲ دی ۱۴۰۵'), [],
      ['iPhone 15 · اپ ۳٫۶٫۰'], [['دیروز', 'ورود از آیفون']], ['info', 'اشتراک یک‌ماهه فعال است. مشکلی در داده دیده نمی‌شود.', 'none']),
    bahare: C('بهاره کاظمی', '۱۴۰۳', 'CU-●●●۹۹۰۵', [['۰۹۱۰ ۱۱۸ ۷۳۰۲', 'اصلی (با این شماره ثبت‌نام کرده)']], S3('سه‌ماهه', 'خرید مستقیم', false, '—'),
      [T('۵۵۰۱۹۸', '۲۸۹٬۰۰۰', 'دیروز ۱۸:۰۵', 'gw')], ['Android · Galaxy A14 · اپ ۳٫۶٫۰'], [['دیروز ۱۸:۰۵', 'تراکنش ۲۸۹٬۰۰۰ · درگاه موفق']],
      ['warn', 'پرداخت ۲۸۹٬۰۰۰ تومان دیروز ۱۸:۰۵ موفق بوده (کد ۵۵۰۱۹۸) ولی اشتراک فعال نیست.', 'act']),
  };
  const FLM = [['FLM-1042', 'maryam', 'مالی · تراکنش موفق، اشتراک فعال نشد · در حال بررسی'], ['FLM-1031', 'hossein', 'مالی · بازگشت وجه · در حال بررسی'], ['FLM-0877', 'maryam', 'مالی · بسته']];
  const byName = Object.fromEntries(Object.entries(CUST).map(([k, v]) => [v.name, k]));
  convs.forEach(c => { c.cust = byName[c.name]; });
  const cv = id => convs.find(c => c.id === id);
  cv(2).text = 'تماس بی‌پاسخ · قطع در صف'; cv(2).msgs = [['s', 'تماس ورودی ۱۰:۵۰ بعد از ۰۲:۱۰ انتظار در صف قطع شد. دلیل استاندارد: قطع در صف']];
  cv(3).idv = 'login'; cv(4).f = ['all', 'un']; cv(5).f = ['all', 'un'];
  convs.push(
    { id: 8, name: 'کامران صادقی', cust: 'kamran', cat: 'C1', ch: 'تماس برگشتی', ver: 2, urgent: false, wait: 'نوبت حفظ شد', text: 'درخواست تماس برگشتی · کد ورود نمی‌رسد', phone: '۰۹۱۵ ۳۲۱ ۸۸۰۰', f: ['mine', 'all'],
      msgs: [['s', 'درخواست تماس برگشتی از مرکز راهنما · دیشب ۲۲:۱۰، خارج از ساعت کاری · نوبت مشتری حفظ شد'], ['c', 'کد ورود برام نمیاد، لطفاً باهام تماس بگیرید.']] },
    { id: 10, name: 'مهسا رستمی', cust: 'mahsa', cat: 'B1', ch: 'سؤال دستیار', ver: 3, urgent: false, wait: '۱ دقیقه', text: 'دستیار می‌پرسد: اکران «بامداد خمار ۲» با یک‌ماهه؟', phone: '۰۹۰۲ ۴۴۴ ۵۱۶۰', f: ['mine', 'all'], ask: true, idv: 'na',
      msgs: [['c', 'با اشتراک یک‌ماهه می‌تونم اکران آنلاین بامداد خمار ۲ رو ببینم؟'], ['s', '✦ دستیار جواب منتشرشده‌ای نداشت. گفتگو منتقل نشده؛ دستیار فقط یک سؤال از شما دارد و جواب شما را به مشتری می‌دهد.']] },
    { id: 11, name: 'لیلا حسینی', cust: 'leila', cat: 'C1', ch: 'تماس بی‌پاسخ', urgent: false, wait: '۲۵ دقیقه', text: 'تماس بی‌پاسخ · قطع حین مکالمه', phone: '۰۹۳۵ ۸۰۸ ۲۲۴۱', f: ['all', 'un', 'missed'],
      msgs: [['s', 'تماس ورودی ۱۰:۳۰ وصل شد و بعد از ۰۰:۴۰ قطع شد. دلیل استاندارد: قطع حین مکالمه (نه در صف)']] });
  Object.assign(catLabel, { B1: 'B1 اکران', F2: 'F2 مزاحم' });

  const S = window.DESK = { CUST, FLM, ICON, svg, esc, mask, toEn, now, normPhone, outage: false, sub: null, revealed: new Set(), audit: [],
    v1: localStorage.getItem('sheyda-ver') === '1', presence: 0, phone: 0 };
  S.full = () => !S.v1;
  S.custOf = c => CUST[c && c.cust];
  S.phoneOf = c => (c && c.phone) || (S.custOf(c) ? S.custOf(c).phones[0][0] : '');
  S.shown = c => S.revealed.has(c.cust);
  S.vis = c => !(S.v1 && c.ver > 1);
  document.body.classList.toggle('v1', S.v1);

  // ---------- لاگ حسابرسی (R-N03) ----------
  const AUD = [['۱۰:۱۲', 'مینا', 'دیدن شمارهٔ کامل', 'حامد فرهادی'], ['۰۹:۴۰', 'حامد', 'فعال‌سازی دستی · C2 · دلیل: تراکنش موفق', 'نیما صدری']];
  S.log = (what, c) => { S.audit = [[now(), 'شما', what, (S.custOf(c) || c).name], ...S.audit]; renderAudit(); };
  const renderAudit = () => { q('#auditRows').innerHTML = [...S.audit, ...AUD].map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join(''); };
  renderAudit();

  // ---------- هدر گفتگو: هویت و شمارهٔ پوشیده ----------
  const ID_LABEL = { otp: 'تأیید با OTP', login: 'واردشده در اپ', bot: 'OTP در دستیار چت' };
  const idChip = c => c.idv === 'na' ? '<span class="idc na">سؤال داخلی · هویت لازم نیست</span>'
    : c.idv ? `<span class="idc ok" title="هویت تأیید شده؛ اقدام روی حساب باز است">✓ ${ID_LABEL[c.idv]}${c.idAt ? ' · ' + c.idAt : ''}</span>`
    : `<button class="idc" data-idv title="تا تأیید هویت، اقدام روی حساب بسته است. شناسایی با شماره، تأیید هویت نیست.">⚠ هویت تأیید نشده · تأیید</button>`;
  const phoneHtml = c => { const p = S.phoneOf(c); if (!p) return '';
    return S.shown(c) ? `<span class="num">${p}</span>` : `<span class="num">${mask(p)}</span> <button class="reveal" data-reveal title="دیدن شمارهٔ کامل در لاگ حسابرسی ثبت می‌شود">نمایش</button>`; };
  S.renderHead = c => {
    q('#cName').textContent = (S.custOf(c) || c).name;
    q('#idChip').innerHTML = idChip(c);
    const ph = phoneHtml(c);
    q('#cSub').innerHTML = `${esc(c.ch)}${ph ? ' · ' + ph : ''} · ${esc(c.wait)}`;
    q('#propMeta').innerHTML = c.call ? '' : c.urgent ? '<span class="badge bad">فوری</span> هدف پاسخ اول ۵ دقیقه' : 'عادی · هدف پاسخ اول ۱۵ دقیقه';
  };

  // ---------- پرونده ----------
  const lockAct = c => !c.idv || c.idv === 'na';
  const lockSvg = svg(ICON.lock, 12);
  const actBtn = (c, label, kind) => S.outage ? `<button class="btn btn-secondary w-full mt-3" disabled>اقدام روی حساب ممکن نیست · سرویس شیدا قطع است</button>`
    : lockAct(c) ? `<button class="btn btn-secondary w-full mt-3" data-idv title="اول هویت مشتری را تأیید کنید">${lockSvg} ${label} · اول تأیید هویت</button>`
    : `<button class="btn btn-secondary w-full mt-3 ${kind === 'act' ? 'act' : ''}" data-kind="${kind}">${label}</button>`;
  const ST = { gw: ['warn', 'درگاه موفق، فعال نشد'], ok: ['ok', '✓ موفق'], ref: ['info', 'بازگشت وجه در جریان'], done: ['ok', '✓ دستی فعال شد'] };
  const txRows = k => k.tx.length ? `<table class="w-full text-[12px]"><tr class="text-gray-600"><td>کد پیگیری</td><td>مبلغ</td><td>زمان</td><td>وضعیت</td></tr>
    ${k.tx.map(t => { const st = ST[t.st === 'gw' && k.sub.on ? 'done' : t.st]; return `<tr><td class="num py-1">${t.code}</td><td>${t.amt}</td><td>${t.at}</td><td><span class="badge ${st[0]}">${st[1]}</span></td></tr>`; }).join('')}</table>`
    : '<p class="text-[12px] text-gray-600">تراکنشی در ۹۰ روز اخیر نیست.</p>';
  const card = (title, aux, body) => `<section class="card"><div class="card-h"><h3>${title}</h3>${aux ? `<span class="aux">${aux}</span>` : ''}</div>${body}</section>`;
  Object.defineProperties(toolCards, {
    C2: { get: () => { const c = cur, k = S.custOf(c); return k ? card('تراکنش‌ها', 'مرتب برای C2', txRows(k) + actBtn(c, 'فعال‌سازی دستی…', 'act')) : ''; } },
    TV: { get: () => card('دستگاه و پخش', 'مرتب برای TV', `<dl class="kv"><dt>دستگاه</dt><dd>Android TV · Mi Box S</dd><dt>نسخهٔ اپ</dt><dd>۳٫۴٫۱ <span class="badge warn">قدیمی</span></dd>
      <dt>کد خطا</dt><dd>PB-204 · <a class="lnk" href="help-center.html?code=PB-204" target="_blank">مقاله</a></dd><dt>شبکه</dt><dd>وای‌فای · بدون VPN</dd></dl>${actBtn(cur, 'خروج از همهٔ دستگاه‌ها…', 'logout')}`) },
    B4: { get: () => card('اشتراک رایگان اینترنت', '', `<dl class="kv"><dt>ISP تشخیص‌داده</dt><dd>نامشخص</dd><dt>ادعای مشتری</dt><dd>مخابرات FTTH</dd><dt>واجد شرایط</dt><dd><span class="badge ok">✓ بله، ۳ ماه</span></dd></dl>
      <p class="text-[12px] mt-2" style="color:var(--warn-text)">احتمال خطای تشخیص ISP ← ارجاع به بک‌اند</p>${actBtn(cur, 'فعال‌سازی دستی…', 'act')}`) },
    B3: { get: () => card('بررسی کد', '', `<div class="flex gap-2"><input class="sel flex-1" value="${cur.cust === 'parisa' ? 'GIFT-9M4T' : 'GIFT-7Q2K'}" aria-label="کد"><button class="btn btn-secondary btn-sm" data-kind="check">بررسی</button></div>
      <p class="hidden text-[12px] mt-2" data-checked><span class="badge warn">معتبر، اعمال‌نشده</span> قابل اعمال دستی</p>${actBtn(cur, 'اعمال دستی کد…', 'code')}`) },
    C1: { get: () => card('ورود و کد یک‌بارمصرف', '', `<dl class="kv"><dt>کدهای ارسالی</dt><dd>۳ بار · تحویل‌نشده</dd><dt>سامانهٔ پیامک</dt><dd><span class="badge bad">خطای ۴۰۸</span></dd><dt>جایگزین</dt><dd>کد صوتی</dd></dl>
      <button class="btn btn-secondary w-full mt-3" data-kind="voice">ارسال کد صوتی</button>`) },
  });
  Object.assign(order, { C1: ['C1'], B1: [], F2: [] });
  Object.defineProperty(reqByCat, 'C2', { get: () => { const k = S.custOf(cur), t = k && (k.tx.find(x => x.st === 'gw') || k.tx[0]); return [['کد پیگیری تراکنش', t ? t.code : ''], ['مبلغ (تومان)', t ? t.amt : '']]; } });

  const NEXT = {
    act: c => S.custOf(c).sub.on ? ['', 'اشتراک فعال شد. جمع‌بندی و بستن مانده است.'] : lockAct(c) ? ['idv', 'اقدام بعدی: تأیید هویت، بعد فعال‌سازی دستی'] : ['act', 'اقدام بعدی: فعال‌سازی دستی با دلیل'],
    update: () => ['update', 'اقدام بعدی: لینک به‌روزرسانی اپ را بفرستید'], esc: () => ['esc', 'اقدام بعدی: ارجاع به بک‌اند · تشخیص ISP'],
    code: c => lockAct(c) ? ['idv', 'اقدام بعدی: تأیید هویت، بعد اعمال دستی کد'] : ['code', 'اقدام بعدی: اعمال دستی کد'],
    follow: () => ['esc', 'اقدام بعدی: پیگیری از تیم مالی در FLM-1031'], login: () => ['voice', 'اقدام بعدی: کد صوتی یا تماس'],
    callback: () => ['call', 'اقدام بعدی: تماس دوباره با مشتری'], none: () => ['', ''],
  };
  const CTA = { idv: 'تأیید هویت', act: 'فعال‌سازی دستی', update: 'درج لینک در پاسخ', esc: 'باز کردن فلامینگو', code: 'اعمال کد', voice: 'ارسال کد صوتی', call: 'تماس بگیر' };
  const diagHtml = (c, k) => {
    if (S.outage) return `<div class="diag bad"><h3>سرویس شیدا در دسترس نیست <span class="why">· آخرین دریافت ۱۴:۰۲</span></h3>
      <div>پرونده از آخرین دادهٔ ذخیره‌شده است و ممکن است کهنه باشد. گفتگو را ادامه دهید؛ کد پیگیری و مبلغ را دستی ثبت کنید. اقدام روی حساب تا وصل شدن بسته است.</div></div>`;
    const [tone, text, kind] = k.diag, [cta, next] = NEXT[kind](c), done = kind === 'act' && k.sub.on;
    return `<div class="diag ${done ? 'info' : tone === 'warn' ? '' : tone}"><h3>تشخیص از داده‌ها <span class="why">· سیستم، نه AI</span></h3><div>${esc(done ? 'اشتراک دستی فعال شد و در لاگ ثبت شد.' : text)}</div>
      ${next ? `<div class="next flex items-center gap-2"><span class="flex-1">${next}</span>${cta ? `<button class="btn ${cta === 'idv' ? 'btn-secondary' : 'btn-primary'} btn-sm" data-cta="${cta}">${CTA[cta]}</button>` : ''}</div>` : ''}</div>`;
  };
  const acctHtml = c => {
    if (c.accounts && !c.cust) return card(`این شماره به ${fa(c.accounts.length)} حساب وصل است`, '', `<p class="text-[12px] text-gray-600">از مشتری بپرسید اشتراک به نام کیست. سیستم حدس نمی‌زند.</p>
      ${c.accounts.map(key => { const k = CUST[key]; return `<button class="acct" data-acct="${key}"><b>${k.name}</b><span class="block text-[12px] text-gray-600">${k.sub.plan} · ${k.sub.on ? 'فعال' : 'فعال نیست'} · ${k.hist[0][1]}</span></button>`; }).join('')}`);
    if (c.unknown && !c.cust) return card('حسابی با این شماره پیدا نشد', '', `<p class="text-[12px] text-gray-600">با کد پیگیری، ایمیل یا شمارهٔ دیگر پیدا کنید؛ یا مشتری موقت بسازید تا تماس بی‌صاحب نماند.</p>
      <div class="flex gap-2 mt-2"><input class="sel flex-1" id="ukQ" placeholder="کد پیگیری، ایمیل یا شماره" aria-label="جست‌وجوی حساب"><button class="btn btn-secondary btn-sm" id="ukFind">پیدا کن</button></div>
      <p id="ukMsg" class="text-[12px] mt-1" role="status"></p>
      <div class="grid grid-cols-2 gap-2 mt-2"><input class="sel" placeholder="نام (اختیاری)" aria-label="نام"><select class="sel" aria-label="دلیل تماس"><option>دلیل تماس…</option><option>پرداخت</option><option>ورود</option><option>پخش</option></select></div>
      <button class="btn btn-secondary w-full mt-2" id="ukNew">ثبت مشتری موقت</button>`);
    return '';
  };
  const PLAY = {
    C2: ['کد پیگیری را بگیرید، نه شمارهٔ کارت', 'تراکنش را در فهرست پرونده پیدا کنید', 'هویت را با OTP تأیید کنید', 'فعال‌سازی دستی با دلیل', 'اگر تراکنش نبود: ارجاع مالی با کد پیگیری'],
    TV: ['مدل دستگاه و نسخهٔ اپ را ببینید', 'نسخهٔ قدیمی: لینک به‌روزرسانی', 'کیفیت پخش روی «خودکار»', 'حل نشد: ارجاع فنی پخش با کد خطا'],
    B4: ['اپراتور اینترنت را بپرسید', 'تشخیص ISP را در پرونده ببینید', 'تشخیص اشتباه: ارجاع به بک‌اند'],
    B3: ['کد را در ابزار بررسی کنید', 'هویت را تأیید کنید', 'اعمال دستی کد'], C1: ['وضعیت ارسال کد را ببینید', 'کد صوتی پیشنهاد دهید', 'نرسید: ارجاع فنی'],
  };
  const AUTO = { id: { C2: 2, B3: 1 }, act: { C2: 3, B4: 2 }, code: { B3: 2 }, update: { TV: 1 }, esc: { C2: 4, B4: 2, TV: 3 } };
  S.tick = (c, what) => { const cat = q('#cat').value || c.cat, i = (AUTO[what] || {})[cat]; if (i === undefined) return; c.done = new Set([...(c.done || []), cat + i]); if (cur === c) renderPlay(c); };
  const renderPlay = c => { const cat = q('#cat').value || c.cat, st = PLAY[cat];
    q('#fPlay').innerHTML = st && !c.call ? card(`راهنمای قدم‌به‌قدم ${cat}<span class="ver">ن۲</span>`, 'از رویهٔ داخلی پایگاه دانش',
      `<ol>${st.map((t, i) => { const d = (c.done || new Set()).has(cat + i); return `<li class="step ${d ? 'done' : ''}"><input type="checkbox" id="pl${i}" data-pl="${cat + i}" ${d ? 'checked' : ''}><label for="pl${i}"><span>${t}</span></label></li>`; }).join('')}</ol>`) : ''; };

  S.renderFile = c => {
    const k = S.custOf(c), pending = !k;
    q('#fOut').innerHTML = '';
    q('#fDiag').innerHTML = k ? diagHtml(c, k) : '';
    q('#fAcct').innerHTML = acctHtml(c);
    ['#fHead', '#fSub', '#tools', '#fDev', '#fPlay'].forEach(s => q(s).classList.toggle('hidden', pending));
    q('#hist').closest('details').classList.toggle('hidden', pending);
    if (pending) return bindFile();
    q('#pName').textContent = k.name;
    q('#pMeta').textContent = `مشتری از ${k.since} · ${fa(k.dev.length)} دستگاه`;
    q('#pPhones').innerHTML = k.phones.map(([p, t], i) => `<li class="flex items-center gap-2"><span class="num">${S.shown(c) ? p : mask(p)}</span><span class="text-[12px] text-gray-600">${esc(t)}</span><div class="flex-1"></div>
      ${i === 0 ? `<button class="icon-btn" data-callnum title="تماس با این شماره" aria-label="تماس با این شماره">${svg(ICON.call, 15)}</button>` : ''}</li>`).join('')
      + (S.shown(c) ? '' : '<li><button class="reveal" data-reveal>نمایش شمارهٔ کامل · در لاگ ثبت می‌شود</button></li>');
    q('#fSub').innerHTML = S.outage
      ? `<div class="card-h"><h3>اشتراک</h3><span class="badge bad">دادهٔ زنده نیست</span></div><p class="text-[12px] text-gray-600">آخرین دریافت ۱۴:۰۲: ${esc(k.sub.plan)} · ${k.sub.on ? 'فعال' : 'فعال نیست'}</p>
        <div class="grid grid-cols-2 gap-2 mt-2"><input class="sel" placeholder="کد پیگیری (دستی)" aria-label="کد پیگیری دستی"><input class="sel" placeholder="مبلغ (دستی)" aria-label="مبلغ دستی"></div>
        <p class="text-[11px] text-gray-600 mt-1">ثبت دستی با برچسب «اپراتور» به تیکت می‌رود.</p>`
      : `<div class="card-h"><h3>اشتراک</h3><span class="aux">از سرویس شیدا · ۱۰:۵۸</span><span id="subState" class="badge ${k.sub.on ? 'ok' : 'warn'}">${k.sub.on ? '✓ فعال' : '⚠ فعال نیست'}</span></div>
        <dl class="kv"><dt>پلن</dt><dd>${esc(k.sub.plan)}</dd><dt>منبع</dt><dd>${esc(k.sub.src)}</dd><dt>پایان</dt><dd id="subEnd">${esc(k.sub.end)}</dd></dl>`;
    q('#fDev').innerHTML = card('دستگاه‌ها', '', `<ul class="text-[12px] space-y-1">${k.dev.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`);
    renderPlay(c);
    q('#histSum').textContent = `تاریخچهٔ یکپارچه (${fa(k.hist.length)})`;
    q('#hist').innerHTML = k.hist.map(([t, x]) => `<li><span class="text-gray-600">${t}</span> · ${esc(x)}</li>`).join('');
    q('#sendId').textContent = k.cid;
    bindFile();
  };

  const reveal = () => { const c = cur; if (!c.cust || S.shown(c)) return; S.revealed.add(c.cust); S.log('دیدن شمارهٔ کامل', c); S.renderHead(c); S.renderFile(c); toast('شمارهٔ کامل نمایش داده شد و در لاگ حسابرسی ثبت شد'); };
  const doCta = kind => ({
    idv: openId, act: openAct, esc: () => window.showPane('esc'), call: () => window.startOutbound && window.startOutbound(cur),
    update: () => { q('#msg').value = `${(S.custOf(cur) || cur).name.split(' ')[0]} عزیز، لطفاً اپ شیدا را روی تلویزیون از گوگل‌پلی به نسخهٔ ۳٫۶٫۰ به‌روز کنید: sheyda.ir/app`; q('#msg').focus(); S.tick(cur, 'update'); },
    code: () => { S.log('اعمال دستی کد هدیه', cur); S.custOf(cur).sub = { ...S.custOf(cur).sub, on: true, end: '۱۵ دی ۱۴۰۵' }; S.tick(cur, 'code'); S.renderFile(cur); renderPanel(); toast('کد اعمال شد و در لاگ حسابرسی ثبت شد'); },
    voice: () => toast('کد صوتی به شمارهٔ مشتری زنگ زده شد'),
    logout: () => { S.log('خروج از همهٔ دستگاه‌ها', cur); toast('مشتری از همهٔ دستگاه‌ها خارج شد · در لاگ ثبت شد'); },
    check: b => b.closest('section').querySelector('[data-checked]').classList.remove('hidden'),
  }[kind]);
  function bindFile() {
    qa('#pFile [data-reveal]').forEach(b => b.onclick = reveal);
    qa('#pFile [data-idv]').forEach(b => b.onclick = openId);
    qa('#pFile [data-cta]').forEach(b => b.onclick = () => doCta(b.dataset.cta)());
    qa('#pFile [data-kind]:not(.act)').forEach(b => b.onclick = () => { const f = doCta(b.dataset.kind); if (f) f(b); });
    qa('#pFile [data-callnum]').forEach(b => b.onclick = () => doCta('call')());
    qa('#pFile [data-pl]').forEach(b => b.onchange = () => { const s = new Set(cur.done || []); b.checked ? s.add(b.dataset.pl) : s.delete(b.dataset.pl); cur.done = s; renderPlay(cur); bindFile(); });
    qa('#pFile [data-acct]').forEach(b => b.onclick = () => { const c = cur; c.cust = b.dataset.acct; c.name = CUST[c.cust].name; toast(`حساب ${c.name} انتخاب شد`); S.renderHead(c); S.renderFile(c); renderPanel(); renderQueue(); });
    const uk = q('#ukFind'); if (uk) uk.onclick = () => { const v = digits(q('#ukQ').value), hit = Object.keys(CUST).find(key => CUST[key].tx.some(t => digits(t.code) === v) || CUST[key].phones.some(([p]) => normPhone(p) === normPhone(v)));
      if (!hit) { q('#ukMsg').textContent = 'پیدا نشد. با کد پیگیری ۶ رقمی یا شمارهٔ دیگر امتحان کنید.'; return; }
      const c = cur; c.cust = hit; c.name = CUST[hit].name; c.unknown = false; toast(`حساب پیدا شد: ${c.name} (با کد پیگیری)`); S.renderHead(c); S.renderFile(c); renderPanel(); renderQueue(); };
    const un = q('#ukNew'); if (un) un.onclick = () => toast('مشتری موقت ساخته شد؛ بعداً با حساب اصلی ادغام می‌شود');
  }
  const basePanel = window.renderPanel;
  window.renderPanel = () => { basePanel(); renderPlay(cur); bindFile(); };

  // ---------- تأیید هویت (R-O18) ----------
  function openId() { const c = cur; q('#idSend').textContent = `ارسال کد به ${mask(S.phoneOf(c))}`; q('#idOtp').value = ''; q('#idOtp').disabled = true;
    q('#idMsg').className = 'text-[12px] text-gray-600'; q('#idMsg').textContent = 'کد را از مشتری بپرسید. برای حالت خطا ۰۰۰۰۰ را وارد کنید.'; q('#idDlg').showModal(); }
  S.verify = (c, how) => { c.idv = how; c.idAt = now(); S.log('تأیید هویت با OTP', c); S.tick(c, 'id'); if (cur === c) { S.renderHead(c); S.renderFile(c); renderPanel(); bindHead(); } };
  q('#idSend').onclick = () => { q('#idOtp').disabled = false; q('#idOtp').focus(); q('#idMsg').textContent = 'کد ارسال شد · ۲:۰۰ تا انقضا'; };
  q('#idOtp').oninput = e => { const v = toEn(e.target.value); if (v.length !== 5) return;
    if (v === '00000') { q('#idMsg').className = 'text-[12px] text-red-800'; q('#idMsg').textContent = 'کد اشتباه است. یک بار دیگر بپرسید یا کد تازه بفرستید.'; return; }
    q('#idDlg').close(); S.verify(cur, 'otp'); toast('هویت تأیید شد · اقدام روی حساب باز شد'); };
  const baseAct = window.openAct;
  window.openAct = () => { baseAct(); const c = cur; q('#sendOtp').textContent = `ارسال کد به ${mask(S.phoneOf(c))}`;
    if (!lockAct(c)) { otpOk = true; q('#sendOtp').disabled = true; q('#otpMsg').className = 'text-[12px] mt-1 text-green-800'; q('#otpMsg').textContent = `✓ هویت قبلاً تأیید شده (${ID_LABEL[c.idv]}${c.idAt ? ' · ' + c.idAt : ''})`; checkAct(); }
    else q('#sendOtp').disabled = false; };
  q('#otp').addEventListener('input', e => { const v = toEn(e.target.value); if (v.length === 5 && v !== '00000' && lockAct(cur)) { cur.idv = 'otp'; cur.idAt = now(); S.log('تأیید هویت با OTP', cur); S.tick(cur, 'id'); } });
  q('#actDlg').addEventListener('close', () => { const c = cur, k = S.custOf(c); S.renderHead(c); bindHead();
    if (q('#actDlg').returnValue !== 'ok' || !k) return S.renderFile(c);
    k.sub = { ...k.sub, on: true, end: '۱۵ اسفند ۱۴۰۵' }; S.log('فعال‌سازی دستی اشتراک · ' + q('#reason').value, c); S.tick(c, 'act'); S.renderFile(c); renderPanel(); });

  // ---------- مالکیت و قفل (R-O16) ----------
  const take = c => { c.f = [...c.f.filter(x => x !== 'un'), 'mine']; toast('مال شما شد · برای همکاران قفل شد'); renderQueue(); if (cur === c) renderOwn(c); };
  function renderOwn(c) {
    let html = '', off = false;
    if (c.closed) { html = `<div class="own info">این ${c.call ? 'تماس' : 'گفتگو'} بسته شده است.<button data-reopen>باز کردن دوباره</button></div>`; off = true; }
    else if (c.lockedBy) { html = `<div class="own">${svg(ICON.lock)} در دست ${c.lockedBy} از ${c.lockedAt} · برای شما فقط خواندنی است<button data-locknote>یادداشت برای ${c.lockedBy}</button></div>`; off = true; }
    else if (c.f.includes('un')) { html = '<div class="own info">این گفتگو مالک ندارد. با برداشتن، برای بقیه قفل می‌شود.<button data-take>برداشتن</button></div>'; off = true; }
    q('#ownBar').innerHTML = html; q('#composer').classList.toggle('off', off); q('[data-mode="reply"]').disabled = false;
    const b = q('#ownBar button'); if (!b) return;
    b.onclick = () => b.hasAttribute('data-take') ? take(c) : b.hasAttribute('data-reopen') ? (Object.assign(c, { closed: false, f: ['mine', 'all'], wait: 'دوباره باز شد' }), renderQueue(), window.open(c))
      : (q('[data-mode="note"]').click(), q('[data-mode="reply"]').disabled = true, q('#composer').classList.remove('off'), q('#msg').placeholder = `یادداشت برای ${c.lockedBy}؛ مشتری نمی‌بیند`, q('#msg').focus());
  }
  S.lockNow = () => { const c = cur; if (c.call) return toast('روی تماس در جریان قفل معنی ندارد'); c.lockedBy = 'حامد'; c.lockedAt = now(); renderOwn(c); renderQueue(); toast('حامد همین الان این گفتگو را برداشت · برای شما فقط خواندنی شد'); };

  // ---------- صف: آیکون کانال، شمارندهٔ زنده، برداشتن ----------
  window.renderQueue = () => {
    const rank = c => (c.call && !c.closed ? 4 : 0) + (c.urgent ? 2 : 0);
    const list = convs.filter(c => S.vis(c) && c.f.includes(filter) && (!S.sub || c.f.includes(S.sub))).sort((a, b) => rank(b) - rank(a));
    qa('#qTabs [data-f]').forEach(b => { const n = b.querySelector('.count'); if (n) n.textContent = fa(convs.filter(c => S.vis(c) && c.f.includes(b.dataset.f)).length); });
    qa('#qSub [data-sub]').forEach(b => { b.querySelector('.count').textContent = fa(convs.filter(c => S.vis(c) && c.f.includes(b.dataset.sub) && c.f.includes(filter)).length); });
    const ul = q('#queue');
    if (!list.length) { ul.innerHTML = '<li class="p-8 text-center text-gray-600"><b class="block text-ink mb-1">اینجا خالی است</b>کاری در این نما نیست. «بی‌مالک» یا «همه» را ببینید.</li>'; return; }
    ul.innerHTML = list.map(c => { const kind = CH[c.ch] || 'chat';
      return `<li class="relative"><button class="row w-full text-right px-4 py-3 border-b border-gray-100" aria-current="${c === cur}" data-id="${c.id}">
        <div class="flex items-center gap-2"><span class="chq" title="${esc(c.ch)}">${svg(ICON[kind])}</span><b class="truncate">${esc((S.custOf(c) || c).name)}</b><div class="flex-1"></div><span class="text-[12px] ${c.urgent ? 'text-red-800 font-bold' : 'text-gray-600'}">${esc(c.wait)}</span></div>
        <div class="text-gray-700 truncate mt-1 pr-7">${esc(c.text)}</div>
        <div class="flex items-center gap-1.5 mt-1.5 pr-7 text-[11px]">${c.urgent ? '<span class="badge bad">فوری</span>' : ''}${c.cat ? `<span class="badge mute">${esc(catLabel[c.cat] || c.cat)}</span>` : ''}<span class="text-gray-600 truncate">${esc(c.ch)}</span>${c.ver > 1 ? `<span class="ver">ن${fa(c.ver)}</span>` : ''}${c.lockedBy ? `<span class="lockr">${svg(ICON.lock, 11)} ${c.lockedBy}</span>` : ''}</div></button>
        ${c.f.includes('un') && !c.lockedBy ? `<button class="btn btn-secondary btn-sm absolute left-3 bottom-2.5" data-take="${c.id}">برداشتن</button>` : ''}</li>`; }).join('');
    qa('#queue [data-id]').forEach(b => b.onclick = () => window.open(convs.find(c => c.id == b.dataset.id)));
    qa('#queue [data-take]').forEach(b => b.onclick = () => take(convs.find(c => c.id == b.dataset.take)));
  };
  qa('#qTabs [data-f]').forEach(b => b.onclick = () => { filter = b.dataset.f; qa('#qTabs [data-f]').forEach(x => x.setAttribute('aria-selected', x === b)); renderQueue(); });
  qa('#qSub [data-sub]').forEach(b => b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; qa('#qSub [data-sub]').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', String(on)); S.sub = on ? b.dataset.sub : null; renderQueue(); });

  // ---------- جمع‌بندی سه‌فیلدی برای چت و تماس (R-O19، R-T09، R-T10) ----------
  const OUTS = ['حل شد', 'ارجاع به فلامینگو', 'پیگیری لازم', 'نامشخص'];
  const SRC = { sys: 'سیستم', ai: '✦ دستیار', op: 'اپراتور' };
  const src = k => k ? `<span class="src ${k}">${SRC[k]}</span>` : '';
  S.closeWrap = () => { q('#wrap').classList.add('hidden'); q('#composerArea').classList.remove('hidden'); document.body.classList.remove('acw'); q('#resolveBtn').setAttribute('aria-pressed', 'false'); };
  S.openWrap = (c, o = {}) => {
    const hint = S.full() && window.AIHINT ? window.AIHINT(c) : null, k = S.custOf(c);
    const catV = q('#cat').value || (hint ? hint.cat : ''), catS = q('#cat').value ? 'op' : catV ? 'ai' : '';
    const sumV = hint ? hint.sum : '', txs = o.call && k ? k.tx : [];
    const gw = txs.findIndex(t => t.st === 'gw');
    q('#wrap').innerHTML = `
      <div class="flex items-center gap-2 mb-3"><b>جمع‌بندی ${o.call ? 'تماس' : 'گفتگو'}</b><span class="text-[12px] text-gray-600">۳ فیلد اجباری · برای گزارش، ارجاع و یادگیری</span><div class="flex-1"></div>
        ${o.call ? '' : '<button class="btn btn-ghost btn-sm" id="wBack">بازگشت به پاسخ</button>'}</div>
      <div class="grid grid-cols-3 gap-3">
        <label>دسته ${src(catS)}<select id="wCat">${[...q('#cat').options].map(x => `<option value="${x.value}" ${x.value === catV ? 'selected' : ''}>${x.textContent}</option>`).join('')}</select></label>
        <label>نتیجه ${src('op')}<select id="wOut">${OUTS.map(x => `<option>${x}</option>`).join('')}</select></label>
        <label>خلاصهٔ یک‌جمله‌ای ${src(sumV ? 'ai' : '')}<input id="wSum" value="${esc(sumV)}" placeholder="مثلاً: پرداخت موفق بود؛ اشتراک دستی فعال شد"></label>
      </div>
      ${txs.length ? `<fieldset class="mt-3"><legend class="text-[12px] font-bold">تراکنش · از فهرست پرونده، نه از روی صدا ${src('sys')}</legend><div class="grid grid-cols-2 gap-2">
        ${txs.map((t, i) => `<label class="txo"><input type="radio" name="wTx" value="${t.code}" ${i === Math.max(gw, 0) ? 'checked' : ''}><span class="num">${t.code}</span> · ${t.amt} · ${t.at} <span class="badge ${ST[t.st][0]}">${ST[t.st][1]}</span></label>`).join('')}</div></fieldset>` : ''}
      <label id="wWhyL" class="hidden mt-3">دلیل «نامشخص» (اجباری)<input id="wWhy" placeholder="مثلاً: مشتری قبل از توضیح قطع کرد"></label>
      <p id="wErr" class="err mt-2 hidden" role="alert"></p>
      <div class="flex items-center gap-3 mt-3"><button class="btn btn-primary" id="wOk">${o.call ? 'ثبت و آمادهٔ تماس بعدی' : 'ثبت و بستن'}</button>
        <span class="text-[11px] text-gray-600">${o.call ? 'تا ثبت، تماس تازه به شما وصل نمی‌شود.' : 'بعد از بستن، نظرسنجی ۳ سؤالی برای مشتری می‌رود.'}</span></div>`;
    q('#composerArea').classList.add('hidden'); q('#wrap').classList.remove('hidden'); q('#resolveBtn').setAttribute('aria-pressed', 'true');
    document.body.classList.toggle('acw', !!o.call);
    const mark = el => { const t = el.closest('label, fieldset').querySelector('.src'); if (t) t.outerHTML = src('op'); else el.closest('label, fieldset').firstChild.after(document.createRange().createContextualFragment(src('op'))); };
    ['#wCat', '#wOut', '#wSum'].forEach(s => q(s).addEventListener('change', e => mark(e.target), { once: true }));
    qa('#wrap [name="wTx"]').forEach(r => r.addEventListener('change', e => mark(e.target), { once: true }));
    q('#wOut').addEventListener('change', () => q('#wWhyL').classList.toggle('hidden', q('#wOut').value !== 'نامشخص'));
    const back = q('#wBack'); if (back) back.onclick = () => { S.closeWrap(); q('#msg').focus(); };
    q('#wOk').onclick = () => {
      const cat = q('#wCat').value, out = q('#wOut').value, sum = q('#wSum').value.trim(), why = q('#wWhy').value.trim(), err = q('#wErr');
      const fail = m => { err.textContent = m; err.classList.remove('hidden'); };
      if (!cat) return fail('دسته را انتخاب کنید. بدون دسته، گزارش و ارجاع درست کار نمی‌کند.');
      if (sum.length < 6) return fail('خلاصهٔ یک‌جمله‌ای لازم است.');
      if (out === 'نامشخص' && !why) return fail('برای «نامشخص» دلیل لازم است.');
      q('#cat').value = cat;
      Object.assign(c, { closed: true, f: ['all', 'closed'], wait: 'بسته', urgent: false });
      c.msgs.push(['s', `✓ جمع‌بندی ثبت شد · ${catLabel[cat] || cat} · ${out}${why ? ' · ' + why : ''}`]);
      S.closeWrap(); renderThread(); renderQueue(); renderOwn(c);
      q('#resolvedOk').textContent = `${o.call ? 'تماس' : 'گفتگو'} با دستهٔ ${catLabel[cat] || cat} بسته شد.${o.call ? '' : ' نظرسنجی ۳ سؤالی برای مشتری رفت.'}`;
      q('#resolvedOk').classList.remove('hidden');
      document.dispatchEvent(new CustomEvent('wrapdone', { detail: { c, cat, out, call: !!o.call } }));
      if (o.onDone) o.onDone();
    };
    (o.call ? q('#wSum') : q('#wCat')).focus();
  };
  q('#resolveBtn').onclick = () => { const c = cur;
    if (c.closed) return toast('این گفتگو بسته است');
    if (c.call && !c.acw) return toast('اول تماس را قطع کنید؛ جمع‌بندی بعد از قطع باز می‌شود');
    if (!q('#wrap').classList.contains('hidden')) return S.closeWrap();
    S.openWrap(c); };

  // ---------- بعد از باز شدن هر گفتگو ----------
  const bindHead = () => { const r = q('#cSub [data-reveal]'); if (r) r.onclick = reveal; const i = q('#idChip [data-idv]'); if (i) i.onclick = openId; };
  const baseOpen = window.open;
  window.open = c => { baseOpen(c); S.closeWrap(); S.renderHead(c); bindHead(); S.renderFile(c); renderOwn(c); q('#resolvedOk').classList.add('hidden'); };
  q('#fullFile').onclick = () => { go('customers'); if (window.PAGES) window.PAGES.focus(cur.cust); };
  q('#callCust').onclick = () => window.startOutbound && window.startOutbound(cur);

  // ---------- جست‌وجوی سراسری (R-O20) ----------
  const snip = (s, t) => { const i = s.indexOf(t), a = Math.max(0, i - 18); return (a ? '…' : '') + esc(s.slice(a, i)) + `<mark>${esc(t)}</mark>` + esc(s.slice(i + t.length, i + t.length + 26)) + '…'; };
  S.search = raw => {
    const t = raw.trim(); if (!t) return [];
    const d = normPhone(t), low = toEn(t).toLowerCase().replace(/\s/g, ''), res = [];
    Object.entries(CUST).forEach(([key, k]) => {
      if (k.name.includes(t) || (d.length >= 4 && k.phones.some(([p]) => normPhone(p).includes(d)))) res.push({ g: 'مشتری‌ها', key, label: k.name, meta: `${mask(k.phones[0][0])} · ${k.sub.on ? 'اشتراک فعال' : 'اشتراک فعال نیست'}` });
      if (d.length >= 4) k.tx.filter(x => digits(x.code).includes(d)).forEach(x => res.push({ g: 'کد پیگیری', key, label: `${x.code} · ${x.amt} تومان`, meta: k.name }));
    });
    FLM.forEach(([id, key, m]) => { if ((low.length >= 3 && id.toLowerCase().includes(low)) || (d.length >= 3 && digits(id).includes(d))) res.push({ g: 'تیکت‌های فلامینگو', key, label: id, meta: m, pane: 'esc' }); });
    if (t.length >= 2 && !/^[\d\s+\-]+$/.test(toEn(t))) convs.forEach(c => { const m = c.msgs.find(([, x]) => typeof x === 'string' && x.includes(t)); if (m) res.push({ g: 'متن گفتگو', conv: c.id, label: (S.custOf(c) || c).name, meta: snip(m[1], t) }); });
    return res;
  };
  S.openResult = r => { q('#palette').open && q('#palette').close();
    const c = r.conv ? convs.find(x => x.id === r.conv) : convs.find(x => x.cust === r.key && !x.closed) || convs.find(x => x.cust === r.key);
    if (!c) { go('customers'); if (window.PAGES) window.PAGES.focus(r.key); return; }
    go('work'); window.open(c); if (r.pane) window.showPane(r.pane); };
  let hits = [], sel = 0;
  const EX = ['۰۹۱۲۳۴۵۶۷۸۹', '+98 912 345 6789', '۸۴۲۱۹۳', 'FLM-1042', 'صفحه سیاه'];
  const paint = () => {
    const v = q('#palIn').value, box = q('#palRes');
    if (!v.trim()) { box.innerHTML = `<h6>نمونه‌ها: هر شکلی از شماره کار می‌کند</h6>${EX.map(x => `<button data-ex="${esc(x)}"><span>${esc(x)}</span></button>`).join('')}`;
      qa('#palRes [data-ex]').forEach(b => b.onclick = () => { q('#palIn').value = b.dataset.ex; hits = S.search(b.dataset.ex); sel = 0; paint(); q('#palIn').focus(); }); return; }
    if (!hits.length) { box.innerHTML = '<p class="p-4 text-[13px] text-gray-600">چیزی پیدا نشد. شماره را با ۰۹ یا ۹۸+ امتحان کنید، یا بخشی از نام را بنویسید.</p>'; return; }
    let g = ''; box.innerHTML = hits.map((h, i) => (h.g !== g ? `<h6>${(g = h.g)}</h6>` : '') + `<button role="option" aria-selected="${i === sel}" data-i="${i}"><b>${esc(h.label)}</b><span class="m">${h.meta}</span></button>`).join('');
    qa('#palRes [data-i]').forEach(b => b.onclick = () => S.openResult(hits[+b.dataset.i]));
    const on = q('#palRes [aria-selected="true"]'); if (on) on.scrollIntoView({ block: 'nearest' });
  };
  S.openSearch = () => { if (q('#palette').open) return; q('#palIn').value = ''; hits = []; sel = 0; paint(); q('#palette').showModal(); q('#palIn').focus(); };
  q('#palIn').oninput = () => { hits = S.search(q('#palIn').value); sel = 0; paint(); };
  q('#palIn').onkeydown = e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, hits.length - 1); paint(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); paint(); e.preventDefault(); }
    if (e.key === 'Enter' && hits[sel]) { e.preventDefault(); S.openResult(hits[sel]); } };
  q('#palette').addEventListener('click', e => { if (e.target === q('#palette')) q('#palette').close(); });
  q('#searchBtn').onclick = S.openSearch;

  // ---------- منوهای شناور ----------
  const closePops = () => { qa('.pop.on').forEach(p => p.classList.remove('on')); qa('[aria-expanded="true"]').forEach(b => b.setAttribute('aria-expanded', 'false')); };
  const openPop = (menu, anchor, side) => { const was = menu.classList.contains('on'); closePops(); if (was) return;
    menu.classList.add('on'); anchor.setAttribute('aria-expanded', 'true'); const r = anchor.getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight;
    if (side === 'below') { menu.style.top = r.bottom + 6 + 'px'; menu.style.left = Math.max(8, r.right - w) + 'px'; }
    else { menu.style.left = Math.max(8, r.left - w - 8) + 'px'; menu.style.top = Math.max(8, Math.min(r.top, innerHeight - h - 8)) + 'px'; }
    const f = menu.querySelector('button'); if (f) f.focus(); };
  document.addEventListener('click', e => { if (!e.target.closest('.pop, [aria-haspopup]')) closePops(); });
  const item = (label, attrs = '', checked) => `<button role="${checked === undefined ? 'menuitem' : 'menuitemradio'}" ${checked === undefined ? '' : `aria-checked="${checked}"`} ${attrs}>${label}</button>`;

  // وضعیت من: حضور + تلفن (R-O14)
  const PRES = [['در دسترس', 'bg-green-500'], ['استراحت', 'bg-amber-500'], ['آفلاین', 'bg-gray-400']], PHONES = ['آماده', 'خارج از خط'];
  const paintStatus = () => { q('#statusMenu').innerHTML = `<h5>حضور</h5>${PRES.map(([t], i) => item(t, `data-pres="${i}"`, S.presence === i)).join('')}
      <hr><h5>تلفن</h5>${PHONES.map((t, i) => item(t, `data-ph="${i}"`, S.phone === i)).join('')}
      <p>آفلاین کار تازه نمی‌گیرد و کارهای باز به «بی‌مالک» برمی‌گردند. در تماس، تلفن خودکار «در تماس» می‌شود.</p>`;
    qa('#statusMenu [data-pres]').forEach(b => b.onclick = () => { S.presence = +b.dataset.pres; const [t, dot] = PRES[S.presence];
      q('#statusTxt').textContent = t; q('#statusBtn span span').className = `absolute -bottom-0.5 -left-0.5 w-3 h-3 rounded-full ring-2 ring-ink ${dot}`;
      q('#statusBtn').setAttribute('aria-label', `وضعیت من: ${t} · تلفن: ${PHONES[S.phone]}`); closePops();
      toast(S.presence === 2 ? 'آفلاین شدید؛ کارهای باز به «بی‌مالک» برگشتند. پیگیری‌ها مال شما می‌مانند.' : `وضعیت: ${t}`); });
    qa('#statusMenu [data-ph]').forEach(b => b.onclick = () => { S.phone = +b.dataset.ph; closePops(); q('#statusBtn').setAttribute('aria-label', `وضعیت من: ${PRES[S.presence][0]} · تلفن: ${PHONES[S.phone]}`);
      toast(S.phone ? 'تلفن خارج از خط شد؛ فقط چت می‌گیرید' : 'تلفن آماده است'); }); };
  q('#statusBtn').setAttribute('aria-haspopup', 'menu');
  q('#statusBtn').onclick = e => { e.stopPropagation(); paintStatus(); openPop(q('#statusMenu'), q('#statusBtn')); };

  // «+ جدید»: تماس خروجی یا پیام (R-T13)
  let newKind = 'call';
  q('#newMenu').innerHTML = item(`${svg(ICON.out, 15)} تماس خروجی`, 'data-new="call"') + item(`${svg(ICON.msg, 15)} پیام به مشتری (پیامک)`, 'data-new="msg"');
  q('#newBtn').onclick = e => { e.stopPropagation(); openPop(q('#newMenu'), q('#newBtn'), 'below'); };
  qa('#newMenu [data-new]').forEach(b => b.onclick = () => { closePops(); newKind = b.dataset.new;
    q('#newTitle').textContent = newKind === 'call' ? 'تماس خروجی' : 'پیام به مشتری'; q('#newOk').textContent = newKind === 'call' ? 'تماس بگیر' : 'بفرست';
    q('#newMsgWrap').classList.toggle('hidden', newKind === 'call'); q('#newWho').value = ''; q('#newMsg').value = ''; q('#newHint').textContent = 'شماره به هر شکل یا بخشی از نام.'; q('#newDlg').showModal(); q('#newWho').focus(); });
  const whoHit = () => S.search(q('#newWho').value).find(h => h.g === 'مشتری‌ها');
  q('#newWho').oninput = () => { const v = q('#newWho').value.trim(), h = whoHit();
    q('#newHint').textContent = !v ? 'شماره به هر شکل یا بخشی از نام.' : h ? `پیدا شد: ${h.label} · ${h.meta}` : digits(v).length >= 10 ? 'مشتری پیدا نشد؛ با شمارهٔ تازه کار می‌کنید.' : 'هنوز پیدا نشد…'; };
  q('#newForm').addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'cancel') return;
    const v = q('#newWho').value.trim(), h = whoHit();
    if (!h && digits(v).length < 10) { e.preventDefault(); q('#newHint').textContent = 'یک مشتری پیدا کنید یا شمارهٔ کامل بنویسید.'; return; }
    const target = h ? { cust: h.key, name: CUST[h.key].name, phone: CUST[h.key].phones[0][0] } : { name: 'شمارهٔ تازه', phone: fa(digits(v).replace(/^(\d{4})(\d{3})(\d+)$/, '$1 $2 $3')), unknown: true };
    if (newKind === 'call') return setTimeout(() => window.startOutbound && window.startOutbound(target));
    const c = { id: Date.now(), ...target, cat: '', ch: 'پیام خروجی', urgent: false, wait: 'همین الان', text: q('#newMsg').value.trim() || 'پیام خروجی', f: ['mine', 'all'], msgs: [['a', q('#newMsg').value.trim() || '(پیام خالی)'], ['s', 'پیامک فرستاده شد · جواب مشتری در همین گفتگو می‌آید']] };
    convs.unshift(c); setTimeout(() => { go('work'); window.open(c); toast('پیام فرستاده شد'); }); });

  // دمو و نمای نسخه
  S.setVer = v1 => { S.v1 = v1; localStorage.setItem('sheyda-ver', v1 ? '1' : 'all'); document.body.classList.toggle('v1', v1);
    if (v1 && cur && !S.vis(cur)) cur = convs.find(c => S.vis(c) && c.f.includes('mine'));
    renderQueue(); if (cur) window.open(cur); if (v1 && q('#reports').classList.contains('on')) go('work');
    toast(v1 ? 'نمای نسخهٔ ۱ (۱۸ آذر): قابلیت‌های ن۲ تا ن۴ پنهان شدند' : 'نمای کامل: همهٔ نسخه‌ها با برچسب'); };
  const paintDemo = () => { q('#demoMenu').innerHTML = `<h5>نمای نسخه</h5>${item('نسخهٔ ۱ · واقعیت ۱۸ آذر', 'data-ver1="1"', S.v1)}${item('کامل · همهٔ نسخه‌ها با برچسب', 'data-ver1="0"', !S.v1)}
      <hr><h5>تماس ورودی</h5>${item('یک حساب · رضا کریمی', 'data-ring="known"')}${item('یک شماره، دو حساب', 'data-ring="multi"')}${item('شمارهٔ ناشناس', 'data-ring="unknown"')}
      <hr><h5>حالت‌های لبه</h5>${item('قطعی سرویس شیدا', 'data-demo="outage"', S.outage)}${item('همکار هم‌زمان همین گفتگو را برداشت', 'data-demo="lock"')}${item('دادهٔ داشبورد کهنه شود', 'data-demo="stale"', !!(window.PAGES && window.PAGES.stale))}
      <hr><h5>صفحه‌های دیگر</h5>${item('مرکز راهنمای مشتری ↗', 'data-href="help-center.html"')}${item('پایگاه دانش ↗', 'data-href="knowledge.html"')}`;
    qa('#demoMenu [data-ver1]').forEach(b => b.onclick = () => { closePops(); S.setVer(b.dataset.ver1 === '1'); });
    qa('#demoMenu [data-ring]').forEach(b => b.onclick = () => { closePops(); window.startIncoming(b.dataset.ring); });
    qa('#demoMenu [data-href]').forEach(b => b.onclick = () => { location.href = b.dataset.href; });
    qa('#demoMenu [data-demo]').forEach(b => b.onclick = () => { closePops(); const d = b.dataset.demo;
      if (d === 'outage') { S.outage = !S.outage; go('work'); window.open(cur); toast(S.outage ? 'سرویس شیدا قطع شد: پرونده از آخرین داده، اقدام حساب بسته، ثبت دستی باز' : 'سرویس شیدا وصل شد'); }
      if (d === 'lock') { go('work'); S.lockNow(); }
      if (d === 'stale' && window.PAGES) { window.PAGES.setStale(!window.PAGES.stale); go('lead'); } }); };
  q('#demoBtn').onclick = e => { e.stopPropagation(); paintDemo(); openPop(q('#demoMenu'), q('#demoBtn')); };

  // ---------- میانبرها (R-N07) ----------
  const KEYS = [['⌘K یا /', 'جست‌وجوی سراسری'], ['R', 'پاسخ به مشتری'], ['N', 'یادداشت داخلی'], ['⌘↵', 'ارسال'], ['Tab', 'استفاده از پیش‌نویس دستیار'], ['Esc', 'رد پیش‌نویس («کمک نکرد»)'], ['⌘⇧H', 'قطع تماس'], ['?', 'همین فهرست']];
  q('#keysTbl').innerHTML = KEYS.map(([k, t]) => `<tr><td style="width:110px">${k.split(' یا ').map(x => `<kbd class="k">${x}</kbd>`).join(' یا ')}</td><td>${t}</td></tr>`).join('');
  const typing = e => /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable;
  document.addEventListener('keydown', e => {
    const mod = e.metaKey || e.ctrlKey;
    if (mod && e.code === 'KeyK') { e.preventDefault(); return S.openSearch(); }
    if (mod && e.key === 'Enter' && e.target.id === 'msg') { e.preventDefault(); return q('#sendBtn').click(); }
    if (typing(e) || q('dialog[open]') || mod || e.altKey) return;
    if (e.code === 'Slash' && !e.shiftKey) { e.preventDefault(); return S.openSearch(); }
    if (e.code === 'Slash' && e.shiftKey) { e.preventDefault(); return q('#keysDlg').showModal(); }
    if (e.code === 'KeyR' || e.code === 'KeyN') { if (!q('#work').classList.contains('on')) return; e.preventDefault(); q(`[data-mode="${e.code === 'KeyR' ? 'reply' : 'note'}"]`).click(); q('#msg').focus(); }
  });

  renderQueue(); window.open(cur);
})();
