// ستون‌های کناری قابل تنظیم (مشترک بین میز کار و پایگاه دانش)
// - کشیدن لبه برای تغییر عرض، دوبار کلیک = عرض پیش‌فرض
// - دکمهٔ روی لبه برای باز و بسته؛ میان‌بر Alt+[ (ستون راست) و Alt+] (ستون چپ)
// - روی صفحهٔ کوچک‌تر از autoBelow، تا کاربر خودش انتخاب نکرده، بسته شروع می‌شود
// - عرض و وضعیت هر ستون در localStorage می‌ماند
(function () {
  const KEY = k => 'sheyda-pnl-' + k;
  const STEP = 16;
  const ICON = dir => `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${dir === 'right' ? 'M4.5 2.5 8 6l-3.5 3.5' : 'M7.5 2.5 4 6l3.5 3.5'}"/></svg>`;
  // آیکن استاندارد «نمایش ستون کناری»: قاب با یک ستون باریک در همان سمت
  const PICON = side => { const x = side === 'start' ? 10 : 2.5; return `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2"/><rect class="pane" x="${x}" y="3.5" width="3.5" height="9" rx=".6" stroke="none"/><path d="M${side === 'start' ? 9.75 : 6.25} 3v10"/></svg>`; };
  const all = [];

  const read = k => { try { return JSON.parse(localStorage.getItem(KEY(k))) || null; } catch { return null; } };
  const write = (k, v) => localStorage.setItem(KEY(k), JSON.stringify(v));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  function add(o) {
    const el = typeof o.el === 'string' ? document.querySelector(o.el) : o.el;
    if (!el || el.dataset.pnl) return null;
    el.dataset.pnl = o.key;
    const p = { ...o, el, saved: read(o.key) };
    el.classList.add('pnl');

    const grip = document.createElement('div');
    grip.className = 'pnl-grip ' + o.side;
    grip.setAttribute('role', 'separator');
    grip.setAttribute('aria-orientation', 'vertical');
    grip.setAttribute('aria-label', `تغییر عرض ${o.label}`);
    grip.setAttribute('aria-valuemin', o.min);
    grip.setAttribute('aria-valuemax', o.max);
    grip.tabIndex = 0;
    const tog = document.createElement('button');
    tog.type = 'button';
    tog.className = 'pnl-tog';
    grip.append(tog);
    // در چیدمان راست‌به‌چپ، ستون «start» سمت راست است و لبهٔ داخلی‌اش بعد از آن می‌آید
    if (o.side === 'start') el.after(grip); else el.before(grip);
    p.grip = grip; p.tog = tog;

    // دکمهٔ باز و بستن در نوار بالای صفحه (مثل VS Code، Linear و Figma)
    p.hbtns = [];
    if (o.toggleIn) document.querySelectorAll(o.toggleIn).forEach(box => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pnl-hbtn'; b.innerHTML = PICON(o.side);
      b.addEventListener('click', () => toggle(p));
      if (o.side === 'start') box.prepend(b); else box.append(b);
      p.hbtns.push(b);
    });

    p.width = clamp((p.saved && p.saved.w) || o.def, o.min, o.max);
    p.closed = p.saved && typeof p.saved.c === 'boolean' ? p.saved.c : innerWidth < (o.autoBelow || 0);
    apply(p);

    tog.addEventListener('click', e => { e.stopPropagation(); toggle(p); });
    tog.addEventListener('pointerdown', e => e.stopPropagation());
    grip.addEventListener('dblclick', e => { if (e.target.closest('.pnl-tog') || p.closed) return; p.width = o.def; save(p); apply(p); });
    grip.addEventListener('keydown', e => {
      if (e.target !== grip) return;
      const grow = o.side === 'start' ? 'ArrowLeft' : 'ArrowRight', shrink = o.side === 'start' ? 'ArrowRight' : 'ArrowLeft';
      if (e.key === grow || e.key === shrink) { e.preventDefault(); if (p.closed) return; p.width = clamp(p.width + (e.key === grow ? STEP : -STEP), o.min, o.max); save(p); apply(p); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(p); }
      else if (e.key === 'Home') { e.preventDefault(); p.width = o.min; save(p); apply(p); }
      else if (e.key === 'End') { e.preventDefault(); p.width = o.max; save(p); apply(p); }
    });
    grip.addEventListener('pointerdown', e => {
      if (p.closed || e.button !== 0) return;
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      grip.classList.add('on'); document.body.classList.add('pnl-dragging');
      const move = ev => {
        const r = el.getBoundingClientRect();
        const w = o.side === 'start' ? r.right - ev.clientX : ev.clientX - r.left;
        p.width = clamp(Math.round(w), o.min, o.max); apply(p);
      };
      const up = () => {
        grip.removeEventListener('pointermove', move); grip.removeEventListener('pointerup', up); grip.removeEventListener('pointercancel', up);
        grip.classList.remove('on'); document.body.classList.remove('pnl-dragging'); save(p);
      };
      grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', up); grip.addEventListener('pointercancel', up);
    });
    all.push(p);
    return p;
  }

  function apply(p) {
    const { el, grip, tog, side, label } = p;
    el.style.width = p.width + 'px';
    el.classList.toggle('pnl-off', p.closed);
    el.toggleAttribute('inert', p.closed);
    grip.classList.toggle('off', p.closed);
    grip.setAttribute('aria-valuenow', p.closed ? 0 : p.width);
    // راست‌به‌چپ: بستن ستون راست = فلش به راست؛ بستن ستون چپ = فلش به چپ
    const closeDir = side === 'start' ? 'right' : 'left', openDir = closeDir === 'right' ? 'left' : 'right';
    const keyHint = side === 'start' ? 'Alt+[' : 'Alt+]';
    tog.innerHTML = ICON(p.closed ? openDir : closeDir);
    p.hbtns.forEach(b => {
      b.setAttribute('aria-pressed', String(!p.closed));
      b.setAttribute('aria-label', `${p.closed ? 'نمایش' : 'بستن'} ${label}`);
      b.title = `${p.closed ? 'نمایش' : 'بستن'} ${label} (${keyHint})`;
    });
    tog.setAttribute('aria-label', `${p.closed ? 'باز کردن' : 'بستن'} ${label}`);
    tog.setAttribute('aria-expanded', String(!p.closed));
    tog.title = `${p.closed ? 'باز کردن' : 'بستن'} ${label} (${keyHint})${p.closed ? '' : ' · برای تغییر عرض لبه را بکشید'}`;
  }
  const save = p => { p.saved = { w: p.width, c: p.closed }; write(p.key, p.saved); };
  function toggle(p, force) {
    p.closed = typeof force === 'boolean' ? !force : !p.closed;
    save(p); apply(p);
  }

  document.addEventListener('keydown', e => {
    if (!e.altKey || e.ctrlKey || e.metaKey) return;
    const side = e.code === 'BracketLeft' ? 'start' : e.code === 'BracketRight' ? 'end' : null;
    if (!side) return;
    const p = all.find(x => x.side === side && x.el.offsetParent !== null) || all.find(x => x.side === side && x.closed);
    if (!p) return;
    e.preventDefault(); toggle(p);
  });
  // تا وقتی کاربر خودش انتخاب نکرده، با کوچک و بزرگ شدن پنجره خودکار باز و بسته شود
  let t;
  addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => {
    all.forEach(p => { if (p.saved && typeof p.saved.c === 'boolean') return; const c = innerWidth < (p.autoBelow || 0); if (c !== p.closed) { p.closed = c; apply(p); } });
    all.forEach(p => { if (!p.closed && p.el.getBoundingClientRect().width > 0) { const maxFit = Math.max(p.min, innerWidth * 0.4); if (p.width > maxFit) { p.width = Math.round(maxFit); apply(p); } } });
  }, 120); });

  window.Panels = { add, toggle: (key, open) => { const p = all.find(x => x.key === key); if (p) toggle(p, open); } };
})();
