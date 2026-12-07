// تماس در میز کار: زنگ (سه حالت شناسایی R-Q06)، داک پایدار با نشانگر ضبط (R-T12)، متن زنده در رشتهٔ وسط (R-T11)،
// بعد از قطع فقط زمان کار بعد از تماس و «برو به فرم» (R-T08)، جمع‌بندی با یک دکمهٔ اصلی و تراکنش از فهرست (R-T09، R-T10)، تماس خروجی (R-T13)
(() => {
  const D = window.DESK, esc = D.esc;
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const mmss = s => fa(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'));

  document.body.insertAdjacentHTML('beforeend', `
    <div id="ring" role="alertdialog" aria-live="assertive" aria-labelledby="rWho">
      <div id="rLine" class="ai-muted" style="color:#a49bb6"></div>
      <div id="rWho" style="font-size:16px;font-weight:800;margin:4px 0"></div>
      <div id="rMeta" style="font-size:12px;color:#c9c2d8"></div>
      <div id="rNote" style="font-size:12px;color:#fbbf24;margin-top:4px"></div>
      <div style="display:flex;gap:8px;margin-top:12px"><button class="acc" id="accept">پاسخ</button><button class="dec" id="decline">رد</button></div>
    </div>
    <div id="dock" role="region" aria-label="تماس">
      <span class="live-dot" aria-hidden="true"></span>
      <div class="who"><b id="dWho"></b><small id="dState">در تماس</small></div>
      <span class="rec" data-ver="2" title="ضبط با اعلام به مشتری؛ نگهداری و دسترسی نقش‌محور">● ضبط روشن · اعلام شد</span>
      <span class="t" id="dT">۰۰:۰۰</span>
      <span class="ctl" style="display:flex;gap:6px">
        <span class="incall" style="display:contents"><button aria-pressed="false" class="tg">بی‌صدا</button><button aria-pressed="false" class="tg">نگه داشتن</button><button>انتقال</button><button>صفحه‌کلید</button>
          <button id="dGo">برو به تماس</button><button class="end" id="dEnd" title="قطع تماس (⌘⇧H)">قطع</button></span>
        <button class="acwOnly" id="dForm">برو به فرم جمع‌بندی</button></span>
      <button id="dMin" aria-label="کوچک کردن داک">—</button>
    </div>`);

  // ---------- سه حالت شناسایی تماس ورودی ----------
  const V = {
    known: { line: 'تماس ورودی · خط پشتیبانی ۹۰۰۰۲۹۰۸', who: 'رضا کریمی', meta: '۰۹۱۲ ●●● ۶۵۴۳ (شمارهٔ فرعی) · اشتراک فعال نیست · آخرین تراکنش ۲۸۹٬۰۰۰ موفق', note: '۸ دقیقه پیش هم تماس گرفته و در صف قطع کرده',
      conv: () => ({ cust: 'reza', name: 'رضا کریمی', phone: '۰۹۱۲ ۹۸۷ ۶۵۴۳', cat: 'C2' }),
      script: [['tc', 'سلام، ببخشید من دیروز اشتراک خریدم پول کم شده ولی فعال نشد.'], ['ta', 'سلام آقای کریمی، الان بررسی می‌کنم. کد پیگیری پرداخت رو دارید؟'],
        ['tc', 'آره، هفت هفت یک دو صفر چهار. شماره کارتم هم <mask>۶۰۳۷ •••• •••• ۴۴۲۱</mask> هست اگه لازمه.'], ['ta', 'نه، شماره کارت لازم نیست. کد پیگیری کافیه.'], ['tc', 'باشه. فقط می‌خوام امشب بامداد خمار رو ببینم.']],
      sugg: { 1: ['ابزار C2: بررسی تراکنش', 'مشتری می‌گوید «پول کم شده ولی فعال نشد». آخرین تراکنش ۲۸۹٬۰۰۰ دیروز ۲۱:۴۰، درگاه موفق.', 'file'],
        3: ['⚠ اطلاعات حساس پوشانده شد', 'شماره کارت در متن و ضبط پوشانده شد. شماره کارت لازم نیست؛ کد پیگیری کافی است.'], 5: ['جملهٔ پیشنهادی', '«بعد از تأیید هویت با کد پیامکی، همین الان فعالش می‌کنم.»'] },
      hint: c => ({ cat: 'C2', sum: D.custOf(c) && D.custOf(c).sub.on ? 'پرداخت ۲۸۹٬۰۰۰ دیروز موفق بود و اشتراک فعال نشده بود؛ بعد از تأیید هویت دستی فعال شد.' : 'پرداخت ۲۸۹٬۰۰۰ دیروز موفق، اشتراک فعال نیست؛ فعال‌سازی دستی مانده است.' }) },
    multi: { line: 'تماس ورودی · یک شماره، دو حساب', who: '۰۹۱۲ ●●● ۴۴۱۰', meta: 'به ۲ حساب وصل است: سمیرا نادری و کیان نادری', note: 'بعد از پاسخ، حساب را با پرسیدن انتخاب کنید؛ سیستم حدس نمی‌زند.',
      conv: () => ({ accounts: ['samira', 'kian'], name: '۰۹۱۲ ●●● ۴۴۱۰', phone: '۰۹۱۲ ۲۰۲ ۴۴۱۰', cat: 'C2' }),
      script: [['tc', 'سلام، اشتراک خانوادگی‌مون فعال نشده با اینکه امروز پرداخت کردیم.'], ['ta', 'سلام، این شماره به دو حساب وصل است. اشتراک به نام کیست؟'], ['tc', 'به نام همسرم، سمیرا نادری.'], ['ta', 'ممنون، الان بررسی می‌کنم.']],
      sugg: { 1: ['این شماره دو حساب دارد', 'بپرسید اشتراک به نام کیست و حساب را در پرونده انتخاب کنید. دستیار حدس نمی‌زند.', 'file'], 3: ['مشتری گفت «سمیرا نادری»', 'حساب سمیرا را در پرونده انتخاب کنید. تمدید خانوادگی امروز پرداخت شده ولی فعال نیست.', 'file'] },
      hint: () => ({ cat: 'C2', sum: 'تمدید خانوادگی سمیرا نادری پرداخت شده بود ولی فعال نشده بود؛ حساب با پرسیدن انتخاب شد.' }) },
    unknown: { line: 'تماس ورودی · شمارهٔ ناشناس', who: '۰۹۰۱ ●●● ۷۷۲۰', meta: 'حسابی با این شماره پیدا نشد', note: 'بعد از پاسخ: جست‌وجو با کد پیگیری یا ثبت مشتری موقت',
      conv: () => ({ unknown: true, name: 'شمارهٔ ناشناس', phone: '۰۹۰۱ ۳۳۰ ۷۷۲۰', cat: 'C2' }),
      script: [['tc', 'سلام، با یه شمارهٔ دیگه ثبت‌نام کردم، یادم نیست کدوم.'], ['ta', 'اشکالی نداره. کد پیگیری پرداخت یا ایمیل‌تون رو دارید؟'], ['tc', 'کد پیگیری دارم: پنج پنج صفر یک نه هشت.'], ['ta', 'ممنون، الان پیدا می‌کنم.']],
      sugg: { 1: ['شماره ناشناس است', 'کد پیگیری یا ایمیل بپرسید و در پرونده «پیدا کن» را بزنید.', 'file'], 3: ['کد پیگیری گفته شد: ۵۵۰۱۹۸', 'در پرونده جست‌وجو کنید. دستیار حساب را خودکار وصل نمی‌کند.', 'file'] },
      hint: () => ({ cat: 'C2', sum: 'مشتری با شمارهٔ دیگری ثبت‌نام کرده بود؛ حساب با کد پیگیری ۵۵۰۱۹۸ پیدا شد.' }) },
  };
  const baseHint = window.AIHINT;
  window.AIHINT = c => window.AIOFF() ? null : c.call ? (c.hint ? c.hint(c) : baseHint({ cust: c.cust })) : baseHint(c);

  let call = null, timer = null, sec = 0, lines = 0, acwLeft = 120, dialing = 0, seq = 20, pending = null, wasCall = false;
  function startIncoming(v = 'known') {
    if (call) return toast('یک تماس در جریان است');
    if (D.presence !== 0 || D.phone === 1) return toast('وضعیت شما «در دسترس» یا تلفن «آماده» نیست؛ تماس به همکار آماده وصل شد');
    pending = V[v] || V.known;
    q('#rLine').textContent = pending.line; q('#rWho').textContent = pending.who; q('#rMeta').textContent = pending.meta; q('#rNote').textContent = pending.note;
    q('#ring').classList.add('on'); q('#accept').focus();
  }
  q('#decline').onclick = () => { q('#ring').classList.remove('on'); toast('تماس رد شد و به صف برگشت'); };
  q('#accept').onclick = () => { q('#ring').classList.remove('on'); begin({ ...pending.conv(), ch: 'تماس ورودی' }, pending.script, pending.sugg, pending.hint, false); };

  function begin(base, script, sugg, hint, dial) {
    call = { id: seq++, urgent: true, wait: 'در تماس', text: dial ? 'تماس خروجی در جریان' : 'تماس در جریان', f: ['mine', 'all'], call: true, ...base, script, sugg, hint,
      msgs: [['s', `📞 ${dial ? 'تماس خروجی' : 'تماس ورودی پاسخ داده شد'}${D.full() ? ' · ضبط روشن و به مشتری اعلام شد' : ''}`]] };
    convs.unshift(call); sec = 0; lines = 0; acwLeft = 120; dialing = dial ? 2 : 0;
    const dock = q('#dock'); dock.classList.add('on'); dock.classList.remove('min', 'acw'); dock.classList.toggle('dial', dial);
    q('#dock .live-dot').style.background = ''; document.body.classList.add('calling');
    q('#dState').textContent = dial ? 'در حال برقراری…' : 'در تماس'; q('#dT').textContent = mmss(0); paintWho();
    clearInterval(timer); timer = setInterval(tick, 1000);
    go('work'); window.open(call);
  }
  const paintWho = () => { q('#dWho').textContent = (D.custOf(call) || call).name; };
  function tick() {
    if (!call) return;
    paintWho();
    if (call.acw) { acwLeft = Math.max(acwLeft - 1, 0); q('#dT').textContent = mmss(acwLeft);
      if (!acwLeft) q('#dState').textContent = 'زمان کار بعد از تماس تمام شد · فرم را ثبت کنید'; return; }
    if (dialing) { dialing -= 1; if (!dialing) { q('#dock').classList.remove('dial'); q('#dState').textContent = 'در تماس'; } return; }
    sec += 1; q('#dT').textContent = mmss(sec);
    if (!D.full() || sec % 2 || lines >= call.script.length) return;
    call.msgs.push(call.script[lines]); lines += 1;
    if (call.sugg[lines] && !window.AIOFF()) { if (window.paneShown() !== 'ai') { const n = q('#aiCount'); n.textContent = fa(Object.keys(call.sugg).filter(i => i <= lines).length); n.classList.remove('hidden'); } }
    if (cur === call) window.renderThread();
  }
  function hangup() {
    if (!call || call.acw) return;
    call.acw = true; acwLeft = 120;
    const dock = q('#dock'); dock.classList.add('acw'); dock.classList.remove('dial', 'min');
    q('#dState').textContent = 'کار بعد از تماس · تا ثبت، تماس تازه نمی‌گیرید'; q('#dT').textContent = mmss(acwLeft); q('#dock .live-dot').style.background = '#60a5fa';
    call.msgs.push(['s', `📞 تماس تمام شد · مدت ${mmss(sec)}${D.full() ? ' · ضبط و متن کامل ذخیره شد' : ''}`]);
    Object.assign(call, { wait: 'کار بعد از تماس', text: 'جمع‌بندی تماس مانده' }); renderQueue();
    go('work'); window.open(call);
  }
  function finish() {
    clearInterval(timer); const c = call; call = null;
    q('#dock').classList.remove('on', 'acw', 'dial'); q('#dock .live-dot').style.background = ''; document.body.classList.remove('calling');
    const cb = c.cust === 'kamran' && convs.find(x => x.id === 8); if (cb) Object.assign(cb, { closed: true, f: ['all', 'closed'], wait: 'تماس گرفته شد' });
    renderQueue(); toast('جمع‌بندی ثبت شد · آمادهٔ تماس بعدی');
  }
  q('#dEnd').onclick = hangup;
  q('#dGo').onclick = () => { go('work'); window.open(call); };
  q('#dForm').onclick = () => { go('work'); window.open(call); const s = q('#wSum'); if (s) s.focus(); };
  q('#dMin').onclick = () => q('#dock').classList.toggle('min');
  qa('#dock .tg').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')));
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.code === 'KeyH') { e.preventDefault(); hangup(); } });

  // ---------- تماس خروجی: از هدر، پرونده، «+ جدید» و صفحهٔ مشتری‌ها ----------
  const outScript = b => b.cust === 'kamran'
    ? [['ta', 'سلام کامران عزیز، از پشتیبانی شیدا. درخواست تماس برگشتی‌تان رسید؛ کد ورود هنوز نمی‌رسد؟'], ['tc', 'نه، هیچی نمیاد.'], ['ta', 'الان یک کد صوتی برایتان می‌فرستم؛ از تماس بشنوید و وارد کنید.'], ['tc', 'اومد، وارد شدم. ممنون.']]
    : [['ta', `سلام${D.custOf(b) ? ' ' + D.custOf(b).name.split(' ')[0] + ' عزیز' : ''}، از پشتیبانی شیدا تماس می‌گیرم.`], ['tc', 'سلام، بفرمایید.']];
  function startOutbound(t) {
    if (call) return toast('یک تماس در جریان است');
    if (D.phone === 1) return toast('تلفن شما «خارج از خط» است؛ از منوی «وضعیت من» آماده‌اش کنید');
    const base = { cust: t.cust, name: (D.custOf(t) || t).name, phone: D.phoneOf(t), unknown: !t.cust, cat: t.cat || (t.cust === 'kamran' ? 'C1' : 'C2') };
    begin({ ...base, ch: 'تماس خروجی' }, outScript(base), base.cust === 'kamran' ? { 2: ['کد صوتی', 'سه پیامک دیشب تحویل نشده؛ کد صوتی را از ابزار C1 در پرونده بفرستید.', 'file'] } : {}, null, true);
  }

  // ---------- رشتهٔ گفتگوی تماس: متن زنده وسط صفحه ----------
  const fmt = t => t.replace('<mask>', '<span class="mask">').replace('</mask>', '</span> <span class="ai-tag">پوشانده شد</span>');
  const baseThread = window.renderThread;
  window.renderThread = () => {
    const c = cur; if (!c || !c.call) return baseThread();
    const full = D.full(), done = c.acw || c.closed, th = q('#thread');
    const head = full ? `<div class="trhead"><span class="live-dot" ${done ? 'style="background:#60a5fa;animation:none"' : ''}></span><b>${done ? 'متن کامل تماس' : 'متن زندهٔ تماس'}</b><span class="ver">ن۳</span>
      <span class="text-[11px] truncate" style="color:var(--ai-muted)">اطلاعات حساس خودکار پوشانده می‌شود</span><div class="flex-1"></div>
      <button class="btn btn-ghost btn-sm" data-tr>${c.trHidden ? 'نمایش متن' : 'پنهان کردن متن'}</button></div>` : '';
    const body = c.msgs.map(([w, t]) => w === 'tc' || w === 'ta' ? (full && !c.trHidden ? `<div class="tl ${w === 'ta' ? 'a' : 'c'}"><small>${w === 'ta' ? 'شما' : 'مشتری'} · از صدا</small>${fmt(t)}</div>` : '')
      : w === 'n' ? `<div class="max-w-[70%] mr-auto bg-yellow-50 border border-yellow-300 rounded-lg px-3 py-2"><span class="text-[11px] font-bold block">یادداشت داخلی · مشتری نمی‌بیند</span>${esc(t)}</div>`
      : `<div class="text-center text-[12px] text-gray-600">${t}</div>`).join('');
    th.innerHTML = head + (full && c.trHidden ? '<p class="text-center text-[12px] text-gray-600">متن پنهان است؛ ضبط و متن‌نویسی ادامه دارد.</p>' : '') + body
      + (!full ? '<p class="text-center text-[12px] text-gray-600">نسخهٔ ۱ متن زنده ندارد؛ بعد از قطع، فرم جمع‌بندی باز می‌شود.</p>' : '')
      + (full && !done && !c.trHidden && c === call && lines < c.script.length ? '<p class="text-[12px] text-gray-600">در حال گوش دادن…</p>' : '');
    const b = th.querySelector('[data-tr]'); if (b) b.onclick = () => { c.trHidden = !c.trHidden; window.renderThread(); };
    th.scrollTop = th.scrollHeight; renderTab();
  };
  // تب دستیار در تماس: فقط پیشنهادهای زنده
  function renderTab() {
    const c = cur; if (!c || !c.call) return;
    if (window.AIOFF()) { q('#pAi').innerHTML = '<div class="card-h"><h3>✦ دستیار خاموش است</h3></div><p class="text-[12px]">پیشنهاد زندهٔ تماس نمی‌آید. متن تماس مثل قبل ضبط می‌شود.</p>'; return; }
    const idx = Object.keys(c.sugg || {}).map(Number).filter(i => c !== call || i <= lines).reverse();
    q('#pAi').innerHTML = `<div class="card-h"><h3>✦ پیشنهادهای زندهٔ تماس</h3><span class="aux">از متن زنده</span></div>
      ${idx.map(i => { const [h, b, to] = c.sugg[i]; return `<div class="ai-card hl"><h4>✦ ${h}</h4><div class="text-[12.5px]">${b}</div>${to ? `<div class="ai-row"><button class="btn btn-secondary btn-sm" data-to="${to}">باز کردن پرونده</button></div>` : ''}</div>`; }).join('')
        || '<p class="text-[12px] text-gray-600">پیشنهادها با پیش رفتن مکالمه اینجا می‌آیند.</p>'}
      <p class="text-[11px] leading-6" style="color:var(--ai-muted)">هیچ پیشنهادی خودکار اجرا نمی‌شود. تراکنش را از فهرست پرونده انتخاب کنید، نه از روی صدا.</p>`;
    qa('#pAi [data-to]').forEach(b => b.onclick = () => window.showPane(b.dataset.to));
  }

  const baseOpen = window.open;
  window.open = c => { baseOpen(c);
    if (c.call) {
      if (!c.closed) { q('[data-mode="note"]').click(); q('[data-mode="reply"]').disabled = true; q('#msg').placeholder = 'یادداشت حین تماس؛ مشتری نمی‌بیند'; }
      q('#propMeta').innerHTML = c.closed ? '' : c.acw ? '<span class="badge info">کار بعد از تماس</span> دسته و نتیجه در فرم پایین' : '<span class="badge bad">در تماس</span> کنترل‌ها در داک پایین صفحه';
      if (c.acw && !c.closed) D.openWrap(c, { call: true, onDone: finish });
      renderTab(); wasCall = true;
    } else if (wasCall) { wasCall = false; q('[data-mode="reply"]').disabled = false; if (mode === 'note') q('[data-mode="reply"]').click(); }
  };
  window.startIncoming = startIncoming;
  window.startOutbound = startOutbound;
})();
