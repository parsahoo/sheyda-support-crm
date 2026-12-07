// صفحهٔ «مشتری‌ها» (R-O21)، «گزارش‌ها» (R-L06، R-L13)، «الان رسیدگی کنید» (R-L11)، تازگی داده (R-L12) و یادداشت دوطرفهٔ فلامینگو
(() => {
  const D = window.DESK, esc = D.esc;
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
  const P = window.PAGES = { stale: false, sel: null };
  const list = x => Array.isArray(x) ? x.map(v => Array.isArray(v) ? v.join(' · ') : String(v)) : x ? [String(x)] : [];
  const ST = { gw: ['warn', 'درگاه موفق، فعال نشد'], ok: ['ok', 'موفق'], ref: ['info', 'بازگشت وجه'] };
  const IC = { call: D.svg(D.ICON.out, 15), msg: D.svg(D.ICON.msg, 15) };

  // ---------- مشتری‌ها: فهرست با فیلتر + پروندهٔ کامل کنار آن ----------
  const lastOf = k => { const c = convs.find(x => x.cust === k && D.vis(x)); return c ? `${c.ch} · ${c.wait}` : list(D.CUST[k].hist)[0] || '—'; };
  const flmOpen = k => D.FLM.filter(f => f[1] === k && !/بسته/.test(f[2]));
  const FILT = [['all', 'همه', () => true], ['on', 'اشتراک فعال', k => D.CUST[k].sub.on], ['off', 'فعال نیست', k => !D.CUST[k].sub.on],
    ['flm', 'تیکت باز', k => flmOpen(k).length > 0], ['call', 'تماس امروز', k => convs.some(c => c.cust === k && /تماس/.test(c.ch))]];
  let cf = 'all', cq = '';
  const msgTo = k => { q('#newMenu [data-new="msg"]').click(); const w = q('#newWho'); w.value = D.CUST[k].name; w.oninput(); q('#newMsg').focus(); };
  const callTo = k => { const u = D.CUST[k]; window.startOutbound({ cust: k, name: u.name, phone: u.phones[0][0] }); };

  const fileHtml = k => { const u = D.CUST[k], open = convs.find(c => c.cust === k && !c.closed && D.vis(c));
    return `<aside class="card w-[360px] shrink-0 space-y-3" aria-label="پروندهٔ کامل ${esc(u.name)}">
      <div class="card-h"><h3>${esc(u.name)}</h3><span class="aux"><span class="num">${u.cid}</span> · مشتری از ${u.since}</span></div>
      ${open ? `<button class="btn btn-primary w-full" data-conv="${open.id}">رفتن به گفتگوی باز</button>` : ''}
      <dl class="kv"><dt>شماره‌ها</dt><dd>${u.phones.map(([p, l]) => `<span class="num">${D.mask(p)}</span> <span class="text-gray-600">${l}</span>`).join('<br>')}</dd>
        <dt>اشتراک</dt><dd>${u.sub.plan} · ${u.sub.src} · ${u.sub.on ? `فعال تا ${u.sub.end}` : '<span class="badge warn">فعال نیست</span>'}</dd>
        <dt>دستگاه</dt><dd>${list(u.dev).map(esc).join('<br>') || '—'}</dd></dl>
      <div><b class="text-[12px]">تراکنش‌ها</b>${u.tx.length ? `<table class="tbl mt-1"><tbody>${u.tx.map(t => { const s = ST[t.st] || ['mute', t.st];
        return `<tr><td class="num">${t.code}</td><td>${t.amt}</td><td class="text-gray-600">${t.at}</td><td><span class="badge ${s[0]}">${s[1]}</span></td></tr>`; }).join('')}</tbody></table>` : '<p class="text-[12px] text-gray-600">تراکنشی نیست.</p>'}</div>
      <div><b class="text-[12px]">تیکت‌های فلامینگو</b>${D.FLM.filter(f => f[1] === k).map(f => `<p class="text-[12px]"><span class="num">${f[0]}</span> · ${f[2]}</p>`).join('') || '<p class="text-[12px] text-gray-600">ندارد.</p>'}</div>
      <div><b class="text-[12px]">تاریخچهٔ تعامل</b>${list(u.hist).map(h => `<p class="text-[12px]">${esc(h)}</p>`).join('') || '<p class="text-[12px] text-gray-600">—</p>'}</div>
      <p class="text-[11px] text-gray-600">دیدن شمارهٔ کامل و هر اقدام روی حساب در لاگ حسابرسی ثبت می‌شود.</p></aside>`; };

  function renderCustomers() {
    const keys = Object.keys(D.CUST), hit = cq.trim() ? new Set(D.search(cq).filter(h => h.g === 'مشتری‌ها').map(h => h.key)) : null;
    const fn = FILT.find(f => f[0] === cf)[2], rows = keys.filter(k => fn(k) && (!hit || hit.has(k)));
    // یک نتیجهٔ دقیق ← پرونده همان لحظه باز می‌شود
    if (hit && rows.length === 1) P.sel = rows[0];
    q('#customers').innerHTML = `
      <header class="ph"><div class="ph-t"><nav class="crumb" aria-label="مسیر صفحه"><ol><li><a href="#work">پشتیبانی شیدا</a></li></ol></nav><div class="ph-h"><h1>مشتری‌ها</h1><span class="count">${fa(keys.length)}</span></div></div></header>
      <div class="px-6 pt-5"><label class="cu-search"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="cuQ" type="search" placeholder="نام، شماره به هر شکل (۰۹۱۲، 0912، +98) یا کد پیگیری" aria-label="جست‌وجوی مشتری" value="${esc(cq)}" autocomplete="off"></label></div>
      <div class="px-6 pt-3 flex gap-2 flex-wrap" role="group" aria-label="فیلتر مشتری‌ها">${FILT.map(([id, t, f]) => `<button class="fchip" data-cf="${id}" aria-pressed="${cf === id}">${t} <span class="count">${fa(keys.filter(f).length)}</span></button>`).join('')}</div>
      <div class="p-6 pt-4 flex gap-6 items-start">
        <table class="tbl flex-1"><thead><tr><th>مشتری</th><th>شماره</th><th>اشتراک</th><th>آخرین تعامل</th><th>فلامینگو</th><th><span class="sr-only">اقدام</span></th></tr></thead><tbody>
        ${rows.map(k => { const u = D.CUST[k], f = flmOpen(k); return `<tr data-k="${k}" class="${P.sel === k ? 'hl' : ''}">
          <td><b>${esc(u.name)}</b><div class="text-[11px] text-gray-600 num">${u.cid}</div></td>
          <td><span class="num">${D.mask(u.phones[0][0])}</span>${u.phones.length > 1 ? ` <span class="badge mute">+${fa(u.phones.length - 1)}</span>` : ''}</td>
          <td>${u.sub.on ? `<span class="badge ok">فعال · تا ${u.sub.end}</span>` : '<span class="badge warn">فعال نیست</span>'}</td>
          <td class="text-gray-600">${esc(lastOf(k))}</td>
          <td>${f.length ? f.map(x => `<span class="badge info num">${x[0]}</span>`).join(' ') : '<span class="text-gray-600">—</span>'}</td>
          <td><div class="flex items-center gap-1 justify-end"><button class="icon-btn" data-call="${k}" aria-label="تماس با ${esc(u.name)}" title="تماس">${IC.call}</button>
            <button class="icon-btn" data-msg="${k}" aria-label="پیام به ${esc(u.name)}" title="پیام">${IC.msg}</button>
            <button class="btn btn-secondary btn-sm" data-file="${k}" aria-pressed="${P.sel === k}">پرونده</button></div></td></tr>`; }).join('')
        || '<tr><td colspan="6" class="text-center text-gray-600" style="padding:32px">مشتری‌ای با این جست‌وجو یا فیلتر پیدا نشد.</td></tr>'}</tbody></table>
        ${P.sel ? fileHtml(P.sel) : ''}</div>`;
    const inp = q('#cuQ'); inp.oninput = () => { cq = inp.value; renderCustomers(); const n = q('#cuQ'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
    qa('#customers [data-cf]').forEach(b => b.onclick = () => { cf = b.dataset.cf; renderCustomers(); });
    qa('#customers [data-file]').forEach(b => b.onclick = () => { P.sel = P.sel === b.dataset.file ? null : b.dataset.file; renderCustomers(); });
    qa('#customers [data-call]').forEach(b => b.onclick = () => callTo(b.dataset.call));
    qa('#customers [data-msg]').forEach(b => b.onclick = () => msgTo(b.dataset.msg));
    const oc = q('#customers [data-conv]'); if (oc) oc.onclick = () => { go('work'); window.open(convs.find(c => c.id === +oc.dataset.conv)); };
  }
  P.focus = k => { if (!D.CUST[k]) return; P.sel = k; cf = 'all'; cq = ''; renderCustomers(); const r = q(`#customers tr[data-k="${k}"]`); if (r) r.scrollIntoView({ block: 'nearest' }); };

  // ---------- گزارش‌ها (ن۲): هر شاخص کنار شاخص کنترلی خودش ----------
  let per = 1;
  const PER = ['امروز', '۷ روز', '۳۰ روز'];
  const KPI = [['پاسخ اول (میانه)', '۱:۴۰ دقیقه', 'هدف ≤ ۲ دقیقه', 'رضایت همان گفتگوها ۴٫۲ از ۵'], ['زمان حل (میانه)', '۳ ساعت و ۱۰ دقیقه', '—', 'بازگشایی ۷ روزه ۹٪'],
    ['ارجاع به فلامینگو', '۱۸٪', '—', 'ردشده با دلیل ۳٪'], ['تماس از دست رفته', '۷٪', 'هدف ≤ ۵٪', 'تماس برگشتی زیر ۳۰ دقیقه ۸۱٪'],
    ['مزاحم فیلترشده', '۴۱ مورد', '—', 'شکایت «اشتباه فیلتر شدم» ۰'], ['حل در سلف‌سرویس', '۲۲٪', '—', '«هنوز مشکل دارم» ۶٪'],
    ['رضایت (CSAT)', '۴٫۳ از ۵', '—', 'نرخ پاسخ به نظرسنجی ۲۴٪'], ['هزینهٔ هر گفتگو', '۴۸٬۰۰۰ تومان', '—', 'رضایت ثابت مانده باشد']];
  const bars = rows => rows.map(([t, v, m]) => `<div class="flex items-center gap-3 text-[12px]"><span class="w-28 shrink-0">${t}</span><div class="flex-1"><div class="bar ${m ? 'mute' : ''}" style="width:${v}%"></div></div><span class="w-10 num">${fa(v)}٪</span></div>`).join('');
  function renderReports() {
    q('#reports').innerHTML = `
      <header class="ph"><div class="ph-t"><nav class="crumb" aria-label="مسیر صفحه"><ol><li><a href="#work">پشتیبانی شیدا</a></li></ol></nav><div class="ph-h"><h1>گزارش‌ها</h1><span class="ver">ن۲</span></div></div>
        <div class="seg" role="tablist" aria-label="بازهٔ زمانی">${PER.map((t, i) => `<button role="tab" data-per="${i}" aria-selected="${per === i}">${t}</button>`).join('')}</div>
        <div class="flex-1"></div><button class="btn btn-secondary btn-sm" id="csvBtn">خروجی CSV</button></header>
      <div class="p-6 space-y-6 max-w-[1100px]">
        <section class="card"><div class="card-h"><h3>شاخص‌های سرویس · ${PER[per]}</h3><span class="aux">هر شاخص با یک شاخص کنترلی، تا بهتر شدن یکی به قیمت خراب شدن دیگری نباشد</span></div>
          <table class="tbl"><thead><tr><th>شاخص</th><th>مقدار</th><th>هدف</th><th>شاخص کنترلی</th></tr></thead><tbody>${KPI.map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td class="text-gray-600">${r[2]}</td><td class="text-gray-600">${r[3]}</td></tr>`).join('')}</tbody></table></section>
        <div class="grid grid-cols-2 gap-6">
          <section class="card space-y-2"><div class="card-h"><h3>حجم به تفکیک دسته</h3></div>${bars([['C2 پرداخت', 42], ['TV و پخش', 21], ['B4 اینترنت رایگان', 12], ['C1 ورود', 9], ['B3 کد هدیه', 8], ['سایر', 8, 1]])}</section>
          <section class="card space-y-2"><div class="card-h"><h3>حجم به تفکیک کانال</h3></div>${bars([['چت', 58], ['تماس', 36], ['پیامک', 6, 1]])}</section></div>
        <section class="card" data-ver="3"><div class="card-h"><h3>✦ شاخص‌های دستیار</h3><span class="ver">ن۳</span><span class="aux">جزئیات هر پرسش و پاسخ در پایگاه دانش</span></div>
          <table class="tbl"><thead><tr><th>شاخص</th><th>مقدار</th><th>شاخص کنترلی</th></tr></thead><tbody>
            <tr><td>حل بدون اپراتور</td><td><span class="badge mute">مبنا هنوز ثبت نشده</span></td><td class="text-gray-600">هدف پس از ثبت مبنا تعیین می‌شود</td></tr>
            <tr><td>تحویل به اپراتور</td><td><b>۳۴٪</b></td><td class="text-gray-600">دلیل: درخواست مشتری ۴۱٪ · اطمینان کم ۳۳٪ · اقدام روی حساب ۲۶٪</td></tr>
            <tr><td>پیش‌نویس بدون ویرایش</td><td><b>۵۸٪</b></td><td class="text-gray-600">با ویرایش ۲۹٪ · «کمک نکرد» ۱۳٪</td></tr>
            <tr><td>یادگرفته‌های دستیار</td><td><b>۸</b></td><td class="text-gray-600">۲ در حالت آزمایشی · ۳ فعال در ربات · ۲ منتظر تأیید یا تناقض · ۱ غیرفعال‌شدهٔ خودکار</td></tr></tbody></table>
          <a class="lnk text-[12px] mt-2 inline-block" href="knowledge.html#autonomy">کیفیت دستیار و سطح اتوماسیون هر دسته</a></section></div>`;
    qa('#reports [data-per]').forEach(b => b.onclick = () => { per = +b.dataset.per; renderReports(); });
    q('#csvBtn').onclick = () => toast('خروجی CSV آماده شد (نمونه)');
  }

  // ---------- داشبورد: «الان رسیدگی کنید» و تازگی داده ----------
  const flmRetry = () => { const r = qa('#lead button').find(x => x.textContent.trim() === 'تلاش دوباره' && !x.closest('#actNow') && !x.closest('#staleBar')); if (r) r.click(); };
  const NOW = [{ id: 'sla', lvl: 'bad', t: 'SLA اولین پاسخ نزدیک نقض است: ۳ گفتگوی بی‌مالک، قدیمی‌ترین ۹ دقیقه (هدف ۵)', b: 'واگذاری به مینا', run: () => toast('۳ گفتگو به مینا واگذار شد و مینا اعلان گرفت') },
    { id: 'inc', lvl: 'warn', t: 'جهش C2: ۱۸ مورد در ساعت گذشته (۲٫۳ برابر میانگین) و هنوز به تیکت فلامینگو وصل نشده', b: 'اعلام مشکل مشترک…', run: () => openInc(), keep: true },
    { id: 'flm', lvl: 'warn', t: '۲ رویداد فلامینگو ارسال نشد · چیزی گم نشده و در صف ارسال است', b: 'تلاش دوباره', run: () => { flmRetry(); toast('همه به فلامینگو ارسال شد'); } }];
  const done = new Set();
  function renderNow() { const items = NOW.filter(x => !done.has(x.id));
    q('#actNow').innerHTML = `<div class="card-h"><h3>الان رسیدگی کنید</h3><span class="aux">${items.length ? fa(items.length) + ' مورد' : ''}</span></div>`
      + (items.length ? `<ul class="now">${items.map(x => `<li><span class="lvl ${x.lvl}">${x.lvl === 'bad' ? 'فوری' : 'هشدار'}</span><span>${x.t}</span><button class="btn btn-secondary btn-sm" data-now="${x.id}">${x.b}</button></li>`).join('')}</ul>`
        : '<p class="card text-[12.5px] text-gray-600">✓ موردی برای رسیدگی نیست. صف، SLA و فلامینگو سالم‌اند.</p>');
    qa('#actNow [data-now]').forEach(b => b.onclick = () => { const x = NOW.find(n => n.id === b.dataset.now); x.run(); if (!x.keep) { done.add(x.id); renderNow(); } }); }
  q('#incDlg').addEventListener('close', () => { if (q('#incDlg').returnValue === 'ok') { done.add('inc'); renderNow(); } });
  q('#incBtn').className = 'btn btn-secondary';
  q('#actNow').insertAdjacentHTML('beforebegin', '<div id="staleBar" class="own hidden" role="alert">اعداد این صفحه بیش از ۲ دقیقه است به‌روز نشده‌اند؛ بر اساس آن‌ها تصمیم نگیرید.<button type="button">تلاش دوباره</button></div>');
  q('#staleBar button').onclick = () => { P.setStale(false); toast('داشبورد دوباره به‌روز شد'); };

  let age = 0;
  const paintFresh = () => { const f = q('#fresh');
    if (P.stale) { f.className = 'text-[12px] stale'; f.textContent = '⚠ دادهٔ کهنه · آخرین به‌روزرسانی ۴ دقیقه پیش'; return; }
    f.className = 'text-gray-600 text-[12px]'; f.textContent = age < 5 ? 'به‌روز: همین الان' : `به‌روز: ${fa(age)} ثانیه پیش`; };
  setInterval(() => { age = age >= 30 ? 0 : age + 1; if (q('#lead').classList.contains('on')) paintFresh(); }, 1000);
  P.setStale = v => { P.stale = v; age = 0; q('#staleBar').classList.toggle('hidden', !v); paintFresh(); };

  // ---------- یادداشت دوطرفه با تیم فلامینگو (ن۲) ----------
  const nb = q('#flmNoteBtn'), ni = q('#flmNote');
  nb.className = 'btn btn-secondary btn-sm';
  nb.onclick = () => { const v = ni.value.trim(); if (!v) { ni.focus(); return toast('اول متن یادداشت را بنویسید'); }
    ni.parentElement.insertAdjacentHTML('beforebegin', `<p class="text-[12px] mt-1"><span class="text-gray-600">شما · همین الان</span><br>${esc(v)}</p>`);
    ni.value = ''; D.log('یادداشت در FLM-1042', cur); toast('یادداشت در FLM-1042 ثبت شد و تیم مالی اعلان گرفت'); };
  ni.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); nb.click(); } };

  // ناوبری: هر صفحه هنگام باز شدن از دادهٔ تازه ساخته می‌شود
  const baseGo = window.go;
  window.go = id => { if (id === 'reports' && D.v1) id = 'work'; baseGo(id);
    if (id === 'customers') { renderCustomers(); q('#cuQ').focus(); } if (id === 'reports') renderReports(); if (id === 'lead') { renderNow(); paintFresh(); } };
  renderNow(); paintFresh();
})();
