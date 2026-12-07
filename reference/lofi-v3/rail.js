// منوی اصلی (ریل) — یک منبع برای همهٔ صفحه‌های داخلی (R-U01)
// استفاده: <nav id="rail" data-page="work|kb"></nav> و بلافاصله بعدش <script src="rail.js"></script>
// در میز کار، دکمه‌ها همان شناسه‌های قبلی را دارند و رفتارشان را desk.js و workspace.html می‌دهند.
// در صفحه‌های دیگر، همین فایل رفتار جست‌وجو، دمو، تم، راهنما و وضعیت را می‌دهد.
(function () {
  const nav = document.getElementById('rail');
  if (!nav) return;
  const page = nav.dataset.page || 'work';
  const onWork = page === 'work';
  const S = d => `<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const IC = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    work: '<path d="M4 5h16v10H8l-4 4z"/>',
    customers: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    lead: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    reports: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    kb: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    demo: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    theme: '<path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/>'
  };
  const ITEMS = [
    ['work', 'میز کار'], ['customers', 'مشتری‌ها'], ['lead', 'تیم زنده'],
    ['reports', 'گزارش‌ها', 2], ['kb', 'دانش'], ['settings', 'تنظیمات']
  ];
  const href = id => id === 'kb' ? (page === 'kb' ? '#kb' : 'knowledge.html#kb') : (onWork ? '#' + id : 'workspace.html#' + id);
  const current = id => (id === 'kb' && page === 'kb') || (onWork && id === 'work');
  const item = ([id, label, ver]) => `<a class="rail-i${id !== 'kb' && onWork ? ' nav' : ''}${current(id) ? ' on' : ''}" href="${href(id)}"${id !== 'kb' && onWork ? ` data-go="${id}"` : ''}${current(id) ? ' aria-current="page"' : ''}${ver ? ` data-ver="${ver}"` : ''}>${S(IC[id])}<span>${label}</span></a>`;
  const dark = () => (localStorage.getItem('sheyda-theme') || document.documentElement.dataset.theme || 'dark') !== 'light';

  nav.className = 'rail';
  nav.setAttribute('aria-label', 'ناوبری اصلی');
  nav.innerHTML = `
    <div class="rail-logo" aria-hidden="true">ش</div>
    <span id="verDot" title="نمای نسخهٔ ۱ (۱۸ آذر)">ن۱</span><span class="rail-gap" aria-hidden="true"></span>
    ${onWork
      ? `<button id="searchBtn" class="rail-i" aria-label="جست‌وجوی سراسری (⌘K یا /)" title="جست‌وجو · ⌘K یا /">${S(IC.search)}<span>جست‌وجو</span></button>`
      : `<a id="searchBtn" class="rail-i" href="workspace.html#search" aria-label="جست‌وجوی سراسری" title="جست‌وجو">${S(IC.search)}<span>جست‌وجو</span></a>`}
    ${ITEMS.map(item).join('')}
    <div class="rail-sp"></div>
    <button id="demoBtn" class="rail-i rail-demo" aria-haspopup="menu" aria-expanded="false" title="سناریوهای دمو و نمای نسخه">${S(IC.demo)}<span>دمو</span></button>
    <button id="themeBtn" class="rail-i" aria-label="تغییر حالت روشن و تیره">${S(IC.theme)}<span id="themeTxt">${dark() ? 'روشن' : 'تیره'}</span></button>
    ${onWork
      ? '<button id="tourBtn" class="rail-i"><span class="rail-q" aria-hidden="true">؟</span><span>کیو هلپ</span></button>'
      : '<a id="tourBtn" class="rail-i" href="workspace.html#tour"><span class="rail-q" aria-hidden="true">؟</span><span>کیو هلپ</span></a>'}
    <button id="statusBtn" class="rail-status" aria-label="وضعیت من: در دسترس">
      <span class="rail-av">م<span class="rail-dot"></span></span>
      <span id="statusTxt">در دسترس</span></button>`;

  if (onWork) return;

  // ----- رفتار در صفحه‌های غیر از میز کار -----
  const $ = s => document.querySelector(s);
  $('#themeBtn').addEventListener('click', () => {
    const t = dark() ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; localStorage.setItem('sheyda-theme', t);
    $('#themeTxt').textContent = t === 'dark' ? 'روشن' : 'تیره';
  });
  // وضعیت: همان سه حالت میز کار
  const STATES = [['در دسترس', '#22c55e'], ['استراحت', '#f59e0b'], ['خارج از دسترس', '#9ca3af']];
  let st = +(localStorage.getItem('sheyda-status') || 0) % STATES.length;
  const paint = () => { $('#statusTxt').textContent = STATES[st][0]; $('#statusBtn .rail-dot').style.background = STATES[st][1]; $('#statusBtn').setAttribute('aria-label', 'وضعیت من: ' + STATES[st][0]); };
  paint();
  $('#statusBtn').addEventListener('click', () => { st = (st + 1) % STATES.length; localStorage.setItem('sheyda-status', st); paint(); });
  // دمو: نمای نسخه
  const pop = document.createElement('div');
  pop.className = 'rail-pop'; pop.id = 'demoMenu'; pop.setAttribute('role', 'menu'); pop.hidden = true;
  const v1 = localStorage.getItem('sheyda-ver') === '1';
  pop.innerHTML = `<div class="rail-pop-h">نمای نسخه</div>
    <button role="menuitemradio" aria-checked="${v1}" data-v="1">فقط نسخهٔ ۱ (۱۸ آذر)</button>
    <button role="menuitemradio" aria-checked="${!v1}" data-v="all">همهٔ نسخه‌ها</button>
    <a role="menuitem" href="workspace.html#work">سناریوهای دمو در میز کار ←</a>`;
  document.body.append(pop);
  const close = () => { pop.hidden = true; $('#demoBtn').setAttribute('aria-expanded', 'false'); };
  $('#demoBtn').addEventListener('click', e => {
    e.stopPropagation();
    if (!pop.hidden) { close(); return; }
    const r = $('#demoBtn').getBoundingClientRect();
    pop.hidden = false; pop.style.top = Math.max(8, r.bottom - pop.offsetHeight) + 'px'; pop.style.right = (innerWidth - r.left + 8) + 'px';
    $('#demoBtn').setAttribute('aria-expanded', 'true'); pop.querySelector('[aria-checked="true"]').focus();
  });
  pop.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; localStorage.setItem('sheyda-ver', b.dataset.v); location.reload(); });
  document.addEventListener('click', e => { if (!pop.hidden && !pop.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) { close(); $('#demoBtn').focus(); } });
})();
