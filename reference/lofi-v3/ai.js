// دستیار AI در میز کار (ن۳) — هر پیشنهاد سر جای کارش:
// پیش‌نویس کم‌رنگ داخل جعبهٔ پاسخ (R-A01)، دستهٔ پیشنهادی کنار دسته (R-A02)، خلاصهٔ سنجاق‌شده بالای گفتگو (R-A03)،
// هرگز ارسال خودکار و سکوت بعد از ۳ رد (R-A04)، «استفاده / ویرایش / کمک نکرد» (R-A05)، «سؤال دستیار» (R-A06)، تب کوچک‌شدهٔ دستیار (R-A07)
(() => {
  const KB = window.SHEYDA_KB, D = window.DESK, esc = D.esc;
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const CONF = { high: 'بالا', mid: 'متوسط' };
  const STB = { live: ['ok', 'منتشرشده'], shadow: ['info', 'آزمایشی · فقط به اپراتور'], conflict: ['warn', 'تناقض باز'], tool: ['mute', 'ابزار'], ticket: ['mute', 'تیکت'] };
  const on = c => D.custOf(c) && D.custOf(c).sub.on;
  const first = c => (D.custOf(c) || c).name.split(' ')[0];
  const AI = {
    maryam: { cat: 'C2', conf: 'high', sum: 'مشتری ۲۸۹ هزار تومان پرداخت کرده (کد ۸۴۲۱۹۳) ولی اشتراکش فعال نشده.',
      draft: c => on(c) ? `${first(c)} عزیز، اشتراک شما فعال شد و تا ۱۵ اسفند ۱۴۰۵ معتبر است. همین الان می‌توانید تماشا کنید.`
        : `${first(c)} عزیز، پرداخت شما با کد ۸۴۲۱۹۳ موفق بوده ولی اشتراک فعال نشده. بعد از تأیید هویت با کد پیامکی، همین الان فعالش می‌کنم.`,
      wsum: c => on(c) ? 'پرداخت موفق بود ولی اشتراک فعال نشده بود؛ بعد از تأیید هویت دستی فعال شد.' : 'پرداخت موفق، اشتراک فعال نشده؛ فعال‌سازی دستی مانده است.',
      srcs: [['اگر پرداخت ناموفق بود یا اشتراکم فعال نشد، چیکار کنم؟', 'live'], ['ابزار تراکنش: درگاه موفق، فعال‌سازی ناموفق', 'tool']], tool: 'بررسی تراکنش ۸۴۲۱۹۳ ← درگاه موفق، فعال‌سازی ناموفق' },
    ali: { cat: 'TV', conf: 'mid', sum: 'ورود از QR تلویزیون. Mi Box S، اپ ۳٫۴٫۱ (قدیمی)، خطای PB-204: صفحه سیاه با صدا.',
      draft: c => `${first(c)} عزیز، نسخهٔ اپ شیدا روی تلویزیون شما قدیمی است. لطفاً از گوگل‌پلی آن را به ۳٫۶٫۰ به‌روز کنید و کیفیت پخش را روی «خودکار» بگذارید.`,
      wsum: () => 'صفحه سیاه با صدا روی Mi Box S به‌خاطر اپ قدیمی؛ راهنمای به‌روزرسانی فرستاده شد.',
      srcs: [['روی تلویزیون صفحه سیاه میشه ولی صدا هست', 'shadow'], ['کد خطای PB-204', 'live']], tool: 'نسخهٔ اپ قدیمی است؛ اول به‌روزرسانی' },
    sara: { cat: 'B4', conf: 'low', why: 'دربارهٔ رایگان بودن اینترنت مخابرات در پایگاه دانش تناقض باز است',
      sum: 'مشتری اینترنت مخابرات FTTH دارد و انتظار تماشای رایگان دارد؛ تشخیص ISP ناموفق بوده.', wsum: () => 'تشخیص ISP ناموفق؛ به بک‌اند ارجاع شد.',
      srcs: [['چطور با اینترنت ایرانسل، مخابرات یا مبین‌نت رایگان تماشا کنم؟', 'conflict']], tool: 'تشخیص ISP: نامشخص ← ارجاع بک‌اند' },
    negar: { cat: 'B3', conf: 'high', sum: 'کد هدیهٔ GIFT-7Q2K «نامعتبر» نشان داده شده.',
      draft: c => on(c) ? `${first(c)} عزیز، کد هدیهٔ شما اعمال شد و اشتراک یک‌ماهه فعال است.` : `${first(c)} عزیز، کد شما معتبر است ولی روی حساب اعمال نشده بود. بعد از تأیید هویت، همین الان اعمالش می‌کنم.`,
      wsum: c => on(c) ? 'کد هدیهٔ معتبر اعمال نشده بود؛ دستی اعمال شد.' : 'کد هدیه معتبر ولی اعمال‌نشده؛ اعمال دستی مانده است.',
      srcs: [['کد تخفیف یا هدیه‌ام کار نمی‌کند', 'live'], ['ابزار بررسی کد', 'tool']], tool: 'بررسی کد GIFT-7Q2K ← معتبر ولی اعمال‌نشده' },
    hossein: { cat: 'C2', conf: 'mid', sum: 'منتظر جواب مالی در FLM-1031 (بازگشت وجه)؛ قول پاسخ امروز ۱۴:۰۰.',
      draft: c => `${first(c)} عزیز، درخواست بازگشت وجه شما در تیم مالی در حال بررسی است. تا ساعت ۱۴ امروز نتیجه را خبر می‌دهیم.`,
      wsum: () => 'پیگیری بازگشت وجه FLM-1031؛ به مشتری خبر داده شد.', srcs: [['FLM-1031 · یادداشت تیم مالی', 'ticket']], tool: 'باز کردن FLM-1031 در تب فلامینگو' },
    parisa: { cat: 'B3', conf: 'high', sum: 'کد هدیهٔ GIFT-9M4T «نامعتبر» نشان داده شده.',
      draft: c => on(c) ? `${first(c)} عزیز، کد هدیهٔ شما اعمال شد و اشتراک فعال است.` : `${first(c)} عزیز، کد شما معتبر است ولی اعمال نشده بود. الان اعمالش می‌کنم.`,
      wsum: c => on(c) ? 'کد هدیه‌ای که دستیار چت نمی‌توانست اعمال کند، دستی اعمال شد.' : 'کد هدیه معتبر ولی اعمال‌نشده؛ اعمال دستی مانده است.',
      srcs: [['کد تخفیف یا هدیه‌ام کار نمی‌کند', 'live'], ['ابزار بررسی کد', 'tool']], tool: 'بررسی کد GIFT-9M4T ← معتبر ولی اعمال‌نشده' },
    kamran: { cat: 'C1', conf: 'mid', sum: 'کد ورود نمی‌رسد؛ سه کد دیشب تحویل نشده. درخواست تماس برگشتی داده است.',
      draft: c => `${first(c)} عزیز، یک کد صوتی به شمارهٔ شما زنگ می‌زند؛ کد را از تماس بشنوید و وارد کنید.`, wsum: () => 'کد پیامکی نمی‌رسید؛ با کد صوتی وارد شد.',
      srcs: [['کد ورود به دستم نمی‌رسد', 'live']], tool: 'ارسال کد صوتی' },
    mahsa: { cat: 'B1', ask: true, sum: 'مشتری می‌پرسد با اشتراک یک‌ماهه اکران آنلاین «بامداد خمار ۲» را می‌تواند ببیند یا نه.',
      wsum: () => 'به سؤال دستیار دربارهٔ اکران جواب داده شد.', srcs: [['جواب منتشرشده‌ای نیست', 'conflict']], tool: '—' },
  };
  // کلید خاموش «کیفیت دستیار» (R-K10): همهٔ کمک‌های دستیار در میز کار کنار می‌رود
  const aiOff = () => localStorage.getItem('sheyda-ai-off') === '1', aiOn = () => D.full() && !aiOff();
  window.AIOFF = aiOff;
  window.AIHINT = c => { if (aiOff()) return null; const a = AI[c.cust]; return a ? { cat: a.cat, sum: a.wsum(c) } : null; };

  // ---------- گفتگوی تحویلی از ربات (ن۳) ----------
  convs.splice(2, 0, { id: 7, name: 'پریسا نوری', cust: 'parisa', cat: 'B3', ch: 'چت · از دستیار', ver: 3, urgent: false, wait: '۳ دقیقه', text: 'دستیار حل نکرد: کد هدیه', phone: '۰۹۱۲ ۶۶۶ ۱۰۱۰', f: ['all', 'un'], idv: 'bot',
    bot: 'مشتری کد GIFT-9M4T را زده و «نامعتبر» گرفته. هویت با OTP در ربات تأیید شد. دستیار کد را بررسی کرد: معتبر ولی اعمال‌نشده؛ اعمال کد اقدام روی حساب است و در اختیار دستیار نیست.',
    msgs: [['c', 'کد هدیه رو زدم نوشت نامعتبر'], ['s', '✦ دستیار: کد معتبر است ولی اعمال نشده. تحویل به پشتیبان با خلاصه']] });

  // ---------- تب «دستیار»: فقط پرسیدن، منبع‌ها، ابزار؛ در تماس، پیشنهاد زنده ----------
  const tab = Object.assign(document.createElement('button'), { className: 'ptab', innerHTML: 'دستیار <span class="count ai hidden" id="aiCount"></span>' });
  Object.assign(tab.dataset, { p: 'ai', ver: '3' }); tab.setAttribute('role', 'tab'); tab.setAttribute('aria-selected', 'false');
  q('#pTabs').append(tab);
  const pane = Object.assign(document.createElement('div'), { id: 'pAi', className: 'scroll flex-1 p-4 space-y-3 hidden' });
  q('#pEsc').after(pane);
  let shown = 'file';
  window.showPane = p => { if (p === 'ai' && !D.full()) p = 'file'; shown = p;
    qa('.ptab').forEach(x => x.setAttribute('aria-selected', String(x.dataset.p === p)));
    q('#pAi').classList.toggle('hidden', p !== 'ai'); q('#pFile').classList.toggle('hidden', p !== 'file'); q('#pEsc').classList.toggle('hidden', p !== 'esc');
    if (p === 'ai') q('#aiCount').classList.add('hidden'); };
  window.paneShown = () => shown;
  qa('.ptab').forEach(b => b.onclick = () => window.showPane(b.dataset.p));
  const liveQA = () => KB.topics.flatMap(t => t.qa.filter(x => x.status === 'live').map(x => ({ ...x, topic: t.title })));
  function renderTab() {
    const c = cur; if (c.call) return;
    if (aiOff()) { pane.innerHTML = '<section class="card"><div class="card-h"><h3>✦ دستیار خاموش است</h3></div><p class="text-[12px]">مالک دانش یا مسئول تیم با کلید خاموش فوری خاموشش کرده. خلاصه، پیش‌نویس و پیشنهاد نمی‌آید؛ مشتری‌ها هم مستقیم به پشتیبان وصل می‌شوند.</p><a class="lnk text-[12px] mt-2 inline-block" href="knowledge.html#autonomy">کیفیت دستیار</a></section>'; return; }
    const a = AI[c.cust];
    pane.innerHTML = `
      <form class="card" id="aiAsk"><div class="card-h"><h3>✦ از دستیار بپرس</h3><span class="aux">فقط از دانش منتشرشده</span></div>
        <div class="flex gap-2"><input id="aiQ" class="sel flex-1" placeholder="مثلاً سقف دستگاه هم‌زمان چنده؟" aria-label="سؤال از دستیار"><button class="btn btn-secondary btn-sm">بپرس</button></div>
        <div id="aiAns" class="text-[12px] mt-2" style="color:var(--ai-muted)" aria-live="polite"></div></form>
      ${a ? `<section class="card"><div class="card-h"><h3>منبع‌های پیشنهاد این گفتگو</h3></div><ul class="text-[12px] space-y-1.5">${a.srcs.map(([t, s]) => `<li class="flex items-start gap-2"><span class="badge ${STB[s][0]}">${STB[s][1]}</span><span>${esc(t)}</span></li>`).join('')}</ul></section>
      <section class="card"><div class="card-h"><h3>ابزار پیشنهادی</h3></div><p class="text-[12px]">${esc(a.tool)}</p><button class="btn btn-secondary btn-sm mt-2" data-open-file>باز کردن در پرونده</button></section>`
        : '<p class="text-[12px] text-gray-600">برای این گفتگو پیشنهادی نیست.</p>'}
      <p class="text-[11px] leading-6" style="color:var(--ai-muted)">پیشنهادها هرگز خودکار فرستاده نمی‌شوند. «استفاده، ویرایش، کمک نکرد» نشانهٔ کیفیت از طرف شماست، نه رأی مشتری. سه «کمک نکرد» پشت‌سرهم، دستیار را در همان گفتگو ساکت می‌کند.</p>`;
    const f = q('[data-open-file]'); if (f) f.onclick = () => window.showPane(a.tool.includes('FLM') ? 'esc' : 'file');
    q('#aiAsk').onsubmit = e => { e.preventDefault(); const v = q('#aiQ').value.trim(); if (!v) return;
      const w = v.split(/\s+/).filter(k => k.length > 1);
      const hit = liveQA().map(x => ({ x, s: w.filter(k => x.q.includes(k)).length * 2 + w.filter(k => x.a.includes(k)).length })).sort((m, n) => n.s - m.s)[0];
      q('#aiAns').innerHTML = hit && hit.s ? `${esc(hit.x.a)}<span class="block mt-1">منبع: ${esc(hit.x.q)}</span>` : 'در دانش منتشرشده نیست. جواب شما بعد از بستن گفتگو، به‌شکل «آزمایشی» یاد گرفته می‌شود.'; };
  }

  // ---------- پیش‌نویس کم‌رنگ داخل جعبهٔ پاسخ ----------
  const msg = q('#msg'), row = q('#aiRow'), slim = q('#aiSlim');
  const st = c => c.ai || (c.ai = { rejects: 0 });
  const draftOf = c => { const a = AI[c.cust]; return a && a.draft && a.conf !== 'low' ? a.draft(c) : ''; };
  const basePh = () => mode === 'note' ? 'یادداشت داخلی؛ مشتری نمی‌بیند' : cur.ask ? 'جواب شما به دستیار؛ دستیار همین را به مشتری می‌دهد' : 'پاسخ را بنویسید… # پاسخ آماده';
  function renderGhost() {
    const c = cur, a = AI[c.cust], s = st(c), d = draftOf(c);
    msg.classList.remove('ghost'); if (!c.call) msg.placeholder = basePh(); row.classList.remove('on'); slim.classList.remove('on'); row.innerHTML = ''; slim.innerHTML = '';
    if (!aiOn() || c.call || c.closed || mode === 'note' || !a || q('#composer').classList.contains('off')) return;
    const put = h => { row.innerHTML = h; row.classList.add('on'); bindRow(); };
    if (a.ask) return put('<b>✦ سؤال دستیار</b><span>گفتگو منتقل نشده. جواب شما مستقیم به مشتری می‌رسد و برای یادگیری ثبت می‌شود.</span>');
    if (s.silent) return put('<b>✦</b><span>دستیار در این گفتگو ساکت شد (۳ «کمک نکرد» پشت‌سرهم).</span><div class="flex-1"></div><button class="k" data-ai="wake">روشن کن</button>');
    if (a.conf === 'low') return put(`<span class="warn">⚠ دستیار مطمئن نیست: ${esc(a.why)}. پیش‌نویس نمی‌دهد؛ منبع را در تب «دستیار» ببینید.</span>`);
    if (!d) return;
    if (s.dismissed || s.used) { if (!s.used) { slim.innerHTML = `✦ پیش‌نویس رد شد (${fa(s.rejects)} از ۳) · <button class="lnk" data-ai="back">دوباره نشان بده</button>`; slim.classList.add('on'); bindRow(); } return; }
    if (msg.value.trim()) { slim.innerHTML = '✦ پیش‌نویس دستیار آماده است · <button class="lnk" data-ai="use">جایگزین کن</button>'; slim.classList.add('on'); bindRow(); return; }
    msg.placeholder = d; msg.classList.add('ghost');
    put(`<b>✦ پیش‌نویس دستیار</b><span>· منبع: ${esc(a.srcs[0][0])}</span><span>· اطمینان ${CONF[a.conf]}</span><div class="flex-1"></div>
      <button class="k" data-ai="use">استفاده <kbd>Tab</kbd></button><button class="k" data-ai="edit">ویرایش</button><button class="k" data-ai="no">کمک نکرد <kbd>Esc</kbd></button>`);
  }
  const act = k => { const c = cur, s = st(c), d = draftOf(c);
    if (k === 'use' || k === 'edit') { msg.value = d; s.used = d; s.how = k; s.rejects = 0; msg.focus(); msg.setSelectionRange(d.length, d.length); }
    if (k === 'no') { s.rejects += 1; s.dismissed = true; if (s.rejects >= 3) s.silent = true; toast(s.silent ? '✦ دستیار در این گفتگو ساکت شد' : 'ثبت شد: «کمک نکرد» · ورودی دروازهٔ کیفیت'); }
    if (k === 'wake') Object.assign(s, { silent: false, rejects: 0, dismissed: false });
    if (k === 'back') s.dismissed = false;
    renderGhost(); };
  function bindRow() { qa('#aiRow [data-ai], #aiSlim [data-ai]').forEach(b => b.onclick = () => act(b.dataset.ai)); }
  msg.addEventListener('input', () => { const s = st(cur); if (s.used && !msg.value.trim()) s.used = null; renderGhost(); });
  msg.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey && msg.classList.contains('ghost') && !msg.value) { e.preventDefault(); act('use'); }
    if (e.key === 'Escape' && msg.classList.contains('ghost')) { e.preventDefault(); act('no'); } });
  qa('[data-mode]').forEach(b => b.addEventListener('click', renderGhost));
  const draftBtn = Object.assign(document.createElement('button'), { className: 'btn btn-ghost btn-sm', innerHTML: '<span class="ai-k">✦</span> پیش‌نویس', title: 'پیش‌نویس دستیار را دوباره نشان بده' });
  draftBtn.dataset.ver = '3';
  draftBtn.onclick = () => { const s = st(cur); Object.assign(s, { silent: false, dismissed: false, used: null }); if (!msg.value.trim()) renderGhost(); else act('use'); };
  q('#macroBtn').before(draftBtn);

  // ارسال: پیشنهاد هرگز خودکار نمی‌رود؛ نشانهٔ کیفیت از روی کار اپراتور ثبت می‌شود
  const baseSend = q('#sendBtn').onclick;
  q('#sendBtn').onclick = () => { const c = cur, s = st(c), text = msg.value.trim(); if (!text) return;
    const signal = s.used ? (text === s.used ? 'استفاده بدون ویرایش' : 'استفاده با ویرایش') : '';
    baseSend();
    if (signal) { toast(`✦ نشانهٔ کیفیت ثبت شد: ${signal}`); s.used = null; s.dismissed = true; }
    if (c.ask && mode === 'reply') { c.msgs.push(['s', '✦ دستیار جواب شما را به مشتری داد · گفتگو منتقل نشد · جواب برای یادگیری ثبت شد (اول «آزمایشی»)']);
      Object.assign(c, { closed: true, f: ['all', 'closed'], wait: 'جواب داده شد' }); renderQueue(); window.open(c); }
    renderGhost(); };

  // ---------- دستهٔ پیشنهادی کنار انتخاب دسته (ن۲) ----------
  const catBtn = q('#catAi');
  const renderCat = () => { const c = cur, a = AI[c.cust], show = aiOn() && a && !c.call && !c.closed && !q('#cat').value;
    catBtn.classList.toggle('hidden', !show); if (show) catBtn.innerHTML = `✦ ${a.cat} · اعمال`; };
  catBtn.onclick = () => { q('#cat').value = AI[cur.cust].cat; q('#cat').dispatchEvent(new Event('change')); toast('دستهٔ پیشنهادی اعمال شد · منبع: متن مشتری'); };
  q('#cat').addEventListener('change', renderCat);

  // ---------- خلاصه و تحویل ربات، سنجاق بالای گفتگو (ن۳) ----------
  const baseThread = window.renderThread;
  window.renderThread = () => { baseThread(); const c = cur, a = AI[c.cust];
    if (!aiOn() || c.call || !a || a.ask) return;
    const pin = document.createElement('div'); pin.className = 'pin' + (c.pinMin ? ' min' : '');
    pin.innerHTML = `<h4>✦ ${c.bot ? 'تحویل از دستیار چت' : 'خلاصهٔ گفتگو'}<span class="ver">ن۳</span><button class="x" data-pin>${c.pinMin ? 'باز کردن' : 'جمع کردن'}</button></h4>
      <div class="body text-[12.5px]">${esc(c.bot || a.sum)}${c.bot ? '<span class="block text-[11.5px] mt-1" style="color:var(--ai-muted)">مشتری لازم نیست چیزی را تکرار کند.</span>' : ''}</div>`;
    q('#thread').prepend(pin); pin.querySelector('[data-pin]').onclick = () => { c.pinMin = !c.pinMin; window.renderThread(); }; };

  // یادگیری بعد از جمع‌بندی (L1، L4، L7، L8)
  document.addEventListener('wrapdone', e => { if (!aiOn()) return; const sensitive = ['C2', 'B3'].includes(e.detail.cat);
    q('#resolvedOk').textContent += sensitive ? ' ✦ دستیار متن جواب را برداشت (نه اقدام روی حساب)؛ دستهٔ حساس است و بعد از تأیید مالک دانش منتشر می‌شود.'
      : ' ✦ دستیار جواب را برداشت؛ اول «آزمایشی» است (فقط پیشنهاد به اپراتور) و بعد از ۱۰ استفادهٔ موفق خودکار به ربات می‌رسد.'; });

  const baseOpen = window.open;
  window.open = c => { baseOpen(c); renderTab(); renderGhost(); renderCat(); if (!D.full() && shown === 'ai') window.showPane('file'); };
  window.renderGhost = renderGhost;
  renderQueue(); window.open(cur); window.showPane('file');
})();
