// Sheyda support CRM — hi-fi visual prototype (staff app). Reference only; production is apps/web (D-33).
// All UI text comes from locales/fa.json. Synthetic data lives in data.js.
import { icon } from './icons.js';
import * as D from './data.js';
import { initReports, reportsView, REPORT_ACTIONS, onReportsClick, onReportsChange } from './reports.js';
import { initLookup, lookupView, openRecord, adminLink, fileAccount, fileTxns, fileGifts, searchGroups } from './lookup.js';

let FA = {};
const nf = new Intl.NumberFormat('fa-IR', { useGrouping: false });
export const fa = (n) => (typeof n === 'number' ? nf.format(n) : n);
export function t(key, params = {}) {
  const v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), FA);
  if (typeof v !== 'string') return key;
  return v.replace(/\{\{(\w+)\}\}/g, (_, k) => fa(params[k] ?? ''));
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const CHANNEL_ICON = { chat: 'chat', call: 'phone', callback: 'phoneIn', form: 'note', bot_handoff: 'sparkle' };
const STATUS_DOT = { available: 'success', on_call: 'live', acw: 'warning', break: 'warning', offline: 'muted' };
const KB_BADGE = { live: 'success', shadow: 'info', review: 'accent', conflict: 'danger', expired: 'warning', retired: '', draft: '' };
const cat = (c) => `<span class="cat" style="--c: var(--color-category-${c})">${t(`category.${c}`)}</span>`;
// Flamingo item status (FR-FLM-04, PRD §11.3): locale key, badge tone and the simple status the customer sees.
const FLM_KEY = { pending_send: 'pendingSend', submitted: 'submitted', in_review: 'inReview', needs_info: 'needsInfo', fixed: 'fixed', released: 'released', rejected: 'rejected' };
const FLM_TONE = { pending_send: 'warning', submitted: 'info', in_review: 'info', needs_info: 'warning', fixed: 'accent', released: 'success', rejected: 'danger' };
const FLM_CUSTOMER = { pending_send: 'registered', submitted: 'registered', in_review: 'inProgress', needs_info: 'inProgress', fixed: 'inProgress', released: 'resolved', rejected: 'resolved' };
const FLM_FLOW = ['submitted', 'in_review', 'needs_info', 'fixed', 'released'];
const flmLabel = (s) => t(`flm.status.${FLM_KEY[s]}`);
const flmBadge = (s) => `<span class="badge ${FLM_TONE[s]}">${flmLabel(s)}</span>`;
// Scenario clock: the sample day is frozen at 10:53 Tehran time; it advances with real minutes since the page opened.
const SCENARIO_START = Date.now();
const clock = () => { const m = 10 * 60 + 53 + Math.floor((Date.now() - SCENARIO_START) / 60000); return `${fa(Math.floor(m / 60) % 24)}:${fa(m % 60).padStart(2, '۰')}`; };
const dotColor = (s) => (s === 'muted' ? 'var(--color-text-muted)' : `var(--color-status-${s})`);

// Defaults changed to light theme + open panels (v2): drop preferences saved under the old defaults once.
const PREFS_VERSION = '2';
if (localStorage.getItem('proto.prefs') !== PREFS_VERSION) {
  Object.keys(localStorage).filter((k) => k === 'proto.theme' || k.endsWith('.closed')).forEach((k) => localStorage.removeItem(k));
  localStorage.setItem('proto.prefs', PREFS_VERSION);
}

const state = {
  route: '#/dash',
  conv: 'CNV-20481',
  queueFilter: 'mine',
  myEsc: D.MY_ESC,
  identity: 'unverified',
  composer: 'reply',
  theme: localStorage.getItem('proto.theme') ?? 'light',
  status: 'available',
  call: null,
  callStart: 0,
  callLines: 0,
  callDur: '',
  callNotes: [],
  txHidden: false,
  draft: '',
  ai: {},
  kbFilter: 'all',
  kbSel: 'KB-0142',
  kbRows: D.KB,
  custFilter: 'all',
  quality: D.QUALITY,
  aiOn: true,
  flm: {},
  flmDown: false,
  lk: { f: {} },
  custSel: null,
  repRange: '30',
  repMonth: 0,
  repSummary: null,
  repEdit: false,
};

/* ---------------- Shell ---------------- */
const NAV = [
  ['#/dash', 'grid', 'nav.dash'], ['#/work', 'inbox', 'nav.work'], ['#/lookup', 'fileSearch', 'nav.lookup'], ['#/reports', 'barChart', 'nav.reports'],
  ['#/kb', 'book', 'nav.knowledge'], ['#/settings', 'settings', 'nav.settings'],
];

function shell() {
  const cur = ['#/kb', '#/lookup', '#/reports'].find((p) => state.route.startsWith(p)) ?? state.route;
  return `
  <a class="skip" href="#main">${t('app.skipToContent')}</a>
  <div class="app">
    <nav class="rail" aria-label="${t('nav.label')}">
      <div class="rail-logo"><img src="brand/sheyda-mark.svg" alt="" width="36" height="14"></div>
      ${NAV.map(([h, i, k]) => `<a class="rail-i" href="${h}" ${cur === h ? 'aria-current="page"' : ''}>${icon(i)}<span>${t(k)}</span></a>`).join('')}
      <div class="rail-sp"></div>
      <button class="rail-i" data-act="theme" aria-label="${t('nav.theme')}: ${t(state.theme === 'dark' ? 'nav.themeLight' : 'nav.themeDark')}">${icon(state.theme === 'dark' ? 'sun' : 'moon')}<span>${t('nav.theme')}</span></button>
      <button class="rail-me" data-act="status" aria-haspopup="menu" aria-label="${t('status.label')}: ${t(`status.${state.status}`)}">${D.ME.initial}<span class="dot" style="color:${dotColor(STATUS_DOT[state.status])}"></span></button>
    </nav>
    <main class="view" id="main" tabindex="-1">${view()}</main>
  </div>
  <div class="toasts" role="status" aria-live="polite"></div>
  ${callLayer()}
  <div class="proto"><span>${D.PROTO.ringTool}</span><button class="btn secondary sm" data-act="ring" ${state.call ? 'disabled' : ''}>${icon('phoneIn', 16)}</button>
    <button class="btn secondary sm" data-act="flmToggle" aria-pressed="${state.flmDown}">${icon(state.flmDown ? 'alertCircle' : 'link', 16)}${D.PROTO.flmDown}</button>
    <button class="btn secondary sm" data-act="flmNext" ${nextFlmConv() ? '' : 'disabled'}>${D.PROTO.flmNext}</button></div>`;
}

function header(title, crumbs, meta = '', actions = '') {
  return `<header class="ph">
    <div class="ph-t">
      ${crumbs ? `<nav class="crumb" aria-label="${t('nav.breadcrumb')}"><ol>${crumbs.map(([h, k]) => `<li><a href="${h}">${t(k)}</a></li>`).join('')}</ol></nav>` : ''}
      <h1>${title}</h1>
    </div>
    <div class="ph-meta">${meta}</div><div class="ph-sp"></div>${headerSearch()}${actions}
  </header>`;
}
// Global search lives in every page header (D-52). The dashboard has its own large field, so the header one is left out there.
function headerSearch() {
  if (state.route === '#/dash') return '';
  return `<button class="hsearch" data-act="palette" aria-keyshortcuts="Meta+K" aria-label="${t('nav.search')}">${icon('search', 16)}<span class="hs-t">${t('search.trigger')}</span><span class="kbd">⌘K</span></button>`;
}

function view() {
  if (state.route.startsWith('#/lookup')) return lookupView(header);
  if (state.route.startsWith('#/reports')) return reportsView(header);
  switch (state.route) {
    case '#/kb': return kbView();
    case '#/kb/quality': return qualityView();
    case '#/settings': return settingsView();
    case '#/work': return workView();
    default: return dashView();
  }
}

/* ---------------- Panels ---------------- */
// On a phone only one column fits, so side panels start closed there until the user opens them.
const isPhone = () => matchMedia('(max-width: 767px)').matches;
function isPanelClosed(id) {
  const v = localStorage.getItem(`proto.panel.${id}.closed`);
  return v === null ? isPhone() : v === '1';
}
function panel(id, side, name, inner) {
  const saved = localStorage.getItem(`proto.panel.${id}`);
  const closed = isPanelClosed(id);
  const w = saved ? `${saved}px` : `var(--size-panel-${id}-default)`;
  return `<section class="pnl ${side}${closed ? ' closed' : ''}" id="pnl-${id}" data-panel="${id}" style="--w:${w}" aria-label="${name}">
    ${inner}
    <button class="grip" role="separator" aria-orientation="vertical" aria-label="${t('common.resizePanel', { name })}" tabindex="0"></button>
  </section>`;
}
function toggleBtn(id, side, name) {
  const closed = isPanelClosed(id);
  return `<button class="btn ghost ibtn" data-toggle="${id}" aria-expanded="${!closed}" aria-keyshortcuts="Alt+${side === 'start' ? '[' : ']'}" title="${t(closed ? 'common.showPanel' : 'common.hidePanel', { name })}">${icon(side === 'start' ? 'panelStart' : 'panelEnd')}</button>`;
}
function bindPanels(root) {
  $$('.pnl', root).forEach((p) => {
    const id = p.dataset.panel;
    const grip = $('.grip', p);
    const cs = getComputedStyle(document.documentElement);
    const min = parseInt(cs.getPropertyValue(`--size-panel-${id}-min`), 10) || 240;
    const max = parseInt(cs.getPropertyValue(`--size-panel-${id}-max`), 10) || 480;
    const isStart = p.classList.contains('start');
    const set = (w) => { const c = Math.round(Math.min(max, Math.max(min, w))); p.style.setProperty('--w', `${c}px`); localStorage.setItem(`proto.panel.${id}`, c); grip.setAttribute('aria-valuenow', c); };
    grip.setAttribute('aria-valuemin', min); grip.setAttribute('aria-valuemax', max);
    grip.addEventListener('pointerdown', (e) => {
      const x0 = e.clientX; const w0 = p.getBoundingClientRect().width; p.classList.add('dragging'); grip.setPointerCapture(e.pointerId);
      const move = (ev) => set(isStart ? w0 - (ev.clientX - x0) : w0 + (ev.clientX - x0)); // RTL: start panel sits on the right
      const up = () => { p.classList.remove('dragging'); grip.removeEventListener('pointermove', move); };
      grip.addEventListener('pointermove', move); grip.addEventListener('pointerup', up, { once: true });
    });
    grip.addEventListener('keydown', (e) => {
      const w = p.getBoundingClientRect().width; const step = e.shiftKey ? 48 : 16;
      if (e.key === 'ArrowLeft') { set(isStart ? w + step : w - step); e.preventDefault(); }
      if (e.key === 'ArrowRight') { set(isStart ? w - step : w + step); e.preventDefault(); }
    });
    grip.addEventListener('dblclick', () => { localStorage.removeItem(`proto.panel.${id}`); p.style.setProperty('--w', `var(--size-panel-${id}-default)`); });
  });
}
function togglePanel(id) {
  localStorage.setItem(`proto.panel.${id}.closed`, isPanelClosed(id) ? '0' : '1');
  render();
}

/* ---------------- Dashboard (SCR-16) ---------------- */
// The operator's home: search first, then quick access, then what is due and what is done today (D-51).
function dashView() {
  const all = allQueue();
  const mine = all.filter((x) => x.mine && !x.live);
  const waiting = all.filter((x) => !x.mine && !x.live);
  const callbacks = all.filter((x) => x.channel === 'callback');
  const slaMine = mine.filter((x) => x.sla);
  const unseen = state.myEsc.filter((x) => x.unseen).length;
  const escTotal = state.myEsc.length + Object.values(state.flm).filter((x) => x.id).length;
  const longest = Math.max(0, ...waiting.map((x) => x.wait));
  const tile = (attrs, ic, title, sub, n, hot) => `<button class="qa-i" ${attrs}><span class="ic">${icon(ic, 20)}</span><span class="v num${hot ? ' hot' : ''}">${fa(n)}</span><b>${title}</b><small class="num">${sub}</small></button>`;
  const todo = [
    ...slaMine.map((x) => ({ sev: x.sla === 'breach' ? 'danger' : 'warning', ico: 'clock', text: t(x.sla === 'breach' ? 'dash.tBreach' : 'dash.tNear', { name: esc(x.name) }), meta: `${t(`category.${x.cat}`)} · ${t('queue.waiting', { time: t('common.minutes', { n: x.wait }) })}`, act: `data-goconv="${x.id}"`, label: t('dash.open') })),
    ...state.myEsc.filter((x) => x.status === 'needs_info').map((x) => ({ sev: 'warning', ico: 'link', text: t('dash.tNeedsInfo', { id: x.id }), meta: esc(x.title), act: 'data-act="myEsc"', label: t('dash.openList') })),
    ...state.myEsc.filter((x) => x.status === 'fixed').map((x) => ({ sev: 'info', ico: 'checkCircle', text: t('dash.tFixed', { id: x.id, name: esc(x.name) }), meta: esc(x.title), act: 'data-act="myEsc"', label: t('dash.openList') })),
    ...callbacks.map((x) => ({ sev: 'info', ico: 'phoneIn', text: t('dash.tCallback', { name: `<bdi dir="ltr">${esc(x.name)}</bdi>` }), meta: `${t(`category.${x.cat}`)} · ${t('queue.waiting', { time: t('common.minutes', { n: x.wait }) })}`, act: `data-goconv="${x.id}"`, label: t('dash.open') })),
  ];
  const inc = D.INCIDENT;
  const openConvFlm = state.flm[state.conv];
  const canLink = D.ESC[state.conv]?.cat === inc.cat && !openConvFlm;
  const incCount = inc.count + Object.values(state.flm).filter((x) => x.linked).length;
  const done = D.DASH.done;
  const maxMix = Math.max(...D.DASH.mix.map((m) => m.n));
  return `${header(t('dash.title'), null, `<span class="badge success"><span class="dot"></span>${t(`status.${state.status}`)}</span>`, `<button class="btn primary" data-act="next">${icon('inbox', 16)}${t('dash.next')}</button>`)}
  <div class="page dash">
    <section class="dsearch" aria-labelledby="ds-h">
      <h2 id="ds-h" class="sr-only">${t('dash.searchLabel')}</h2>
      <div class="dsearch-f">${icon('search')}<label class="sr-only" for="dash-q">${t('dash.searchLabel')}</label>
        <input id="dash-q" type="search" autocomplete="off" placeholder="${t('search.placeholder')}" aria-describedby="ds-hint" aria-controls="dash-r"><span class="kbd">⌘K</span></div>
      <p class="hint" id="ds-hint">${t('dash.searchHint')}</p>
      <div id="dash-r" class="dres" role="region" aria-live="polite" hidden></div>
    </section>
    <div class="incident wide" role="status">
      <b>${icon('alertCircle', 16)}${t('dash.incident')} · <span class="num">${inc.id}</span></b>
      <p>${esc(inc.title)} · <span class="num">${t('dash.incidentBody', { n: fa(incCount), since: inc.since })}</span></p>
      ${canLink ? `<button class="btn secondary sm" data-act="linkSimilar">${t('dash.incidentLink')}</button>` : openConvFlm?.linked ? `<span class="badge success">${t('dash.incidentLinked')}</span>` : ''}
    </div>
    <section class="blk" aria-labelledby="qa-h"><h2 id="qa-h">${t('dash.quick')}</h2>
      <div class="qa">
        ${tile('data-qf="mine"', 'inbox', t('dash.qMine'), t('dash.qMineSub', { n: fa(mine.length), sla: fa(slaMine.length) }), mine.length)}
        ${tile('data-qf="unassigned"', 'users', t('dash.qWaiting'), t('dash.qWaitingSub', { n: fa(waiting.length), time: t('common.minutes', { n: longest }) }), waiting.length)}
        ${tile('data-act="myEsc" aria-haspopup="dialog"', 'link', t('dash.qEsc'), t('dash.qEscSub', { n: fa(unseen), total: fa(escTotal) }), unseen, unseen > 0)}
        ${tile('data-qf="callback"', 'phoneIn', t('dash.qCallback'), t('dash.qCallbackSub', { n: fa(callbacks.length) }), callbacks.length)}
        <a class="qa-i" href="#/lookup"><span class="ic">${icon('fileSearch', 20)}</span><span class="v"></span><b>${t('dash.qLookup')}</b><small>${t('dash.qLookupSub')}</small></a>
      </div>
    </section>
    <div class="dgrid">
      <section class="blk" aria-labelledby="todo-h"><h2 id="todo-h">${t('dash.todo')} <span class="badge">${fa(todo.length)}</span></h2>
        ${todo.length ? `<ul class="att panel">${todo.map((x) => `<li><span class="sev-${x.sev}">${icon(x.ico)}</span><p>${x.text}<br><small>${x.meta}</small></p><button class="btn secondary sm" ${x.act}>${x.label}</button></li>`).join('')}</ul>` : `<p class="panel empty-s">${t('dash.todoEmpty')}</p>`}
      </section>
      <section class="blk" aria-labelledby="done-h"><h2 id="done-h">${t('dash.done')}</h2>
        <div class="strip">
          <div><b class="num">${fa(done.resolved)}</b><span>${t('dash.dResolved')}</span></div>
          <div><b class="num">${fa(done.escalated)}</b><span>${t('dash.dEscalated')}</span></div>
          <div><b class="num">${fa(done.calls)}</b><span>${t('dash.dCalls')}</span></div>
          <div><b class="num">${done.aht}</b><span>${t('dash.dAht')}</span></div>
        </div>
        <div class="panel vol"><p class="hint" style="margin:0">${t('dash.byCat')}</p>
          ${D.DASH.mix.map((m) => `<div class="vol-row"><span>${cat(m.cat)}</span><span class="vol-bar" role="img" aria-label="${t(`category.${m.cat}`)}: ${fa(m.n)}"><i style="--c: var(--color-category-${m.cat}); width:${(m.n / maxMix) * 100}%"></i></span><span class="num">${fa(m.n)}</span></div>`).join('')}
        </div>
        <h3 class="sub-h">${t('dash.recent')}</h3>
        <ul class="att panel">${D.DASH.recent.map((r) => `<li><span class="sev-${r.outcome === 'resolved' ? 'ok' : 'info'}">${icon(r.outcome === 'resolved' ? 'check' : 'link')}</span><p>${esc(r.name)}<br><small class="num">${t(`category.${r.cat}`)} · ${t(`outcome.${r.outcome}`)} · ${r.at}</small></p><span class="num muted">${r.id}</span></li>`).join('')}</ul>
      </section>
    </div>
  </div>`;
}
function initDashSearch() {
  const input = document.getElementById('dash-q');
  if (!input) return;
  const out = document.getElementById('dash-r');
  input.addEventListener('input', () => {
    const q = input.value.trim();
    out.hidden = !q;
    if (!q) { out.innerHTML = ''; return; }
    const groups = searchGroups(q);
    out.innerHTML = groups.length
      ? groups.map(([k, items]) => `<div class="grp"><h3>${t(k)}</h3>${items.map((x) => `<button class="opt" data-goresult="${x.go}">${x.ic}<span class="a">${x.a}</span>${x.b}</button>`).join('')}</div>`).join('')
      : `<p class="empty-s">${t('search.empty')}</p>`;
  });
}

/* ---------------- Work (SCR-02) ---------------- */
function allQueue() {
  if (!state.call || state.call === 'ringing') return D.QUEUE;
  const c = D.CALL;
  return [{ id: c.id, name: c.name, channel: 'call', cat: c.cat, pri: 'normal', wait: 0, preview: c.phone, mine: true, live: true }, ...D.QUEUE];
}
function queueRows() {
  const f = state.queueFilter;
  const keep = { mine: (q) => q.mine, unassigned: (q) => !q.mine, callback: (q) => q.channel === 'callback', sla: (q) => q.mine && q.sla, all: () => true };
  return allQueue().filter(keep[f] ?? keep.all);
}
function myEscDrawer() {
  const fresh = Object.entries(state.flm).filter(([, x]) => x.id).map(([conv, x]) => ({ id: x.id, conv, name: allQueue().find((q) => q.id === conv)?.name ?? '', title: x.title ?? '', status: x.status, at: x.at, unseen: false }));
  const rows = [...fresh, ...state.myEsc].map((x) => `<li class="esc-row">
      <div class="flm-top"><span class="num">${x.id}</span>${x.unseen ? `<span class="badge accent">${t('dash.new')}</span>` : ''}<span class="ph-sp"></span>${flmBadge(x.status)}</div>
      <p>${esc(x.title)}</p>
      <span class="hint">${esc(x.name)} · <span class="num">${x.conv} · ${x.at}</span></span></li>`).join('');
  const d = dialog('dlg-myesc', t('dash.myEsc'), rows ? `<ul class="esc-list">${rows}</ul>` : `<p class="muted">${t('dash.escEmpty')}</p>`, `<button class="btn ghost" value="cancel">${t('common.close')}</button>`, 'drawer');
  // Opening the list marks every answer as seen (FR-DASH-04).
  d.addEventListener('close', () => { state.myEsc = state.myEsc.map((x) => ({ ...x, unseen: false })); render(); });
}
function workView() {
  const all = allQueue();
  const q = all.find((x) => x.id === state.conv);
  const isCall = q && q.id === D.CALL.id;
  const isChat = q && q.id === 'CNV-20481';
  const counts = { mine: all.filter((x) => x.mine).length, unassigned: all.filter((x) => !x.mine).length, callback: all.filter((x) => x.channel === 'callback').length, all: all.length };
  const queue = `
    <div class="pnl-h"><h2>${t('queue.title')}</h2><span class="badge">${fa(all.length)}</span></div>
    <div class="q-filters"><div class="chips" role="group" aria-label="${t('queue.title')}">
      ${['mine', 'unassigned', 'callback', 'all'].map((k) => `<button class="chip" data-qf="${k}" aria-pressed="${state.queueFilter === k}">${t(`queue.filters.${k}`)} <span class="n num">${fa(counts[k])}</span></button>`).join('')}
    </div></div>
    <ul class="q-list scroll" role="listbox" aria-label="${t('queue.title')}">
      ${queueRows().map((r) => `<li class="q-row" role="option" tabindex="${r.id === state.conv ? 0 : -1}" data-conv="${r.id}" aria-selected="${r.id === state.conv}">
        <span class="ch" title="${t(`channel.${r.channel}`)}">${icon(CHANNEL_ICON[r.channel], 16)}</span>
        <span class="nm">${esc(r.name)}</span>
        ${r.live ? `<span class="tm live-tm"><span class="live-dot"></span>${t(state.call === 'acw' ? 'call.acw' : 'call.live')}</span>` : `<span class="tm num ${r.sla === 'breach' ? 'breach' : r.sla === 'near' ? 'near' : ''}">${t('queue.waiting', { time: t('common.minutes', { n: r.wait }) })}</span>`}
        <span class="pv">${esc(r.preview)}</span>
        <span class="tags">${cat(r.cat)}${r.pri !== 'normal' ? `<span class="badge ${r.pri === 'critical' ? 'danger' : 'warning'}">${t(`priority.${r.pri}`)}</span>` : ''}${r.sla === 'breach' ? `<span class="badge danger">${t('queue.slaBreach')}</span>` : ''}</span>
      </li>`).join('')}
    </ul>`;
  return `${header(t('nav.work'), null, `<span class="badge success"><span class="dot"></span>${t(`status.${state.status}`)}</span>`, `${toggleBtn('queue', 'start', t('queue.title'))}${toggleBtn('file', 'end', t('case.title'))}`)}
  <div class="body">
    ${panel('queue', 'start', t('queue.title'), queue)}
    ${isCall ? callConversation() : isChat ? conversation(q) : `<section class="conv"><div class="empty">${icon('inbox')}<p>${t('conv.noneSelected')}</p></div></section>`}
    ${panel('file', 'end', t('case.title'), isCall ? customerFile(D.CALLER, D.CALL.id) : isChat ? customerFile(D.CUSTOMER, q.id) : '')}
  </div>`;
}

function conversation(q) {
  // Thread layout follows the Intercom/Aircall pattern: avatar on the outer side, time inside the bubble, system events as centered dividers.
  const av = (name) => `<span class="av" aria-hidden="true">${esc([...name][0] ?? '')}</span>`;
  const msgs = D.THREAD.map((m) => {
    if (m.kind === 'sys') return `<p class="sysline"><span>${esc(m.text)}</span></p>`;
    if (m.kind === 'handoff') return `<section class="handoff" aria-label="${t('conv.handoffCard')}"><div class="handoff-h">${icon('sparkle', 16)}<b>${t('conv.handoffCard')}</b></div><dl>
      <dt>${t('conv.handoffWhy')}</dt><dd>${esc(m.why)}</dd><dt>${t('conv.handoffDid')}</dt><dd>${esc(m.did)}</dd><dt>${t('conv.handoffLeft')}</dt><dd>${esc(m.left)}</dd></dl></section>`;
    if (m.kind === 'note') return `<div class="msg out note">${av(m.by)}<div class="bubble"><span class="meta-h">${icon('lock', 16)}${t('conv.noteLabel')}</span><p>${esc(m.text)}</p><span class="meta num">${esc(m.by)} · ${m.at}</span></div></div>`;
    const who = m.kind === 'in' ? q.name : m.by;
    return `<div class="msg ${m.kind}">${av(who)}<div class="bubble"><p>${esc(m.text)}</p><span class="meta num">${m.by ? `${esc(m.by)} · ` : ''}${m.at}</span></div></div>`;
  }).join('');
  const isNote = state.composer === 'note';
  return `<section class="conv" aria-label="${esc(q.name)}">
    <div class="cv-h">
      <div class="who"><b>${esc(q.name)}</b><span class="muted num">${q.id} · ${t(`channel.${q.channel}`)}</span></div>
      ${cat(q.cat)}<span class="badge danger">${t(`priority.${q.pri}`)}</span>${flmHeaderBadge(q.id)}
      <div class="ph-sp"></div>
      <button class="btn ghost" data-act="followup">${icon('clock', 16)}${t('conv.followUp')}</button>
      <button class="btn ghost ibtn" data-act="convMenu" aria-haspopup="menu" aria-label="${t('common.more')}">${icon('more')}</button>
      <button class="btn primary" data-act="resolve" aria-keyshortcuts="Meta+Enter">${icon('check', 16)}${t('conv.resolve')}</button>
    </div>
    <div class="thread" aria-live="polite">${msgs}</div>
    ${isNote ? '' : `<div class="ai-slot">${aiSuggestion(q.id)}</div>`}
    <form class="composer${isNote ? ' is-note' : ''}" data-form="composer">
      <div class="tabs" role="tablist">
        <button type="button" class="tab" role="tab" data-mode="reply" aria-selected="${!isNote}">${t('conv.reply')}</button>
        <button type="button" class="tab" role="tab" data-mode="note" aria-selected="${isNote}">${icon('lock', 16)} ${t('conv.note')}</button>
      </div>
      <label class="sr-only" for="cmp">${t(isNote ? 'conv.note' : 'conv.reply')}</label>
      <textarea id="cmp" placeholder="${isNote ? t('conv.placeholderNote') : t('conv.placeholderReply', { name: q.name })}">${esc(state.draft)}</textarea>
      <div class="cmp-f"><span class="hint">${isNote ? t('conv.noteLabel') : ''}</span><div class="ph-sp"></div>
        <button type="submit" class="btn secondary">${icon('send', 16)}${t('conv.send')}</button></div>
    </form>
  </section>`;
}

function customerFile(c, conv) {
  const item = state.flm[conv];
  const idState = state.identity;
  const ident = idState === 'verified'
    ? `<div class="ident"><span class="badge success">${icon('shieldCheck', 16)}${t('case.identity.otp_verified')}</span></div>`
    : idState === 'sent'
      ? `<form class="field" data-form="otp"><span class="hint">${t('case.otpSent', { phone: c.phone })} · ${D.PROTO.otpHint}</span>
          <div class="otp-row"><input class="input num" id="otp" inputmode="numeric" maxlength="5" autocomplete="one-time-code" aria-label="OTP"><button class="btn secondary">${t('case.verify')}</button></div>
          <span class="err" hidden id="otp-err">${icon('alertCircle', 16)}<span></span></span></form>`
      : `<div class="ident"><span class="badge warning">${icon('shield', 16)}${t('case.identity.unverified')}</span><button class="btn secondary sm" data-act="sendOtp">${t('case.sendOtp')}</button></div>`;
  return `
  <div class="pnl-h"><h2>${t('case.title')}</h2><span class="muted num">${c.id}</span><div class="ph-sp"></div>
    <button class="btn ghost ibtn sm" data-toggle="file" aria-label="${t('common.hidePanel', { name: t('case.title') })}">${icon('x', 16)}</button></div>
  <div class="scroll">
    <div class="file-sec">
      <div class="diag" role="status"><div class="hd">${icon('alert', 16)}<span>${c.diag ? t(`case.diagnosis.${c.diag.key}`, c.diag) : t('case.diagnosis.paidNotActive', { time: c.diagTime })}</span></div>
        <div class="file-actions">${item ? `<span class="badge ${FLM_TONE[item.status]}">${icon('link', 16)}${t('flm.escalatedAs', { id: item.id ?? flmLabel(item.status) })}</span>` : `<button class="btn secondary sm" data-act="escalate">${icon('arrowUpLeft', 16)}${t('case.escalate')}</button>`}
        <button class="btn ghost sm" data-act="guide">${t('case.guide')}</button></div></div>
    </div>
    <div class="file-sec">
      <h3>${esc(c.name)}</h3>
      ${ident}
      ${fileAccount(c)}
      <dl class="kv"><dt>${t('case.phones')}</dt><dd class="num"><bdi dir="ltr">${c.phone}</bdi> · ${t('case.primaryPhone')}</dd>
        <dt></dt><dd class="num"><bdi dir="ltr">${c.phone2}</bdi> · ${t('case.secondaryPhone')}</dd></dl>
    </div>
    <div class="file-sec"><h3>${icon('receipt', 16)}${t('case.subscription')}</h3>
      ${idState === 'verified'
        ? `<dl class="kv"><dt>${t('case.plan')}</dt><dd>${c.plan}</dd><dt>${t('case.until')}</dt><dd>${c.until}</dd><dt>${t('case.source')}</dt><dd>${c.source}</dd></dl>`
        : `<p class="hint">${t('case.verifyFirst')}</p>`}
    </div>
    <div class="file-sec"><h3>${icon('card', 16)}${t('case.transactions')}</h3>
      <div>${fileTxns(c)}</div>
    </div>
    <div class="file-sec"><h3>${icon('gift', 16)}${t('case.giftCodes')}</h3>${fileGifts(c)}</div>
    <div class="file-sec"><h3>${icon('tv', 16)}${t('case.devices')}</h3><p class="sec" style="margin:0">${c.devices.join('<br>')}</p></div>
    <div class="file-sec" aria-live="polite"><h3>${icon('ticket', 16)}${t('case.tickets')}</h3>
      ${item ? flmItem(item) : ''}
      ${c.tickets.length ? c.tickets.map((x) => `<div class="ident"><span class="num">${x.id} · ${esc(x.title)}</span>${flmBadge(x.status)}</div>`).join('') : item ? '' : '<p class="hint" style="margin:0">—</p>'}</div>
    <div class="file-sec"><h3>${icon('history', 16)}${t('case.history')}</h3>
      ${c.history.map((x) => `<div class="ident"><span class="num">${x.at}</span>${cat(x.cat)}<span class="badge">${t(`outcome.${x.outcome}`)}</span></div>`).join('')}</div>
  </div>`;
}

/* ---------------- Dialogs ---------------- */
function dialog(id, title, body, foot, cls = '') {
  document.getElementById(id)?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog id="${id}" class="${cls}" aria-labelledby="${id}-t"><form method="dialog" data-form="${id}">
    <div class="dlg-h"><h2 id="${id}-t">${title}</h2></div><div class="dlg-b">${body}</div><div class="dlg-f">${foot}</div></form></dialog>`);
  const d = document.getElementById(id);
  d.addEventListener('close', () => d.remove());
  // Drawers close on a click outside them (the backdrop). Centered dialogs keep their data until Cancel.
  if (cls.split(' ').includes('drawer')) {
    d.addEventListener('click', (e) => {
      if (e.target !== d) return;
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close('cancel');
    });
  }
  d.showModal();
  return d;
}
/* ---------------- Flamingo (SCR-14, FR-FLM-01..07) ---------------- */
function flmHeaderBadge(conv) {
  const x = state.flm[conv];
  if (!x) return '';
  return `<span class="badge ${FLM_TONE[x.status]}">${icon('link', 16)}<span class="num">${x.id ?? ''}</span> ${flmLabel(x.status)}${x.linked ? ` · ${t('flm.sharedIssue', { n: x.count })}` : ''}</span>`;
}
function flmItem(x) {
  const queued = x.status === 'pending_send' && x.queued;
  return `<div class="flm-item${x.changed ? ' changed' : ''}">
    <div class="flm-top"><span class="num">${x.id ?? '—'}</span>${flmBadge(x.status)}</div>
    <p>${esc(x.title)}</p>
    ${x.linked ? `<span class="hint">${icon('link', 16)} ${t('flm.sharedIssue', { n: x.count })}</span>` : ''}
    ${queued ? `<span class="hint warn">${icon('alertCircle', 16)} ${t('flm.retrying')}</span>` : ''}
    <span class="hint">${t('flm.customerSees', { status: t(`flm.customerStatus.${FLM_CUSTOMER[x.status]}`) })} · <span class="num">${t('flm.updatedAt', { time: x.at })}</span></span>
  </div>`;
}
function addSys(conv, text) {
  // Only the chat thread has a timeline in the prototype; the call keeps its transcript clean.
  if (conv === 'CNV-20481') D.THREAD.push({ kind: 'sys', text: `${text} · ${clock()}` });
}
function setFlm(conv, patch) {
  const prev = state.flm[conv] ?? {};
  const next = { ...prev, ...patch, at: clock(), changed: prev.status !== undefined && prev.status !== patch.status };
  state.flm = { ...state.flm, [conv]: next };
  render();
  // Highlight a status change once; later re-renders must not replay it.
  if (next.changed) setTimeout(() => { if (state.flm[conv] === next) state.flm = { ...state.flm, [conv]: { ...next, changed: false } }; }, 1600);
}
function nextFlmConv() {
  return Object.keys(state.flm).find((k) => { const x = state.flm[k]; return x.id && FLM_FLOW.indexOf(x.status) < FLM_FLOW.length - 1 && x.status !== 'pending_send'; });
}
// Simulated Flamingo webhook → ticket.updated (FR-FLM-05). Real product: Socket.IO event within 60 s.
function flmWebhook(conv, status) {
  const x = state.flm[conv];
  if (!x?.id || x.status === status) return;
  setFlm(conv, { status });
  addSys(conv, t('flm.statusChanged', { id: x.id, status: flmLabel(status) }));
  render();
  toast(t('flm.statusChanged', { id: x.id, status: flmLabel(status) }));
}
function flmDeliver(conv, { afterOutage = false } = {}) {
  const e = D.ESC[conv];
  setFlm(conv, { id: e.nextId, status: 'submitted', queued: false });
  addSys(conv, t('flm.sysEscalated', { id: e.nextId, dest: t(`flm.dest.${state.flm[conv].dest}`) }));
  render();
  toast(t(afterOutage ? 'flm.delivered' : 'flm.sent', { id: e.nextId }));
  setTimeout(() => { if (state.flm[conv]?.status === 'submitted') flmWebhook(conv, 'in_review'); }, 8000);
}
function flmSend(conv, dest, title) {
  if (state.flmDown) {
    // Outbox (FR-FLM-06): kept as pending, retried 5 times with backoff, then reconciled nightly.
    setFlm(conv, { id: null, status: 'pending_send', dest, title, queued: true });
    addSys(conv, t('flm.sysQueued'));
    render();
    toast(t('flm.queued'));
    return;
  }
  setFlm(conv, { id: null, status: 'pending_send', dest, title });
  setTimeout(() => flmDeliver(conv), 900);
}
function flmRetryQueued() {
  Object.keys(state.flm).filter((k) => state.flm[k].queued)
    .forEach((k, i) => setTimeout(() => flmDeliver(k, { afterOutage: true }), 1200 + i * 400));
}
function escalateDialog() {
  const conv = state.conv;
  const e = D.ESC[conv];
  if (!e || state.flm[conv]) return;
  const srcKey = { file: 'flm.fromFile', conversation: 'flm.fromConversation' };
  const fieldHtml = (f) => `<div class="field"><label for="ff-${f.key}">${t(`flm.fields.${f.key}`)}${f.required ? ' *' : ''}${srcKey[f.src] ? `<span class="src-chip">${icon(f.src === 'file' ? 'receipt' : 'chat', 16)}${t(srcKey[f.src])}</span>` : ''}</label>
      <input class="input num" id="ff-${f.key}" value="${esc(f.value)}" ${f.required ? 'required aria-required="true"' : ''} aria-describedby="fe-${f.key}">
      <span class="err" hidden id="fe-${f.key}">${icon('alertCircle', 16)}${t('flm.fieldRequired')}</span></div>`;
  const body = `
    ${e.similar ? `<section class="diag ok" style="background:var(--color-bg-raised)"><div class="hd" style="color:var(--color-text-primary)">${icon('link', 16)}${t('flm.similar')}</div>
      <p><span class="num">${D.SIMILAR.id}</span> · ${D.SIMILAR.title} · <span class="num">${t('flm.sharedIssue', { n: D.SIMILAR.count })}</span></p>
      <div><button type="button" class="btn secondary sm" data-act="linkSimilar">${t('flm.linkExisting')}</button></div></section>` : ''}
    <div class="field"><label for="dst">${t('flm.destination')}</label><select class="select" id="dst">${['finance', 'backend', 'content'].map((k) => `<option value="${k}" ${k === e.dest ? 'selected' : ''}>${t(`flm.dest.${k}`)}${k === e.dest ? ` · ${t('flm.suggested')}` : ''}</option>`).join('')}</select></div>
    <fieldset class="flm-fields"><legend class="lbl">${t('flm.requiredFields', { category: t(`category.${e.cat}`) })}</legend>${e.fields.map(fieldHtml).join('')}</fieldset>
    <div class="field"><label for="ftx">${t('wrapup.summary')}</label><input class="input" id="ftx" maxlength="500" value="${esc(e.summary)}"></div>
    <div class="field"><span class="lbl">${t('flm.whatIsSent')}</span><p class="hint" style="margin:0">${t('flm.sentItems')}</p><p class="hint" style="margin:0">${icon('lock', 16)} ${t('flm.notSent')}</p></div>`;
  const d = dialog('dlg-flm', t('flm.title'), body, `<button class="btn primary" value="send">${t('flm.submit')}</button><button class="btn ghost" value="cancel">${t('common.cancel')}</button>`);
  $$('input[required]', d).forEach((i) => i.addEventListener('input', () => { if (i.value.trim()) { i.removeAttribute('aria-invalid'); $(`#fe-${i.id.slice(3)}`, d).hidden = true; } }));
  $('form', d).noValidate = true;
  $('form', d).addEventListener('submit', (ev) => {
    if (ev.submitter?.value !== 'send') return;
    const empty = $$('input[required]', d).filter((i) => !i.value.trim());
    empty.forEach((i) => { i.setAttribute('aria-invalid', 'true'); $(`#fe-${i.id.slice(3)}`, d).hidden = false; });
    if (empty.length) { ev.preventDefault(); empty[0].focus(); return; }
    if (d.dataset.sent) { ev.preventDefault(); return; } // Idempotency: a second click never creates a second item.
    d.dataset.sent = '1';
    flmSend(conv, $('#dst', d).value, $('#ftx', d).value.trim());
  });
}
function wrapupDialog() {
  const outcomes = ['resolved', 'escalated', 'follow_up', 'no_answer', 'spam'];
  const body = `
    <div class="field"><label for="w-cat">${t('category.label')}</label><select class="select" id="w-cat"><option value="">—</option>${['C1', 'C2', 'B1', 'B3', 'B4', 'TV', 'F2', 'UNK'].map((c) => `<option value="${c}">${t(`category.${c}`)}</option>`).join('')}</select>
      ${state.aiOn ? `<div><button type="button" class="chip ai-chip" data-apply-cat="C2">${icon('sparkle', 16)}${t('ai.suggestedCategory', { cat: t('category.C2') })} · ${t('ai.apply')}</button></div>` : ''}
      <span class="err" hidden id="w-err">${icon('alertCircle', 16)}${t('wrapup.categoryRequired')}</span></div>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="lbl">${t('outcome.label')}</legend><div class="seg">${outcomes.map((o, i) => `<button type="button" data-out="${o}" aria-pressed="${state.flm[state.conv] ? o === 'escalated' : i === 0}">${t(`outcome.${o}`)}</button>`).join('')}</div></fieldset>
    <div class="field"><label for="w-sum">${t('wrapup.summary')}</label><input class="input" id="w-sum" maxlength="140"><span class="hint">${t('wrapup.summaryHint')}</span></div>`;
  const d = dialog('dlg-wrap', t('wrapup.title'), body, `<button class="btn primary" value="ok">${t('wrapup.submit')}</button><button class="btn ghost" value="cancel">${t('common.cancel')}</button>`);
  $$('[data-out]', d).forEach((b) => b.addEventListener('click', () => $$('[data-out]', d).forEach((x) => x.setAttribute('aria-pressed', x === b))));
  $('[data-apply-cat]', d)?.addEventListener('click', (e) => { $('#w-cat', d).value = e.currentTarget.dataset.applyCat; $('#w-err', d).hidden = true; $('#w-cat', d).removeAttribute('aria-invalid'); e.currentTarget.remove(); });
  $('form', d).addEventListener('submit', (e) => {
    if (e.submitter?.value !== 'ok') return;
    if (!$('#w-cat', d).value) { e.preventDefault(); $('#w-err', d).hidden = false; $('#w-cat', d).setAttribute('aria-invalid', 'true'); return; }
    toast(`${t('outcome.resolved')} · CNV-20481`);
  });
}

/* ---------------- Call (SCR-03) ---------------- */
function callLayer() {
  if (!state.call) return '';
  const c = D.CALL;
  if (state.call === 'ringing') {
    return `<section class="ring" role="alertdialog" aria-labelledby="ring-n" aria-describedby="ring-d">
      <div class="top"><span class="live-dot"></span>${t('call.ringing')}</div>
      <b id="ring-n">${esc(c.name)} · <bdi dir="ltr" class="num">${c.phone}</bdi></b>
      <dl class="kv" id="ring-d"><dt>${t('case.subscription')}</dt><dd>${c.plan}</dd><dt>${t('call.lastCall')}</dt><dd>${c.lastCall}</dd><dt>${t('call.lastTxn')}</dt><dd>${c.lastTxn}</dd></dl>
      <div class="row"><button class="btn primary" data-act="answer">${icon('phone', 16)}${t('call.answer')}</button><button class="btn danger" data-act="decline">${icon('phoneOff', 16)}${t('call.decline')}</button></div>
    </section>`;
  }
  if (state.call === 'active') {
    return `<section class="dock" aria-label="${t('call.goToCall')}">
      <span class="live-dot"></span><span class="who">${esc(c.name)} <bdi dir="ltr" class="num muted">${c.phone}</bdi></span>
      <span class="tmr" id="tmr">${elapsed()}</span><div class="ph-sp"></div>
      ${state.route === '#/work' && state.conv === c.id ? '' : `<button class="btn secondary" data-act="goToCall">${icon('phone', 16)}${t('call.goToCall')}</button>`}
      <button class="btn ghost" data-act="mute" aria-pressed="false">${icon('mic', 16)}${t('call.mute')}</button>
      <button class="btn ghost" data-act="hold">${icon('pause', 16)}${t('call.hold')}</button>
      <button class="btn ghost" data-act="transfer">${icon('forward', 16)}${t('call.transfer')}</button>
      <button class="btn ghost" data-act="keypad">${icon('grid', 16)}${t('call.keypad')}</button>
      <button class="btn danger" data-act="hangup">${icon('phoneOff', 16)}${t('call.hangup')}</button>
    </section>`;
  }
  // One primary per page (FR-CALL-05): while the ACW form is on screen, the dock does not repeat it.
  const onForm = state.route === '#/work' && state.conv === c.id;
  return `<section class="dock" aria-label="${t('call.acw')}"><span class="badge warning">${t('call.acw')}</span><span class="who">${esc(c.name)}</span><div class="ph-sp"></div>
    ${onForm ? `<span class="hint">${t('call.acwHint')}</span>` : `<button class="btn primary" data-act="acwForm">${t('call.goToForm')}</button>`}</section>`;
}
let timer = 0;
const elapsed = () => { const sec = Math.floor((Date.now() - state.callStart) / 1000); return `${fa(Math.floor(sec / 60))}:${fa(sec % 60).padStart(2, '۰')}`; };
function setCall(s) {
  state.call = s;
  if (s === 'active') {
    // Screen pop (FR-CALL-01): open the call conversation with the caller's file beside the live transcript.
    Object.assign(state, { callStart: Date.now(), status: 'on_call', conv: D.CALL.id, callLines: 2, callNotes: [], txHidden: false, identity: 'unverified', route: '#/work' });
    localStorage.removeItem('proto.panel.file.closed');
    if (location.hash !== '#/work') history.replaceState(null, '', '#/work');
  }
  if (s === 'acw') Object.assign(state, { status: 'acw', callDur: elapsed(), callLines: D.TRANSCRIPT.length });
  if (!s) state.status = 'available';
  render();
  clearInterval(timer);
  if (s === 'active') timer = setInterval(tick, 1000);
  if (s === 'ringing') requestAnimationFrame(() => $('[data-act="answer"]')?.focus());
}
function tick() {
  $$('#tmr, #tmr2').forEach((el) => { el.textContent = elapsed(); });
  const sec = Math.floor((Date.now() - state.callStart) / 1000);
  if (sec % 3 || state.callLines >= D.TRANSCRIPT.length) return;
  state.callLines += 1;
  const tx = $('#tx');
  if (tx) { tx.innerHTML = transcriptHtml(); tx.scrollTop = tx.scrollHeight; }
  const slot = $('#call-ai');
  if (slot && state.callLines === D.AI[D.CALL.id].after) slot.innerHTML = aiSuggestion(D.CALL.id, { call: true });
}

function transcriptHtml() {
  const live = state.call === 'active';
  const head = `<p class="tx-note">${icon('mic', 16)}<span>${t('call.transcript')} · ${t('call.transcriptNote')}</span></p><p class="sysline">${t('call.started', { time: D.CALL.at })}</p>`;
  if (state.txHidden) return `${head}<p class="sysline">${t('call.transcriptHidden')}</p>`;
  const lines = D.TRANSCRIPT.slice(0, state.callLines).map((l) => `<div class="tx-line ${l.who}"><span class="sp">${t(l.who === 'agent' ? 'call.speakerAgent' : 'call.speakerCustomer')}<small class="num">${l.at}</small></span><p>${esc(l.text).replace(/(?:●{4} ){3}[۰-۹0-9]{4}/g, (m) => `<bdi dir="ltr" class="num">${m}</bdi>`)}</p></div>`).join('');
  const notes = state.callNotes.map((n) => `<div class="msg out note"><span class="av" aria-hidden="true">${esc(D.ME.initial)}</span><div class="bubble"><span class="meta-h">${icon('lock', 16)}${t('conv.noteLabel')}</span><p>${esc(n)}</p></div></div>`).join('');
  const tail = live ? '<div class="tx-typing" aria-hidden="true"><span></span><span></span><span></span></div>' : `<p class="sysline">${t('call.ended', { time: state.callDur })}</p>`;
  return head + lines + notes + tail;
}

function callConversation() {
  const c = D.CALL;
  const live = state.call === 'active';
  return `<section class="conv" aria-label="${esc(c.name)}">
    <div class="cv-h">
      <div class="who"><b>${esc(c.name)}</b><span class="muted num">${c.id} · ${t('channel.call')} · <bdi dir="ltr">${c.phone}</bdi></span></div>
      ${cat(c.cat)}${flmHeaderBadge(c.id)}
      ${live ? `<span class="badge live-b"><span class="live-dot"></span>${t('call.live')} · <span class="num" id="tmr2">${elapsed()}</span></span>` : `<span class="badge warning">${t('call.acw')}</span>`}
      <div class="ph-sp"></div>
      <button class="btn ghost sm" data-act="txToggle" aria-pressed="${state.txHidden}">${icon(state.txHidden ? 'eye' : 'eyeOff', 16)}${t(state.txHidden ? 'call.showTranscript' : 'call.hideTranscript')}</button>
    </div>
    <div class="thread tx" id="tx" aria-live="polite" aria-label="${t('call.transcript')}">${transcriptHtml()}</div>
    ${live ? `<div class="ai-slot" id="call-ai">${aiSuggestion(c.id, { call: true })}</div>` : ''}
    ${live ? callNoteForm() : acwForm()}
  </section>`;
}
function callNoteForm() {
  return `<form class="composer is-note" data-form="callnote">
    <div class="tabs"><span class="tab" aria-selected="true">${icon('lock', 16)} ${t('call.callNote')}</span></div>
    <label class="sr-only" for="cmp">${t('call.callNote')}</label>
    <textarea id="cmp" placeholder="${t('call.callNotePlaceholder')}"></textarea>
    <div class="cmp-f"><span class="hint">${t('conv.noteLabel')}</span><div class="ph-sp"></div><button type="submit" class="btn secondary">${t('common.save')}</button></div>
  </form>`;
}
function acwForm() {
  const cats = ['C1', 'C2', 'B1', 'B3', 'B4', 'TV', 'F2', 'UNK'];
  const src = (k) => `<span class="src-chip">${icon(k === 'assistant' ? 'sparkle' : 'receipt', 16)}${t(k === 'assistant' ? 'call.sourceAssistant' : 'call.sourceSystem')}</span>`;
  const outcomes = ['resolved', 'escalated', 'follow_up'];
  return `<form class="acw" data-form="acw" id="acw-form" aria-labelledby="acw-h">
    <div class="acw-h"><h3 id="acw-h">${t('call.acw')}</h3><span class="hint">${t('call.acwHint')}</span></div>
    <div class="acw-g">
      <div class="field"><label for="a-cat">${t('category.label')} ${src('assistant')}</label><select class="select" id="a-cat">${cats.map((x) => `<option value="${x}" ${x === D.CALL.cat ? 'selected' : ''}>${t(`category.${x}`)}</option>`).join('')}</select></div>
      <div class="field"><span class="lbl">${t('outcome.label')}</span><div class="seg">${outcomes.map((o, i) => `<button type="button" data-out="${o}" aria-pressed="${state.flm[D.CALL.id] ? o === 'escalated' : i === 0}">${t(`outcome.${o}`)}</button>`).join('')}</div></div>
      <div class="field"><label for="a-txn">${t('call.txnLabel')} ${src('system')}</label><select class="select" id="a-txn"><option value="">${t('call.txnNone')}</option>${D.CALLER.txns.map((id) => D.TXNS.find((x) => x.id === id)).map((x) => `<option>${x.plan} · ${x.at}</option>`).join('')}</select></div>
      <div class="field wide"><label for="a-sum">${t('wrapup.summary')} ${src('assistant')}</label><input class="input" id="a-sum" maxlength="140" value="${D.SAMPLE.acwSummary}"><span class="hint">${t('wrapup.summaryHint')}</span></div>
    </div>
    <div class="cmp-f"><div class="ph-sp"></div><button type="submit" class="btn primary">${t('call.acwSubmit')}</button></div>
  </form>`;
}

/* ---------------- Assistant suggestion (FR-AI-01..06) ---------------- */
const aiState = (id) => state.ai[id] ?? { status: 'show', dismissals: 0 };
function aiSuggestion(id, { call = false } = {}) {
  const s = D.AI[id];
  if (!s) return '';
  if (!state.aiOn) return `<p class="ai-quiet">${icon('power', 16)}${t('ai.off')}</p>`;
  if (call && state.callLines < s.after) return `<p class="ai-quiet" role="status">${icon('sparkle', 16)}${t('ai.waiting')}</p>`;
  const st = aiState(id);
  if (st.status === 'silenced') return `<p class="ai-quiet">${icon('sparkle', 16)}${t('ai.silenced')}</p>`;
  if (st.status === 'inserted') return `<p class="ai-quiet">${icon('sparkle', 16)}${t('ai.inserted')}</p>`;
  if (st.status !== 'show') return `<p class="ai-quiet"><button type="button" class="btn ghost sm" data-act="aiShow">${icon('sparkle', 16)}${t('ai.show')}</button></p>`;
  const title = t(call ? 'ai.callTitle' : 'ai.title');
  return `<section class="ai-card" aria-label="${title}">
    <div class="ai-h">${icon('sparkle', 16)}<b>${title}</b><span class="ph-sp"></span><span class="badge">${t('ai.source')}: <span class="num">${s.src}</span></span><span class="badge success">${t(`ai.confidence.${s.conf}`)}</span></div>
    <p>${esc(s.text)}</p>
    <div class="ai-f">${call
      ? `<button type="button" class="btn secondary sm" data-act="aiUsed">${icon('check', 16)}${t('ai.used')}</button>`
      : `<button type="button" class="btn secondary sm" data-act="aiInsert" aria-keyshortcuts="Alt+Enter">${t('ai.insert')} <kbd>⌥↵</kbd></button>`}
      <button type="button" class="btn ghost sm" data-act="aiDismiss">${t('ai.dismiss')}</button>
      <span class="hint">${t('ai.neverAuto')}</span></div>
  </section>`;
}
function setAi(id, patch) { state.ai = { ...state.ai, [id]: { ...aiState(id), ...patch } }; }

/* ---------------- Customers (SCR-05) ---------------- */
// Customers is the first tab of the lookup page (D-53); this returns only the tab body.
function customersBody() {
  const f = state.custFilter;
  const rows = D.CUSTOMERS.filter((c) => (f === 'active' ? c.sub === 'active' : f === 'inactive' ? c.sub === 'inactive' : f === 'openTicket' ? c.ticket !== '—' : f === 'blocked' ? c.acct === 'blocked' : true));
  return `<div class="blk">
      <label class="sr-only" for="cs">${t('customers.searchPlaceholder')}</label>
      <div style="position:relative"><span style="position:absolute;inset-inline-start:12px;top:10px;color:var(--color-text-muted)">${icon('search')}</span>
      <input id="cs" class="input" style="height:var(--size-control-lg);padding-inline-start:44px" placeholder="${t('customers.searchPlaceholder')}"></div>
      <div class="chips">${['all', 'active', 'inactive', 'openTicket', 'blocked'].map((k) => `<button class="chip" data-cf="${k}" aria-pressed="${f === k}">${t(`customers.filters.${k}`)}</button>`).join('')}</div>
    </div>
    <div class="panel list-wrap">
      ${rows.length ? `<table class="tbl"><thead><tr><th>${t('customers.cols.name')}</th><th>${t('customers.cols.phone')}</th><th>${t('customers.cols.account')}</th><th>${t('customers.cols.subscription')}</th><th class="p2">${t('customers.cols.lastContact')}</th><th class="p3">${t('customers.cols.openTicket')}</th><th class="acts"><span class="sr-only">${t('customers.cols.actions')}</span></th></tr></thead>
      <tbody>${rows.map((c) => `<tr aria-selected="${state.custSel === c.id}"><td class="t">${esc(c.name)}</td><td class="num"><bdi dir="ltr">${c.phone}</bdi></td><td><span class="badge ${c.acct === 'blocked' ? 'danger' : 'success'}">${t(`customers.account.${c.acct}`)}</span></td><td><span class="badge ${c.sub === 'active' ? 'success' : 'warning'}">${t(`customers.filters.${c.sub}`)}</span></td><td class="p2 num muted">${c.last}</td><td class="p3 num">${c.ticket}</td>
        <td class="acts"><button class="btn ghost sm" data-act="openFile">${t('customers.openFile')}</button>${adminLink('customer', c.id, { compact: true })}</td></tr>`).join('')}</tbody></table>`
        : `<div class="empty">${icon('users')}<p>${t('customers.empty')}</p></div>`}
    </div>`;
}

/* ---------------- Live tab of reports (SCR-06, D-55) ---------------- */
function leadBody() {
  const max = Math.max(...D.VOLUME.map((v) => Math.max(v.n, v.avg)));
  const att = [
    { sev: 'danger', ico: 'activity', text: t('lead.spike', { category: t('category.C2'), n: 38, x: '۲٫۷' }), act: t('lead.declareIncident'), primary: true },
    { sev: 'warning', ico: 'clock', text: t('lead.slaItem', { n: 3 }), act: t('queue.title') },
    { sev: 'warning', ico: 'link', text: t('lead.unlinkedItem', { n: 6, category: t('category.C2') }), act: t('flm.title') },
    { sev: 'warning', ico: 'upload', text: t('lead.sendFailedItem', { n: 2 }), act: t('common.retry') },
  ];
  return `<section class="blk" aria-labelledby="att-h"><h2 id="att-h">${t('lead.attention')}</h2>
      <ul class="att panel">${att.map((a) => `<li><span class="sev-${a.sev}">${icon(a.ico)}</span><p>${a.text}</p><button class="btn ${a.primary ? 'primary' : 'secondary'} sm" ${a.primary ? 'data-act="incident"' : ''}>${a.act}</button></li>`).join('')}</ul>
    </section>
    <nav class="strip" aria-label="${t('lead.title')}">
      <a href="#/work"><b>${fa(14)}</b><span>${t('lead.waiting')}</span></a>
      <a href="#/work" class="bad"><b>${t('common.minutes', { n: 9 })}</b><span>${t('lead.longestWait')}</span></a>
      <a href="#/work"><b>${fa(4)}</b><span>${t('lead.unassigned')}</span></a>
      <a href="#/work" class="bad"><b>${fa(3)}</b><span>${t('lead.slaBreached')}</span></a>
    </nav>
    <div class="two">
      <section class="blk" aria-labelledby="ag-h"><h2 id="ag-h">${t('lead.agents')}</h2>
        <div class="panel"><table class="tbl"><thead><tr><th>${t('lead.cols.name')}</th><th>${t('lead.cols.status')}</th><th>${t('lead.cols.open')}</th><th>${t('lead.cols.handled')}</th><th>${t('lead.cols.aht')}</th></tr></thead>
        <tbody>${D.AGENTS.map((a) => `<tr><td class="t">${esc(a.name)}</td><td><span class="cat" style="--c:${dotColor(STATUS_DOT[a.status])}">${t(`status.${a.status}`)}</span></td><td class="num">${fa(a.open)}/${fa(3)}</td><td class="num">${fa(a.handled)}</td><td class="num">${a.aht}</td></tr>`).join('')}</tbody></table></div>
      </section>
      <section class="blk" aria-labelledby="vol-h"><h2 id="vol-h">${t('lead.volume')}</h2>
        <div class="panel vol">
          <p class="hint" style="margin:0">${t('lead.vsAverage')}</p>
          ${D.VOLUME.map((v) => `<div class="vol-row"><span>${cat(v.cat)}</span><span class="vol-bar" role="img" aria-label="${t(`category.${v.cat}`)}: ${fa(v.n)} / ${fa(v.avg)}"><i style="--c: var(--color-category-${v.cat}); width:${(v.n / max) * 100}%"></i><s style="inset-inline-start:${(v.avg / max) * 100}%"></s></span><span class="num ${v.n >= v.avg * 2 ? 'sev-danger' : ''}" style="${v.n >= v.avg * 2 ? 'color:var(--color-status-danger);font-weight:700' : ''}">${fa(v.n)}</span></div>`).join('')}
        </div>
        <div class="flm-health-h"><h2>${t('lead.flamingoHealth')}</h2><span class="badge ${state.flmDown ? 'danger' : 'success'}"><span class="dot"></span>${t(state.flmDown ? 'flm.down' : 'flm.up')}</span><div class="ph-sp"></div><button class="btn secondary sm" data-act="flmRetry">${t('flm.retry')}</button></div>
        <div class="panel"><dl class="kv" style="padding:var(--space-4)"><dt>${t('flm.status.pendingSend')}</dt><dd class="num" style="color:var(--color-status-warning)">${fa(2 + Object.values(state.flm).filter((x) => x.status === 'pending_send').length)}</dd><dt>${t('flm.status.submitted')}</dt><dd class="num">${fa(17)}</dd><dt>${t('flm.status.needsInfo')}</dt><dd class="num">${fa(1)}</dd></dl></div>
      </section>
    </div>`;
}
function incidentDialog() {
  const body = `<div class="field"><label for="i-b">${t('lead.incidentBanner')}</label><input class="input" id="i-b" value="${esc(t('hc.incident', { category: t('category.C2') }))}"></div>
    <div class="field"><label for="i-r">${t('lead.incidentBot')}</label><textarea class="textarea" id="i-r" rows="3">${D.SAMPLE.incidentBot}</textarea></div>`;
  const d = dialog('dlg-inc', t('lead.declareIncident'), body, `<button class="btn primary" value="ok">${t('lead.incidentDeclare')}</button><button class="btn ghost" value="cancel">${t('common.cancel')}</button>`);
  $('form', d).addEventListener('submit', (e) => { if (e.submitter?.value === 'ok') toast(t('queue.incident')); });
}

/* ---------------- Knowledge (SCR-08, SCR-09) ---------------- */
function kbNav(active) {
  const n = state.kbRows.filter((r) => ['review', 'conflict', 'expired'].includes(r.status)).length;
  return panel('sectionNav', 'start', t('kb.section'), `<nav class="snav" aria-label="${t('kb.section')}"><h2>${t('kb.section')}</h2>
    <a href="#/kb" ${active === 'kb' ? 'aria-current="page"' : ''}>${icon('book', 16)}${t('kb.title')}<span class="n num">${fa(state.kbRows.length)}</span></a>
    <a href="#/kb" class="sub">${t('kb.needsAction')}<span class="n num">${fa(n)}</span></a>
    <a href="#/kb/quality" ${active === 'quality' ? 'aria-current="page"' : ''}>${icon('sparkle', 16)}${t('quality.title')}</a></nav>`);
}
function kbView() {
  const f = state.kbFilter;
  const rows = state.kbRows.filter((r) => (f === 'all' ? true : f === 'needs' ? ['review', 'conflict', 'expired'].includes(r.status) : r.status === f));
  const sel = state.kbRows.find((r) => r.id === state.kbSel) ?? rows[0];
  const filters = [['all', t('customers.filters.all')], ['needs', t('kb.needsAction')], ['live', t('kb.status.live')], ['shadow', t('kb.status.shadow')], ['retired', t('kb.status.retired')]];
  const list = `<div class="list-wrap">
    ${header(t('kb.title'), [['#/kb', 'kb.section']], '', `<button class="btn secondary" data-act="import">${icon('upload', 16)}${t('kb.import')}</button><button class="btn primary" data-act="newKb">${t('kb.new')}</button>${toggleBtn('preview', 'end', t('kb.preview'))}`)}
    <div style="padding:var(--space-3) var(--space-6)" class="chips">${filters.map(([k, l]) => `<button class="chip" data-kf="${k}" aria-pressed="${f === k}">${l}</button>`).join('')}</div>
    <div class="scroll">${rows.length ? `<table class="tbl"><thead><tr><th>${t('kb.cols.title')}</th><th>${t('kb.cols.status')}</th><th class="p2">${t('kb.cols.category')}</th><th class="p3">${t('kb.cols.uses')}</th><th class="p3">${t('kb.cols.resolveRate')}</th><th class="p2">${t('kb.cols.reviewed')}</th><th class="acts"><span class="sr-only">${t('kb.cols.actions')}</span></th></tr></thead>
    <tbody>${rows.map((r) => `<tr data-kb="${r.id}" aria-selected="${sel && r.id === sel.id}" tabindex="0"><td class="t">${esc(r.title)}<br><small class="muted num">${r.id}${r.hc ? '' : ` · ${t('kb.agentOnly')}`}</small></td>
      <td><span class="badge ${KB_BADGE[r.status]}">${t(`kb.status.${r.status}`)}</span></td><td class="p2">${cat(r.cat)}</td><td class="p3 num">${fa(r.uses)}</td><td class="p3 num">${r.rate == null ? '—' : `${fa(r.rate)}٪`}</td><td class="p2 num muted">${r.reviewed}</td>
      <td class="acts"><button class="btn ghost ibtn sm" data-rowmenu="${r.id}" aria-haspopup="menu" aria-label="${t('common.more')}: ${esc(r.title)}">${icon('more', 16)}</button></td></tr>`).join('')}</tbody></table>`
      : `<div class="empty">${icon('book')}<p>${t('kb.filterEmpty')}</p></div>`}</div>
  </div>`;
  const prev = sel ? `<div class="pnl-h"><h2>${t('kb.preview')}</h2></div><div class="scroll prev-body">
    ${sel.status === 'review' ? `<div class="diag ok" style="background:var(--color-ai-bg);border-color:var(--color-ai-border)"><div class="hd" style="color:var(--color-accent-text)">${icon('sparkle', 16)}${t('kb.learnedFrom', { n: sel.learned[0], agents: sel.learned[1] })}</div><div><button class="btn primary sm" data-act="approve">${t('kb.approve')}</button></div></div>` : ''}
    <span class="lbl">${t('kb.previewBot')}</span>
    <div class="bot-mock"><div class="q">${D.KB_PREVIEW.q}</div><div class="a">${D.KB_PREVIEW.a}</div><span class="src">${t('bot.source')}: <span class="num">${sel.id}</span></span></div>
    <span class="lbl">${t('kb.variants')}</span><div class="chips" style="flex-wrap:wrap">${D.KB_PREVIEW.variants.map((v) => `<span class="badge">${v}</span>`).join('')}</div>
    <button class="btn secondary" data-act="editKb">${icon('edit', 16)}${t('common.edit')}</button>
  </div>` : '';
  return `<div class="body">${kbNav('kb')}${list}${panel('preview', 'end', t('kb.preview'), prev)}</div>`;
}
function kbEditor(r) {
  const body = `<div class="field"><label for="e-q">${t('kb.cols.title')}</label><input class="input" id="e-q" value="${esc(r?.title ?? '')}"></div>
    <div class="field"><span class="lbl">${t('kb.variants')}</span>${D.KB_PREVIEW.variants.map((v, i) => `<input class="input" aria-label="${t('kb.variants')} ${fa(i + 1)}" value="${v}">`).join('')}<button type="button" class="btn ghost sm" style="justify-self:start">${t('kb.addVariant')}</button></div>
    <div class="field"><label for="e-a">${t('kb.answer')}</label><textarea class="textarea" id="e-a" rows="5">${r ? D.KB_PREVIEW.a : ''}</textarea></div>
    <div class="field"><label for="e-c">${t('kb.cols.category')}</label><select class="select" id="e-c">${['C1', 'C2', 'B1', 'B3', 'B4', 'TV'].map((c) => `<option ${c === r?.cat ? 'selected' : ''}>${t(`category.${c}`)}</option>`).join('')}</select></div>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="lbl">${t('kb.audience')}</legend><div class="seg"><button type="button" aria-pressed="${r?.hc !== false}">${t('kb.audienceCustomer')}</button><button type="button" aria-pressed="${r?.hc === false}">${t('kb.agentOnly')}</button></div></fieldset>
    <div class="field"><label for="e-r">${t('kb.reviewDate')}</label><input class="input num" id="e-r" value="۱۵ اسفند ۱۴۰۵"></div>`;
  dialog('dlg-kb', r ? t('common.edit') : t('kb.new'), body, `<button class="btn primary" value="ok">${t('common.save')}</button><button class="btn ghost" value="cancel">${t('common.cancel')}</button>`, 'drawer');
}
function deleteKb(id) {
  const r = state.kbRows.find((x) => x.id === id);
  const d = dialog('dlg-del', t('kb.delete.confirmTitle', { title: r.title }), `<p style="margin:0">${t('kb.delete.confirm')}</p>`, `<button class="btn danger" value="ok">${t('kb.delete.action')}</button><button class="btn ghost" value="cancel" autofocus>${t('common.cancel')}</button>`);
  $('form', d).addEventListener('submit', (e) => {
    if (e.submitter?.value !== 'ok') return;
    const before = state.kbRows;
    state.kbRows = before.filter((x) => x.id !== id);
    render();
    toast(t('kb.deleted'), t('common.undo'), () => { state.kbRows = before; render(); }, 8000);
  });
}
function qualityView() {
  const levels = ['off', 'suggest', 'bot', 'tool'];
  return `<div class="body">${kbNav('quality')}<div class="list-wrap">
    ${header(t('quality.title'), [['#/kb', 'kb.section']], '', `<button class="btn ${state.aiOn ? 'danger' : 'secondary'}" data-act="kill">${icon('power', 16)}${t(state.aiOn ? 'quality.killSwitch' : 'quality.killSwitchOn')}</button>`)}
    <div class="page"><div class="panel"><table class="tbl"><thead><tr><th>${t('category.label')}</th><th>${t('quality.title')}</th><th>${t('quality.gate', { n: '' }).trim()}</th><th></th></tr></thead><tbody>
    ${state.quality.map((q, i) => `<tr><td>${cat(q.cat)}</td><td><div class="seg" role="group" aria-label="${t(`category.${q.cat}`)}">${levels.map((l) => `<button data-lv="${i}:${l}" aria-pressed="${q.level === l}" ${l === 'tool' || !state.aiOn ? `disabled title="${t('quality.toolV4')}"` : ''}>${t(`quality.level.${l}`)}</button>`).join('')}</div></td>
      <td class="num">${q.gate ? t('quality.gate', { n: q.gate }) : '—'}</td>
      <td>${q.downgraded ? `<span class="badge warning">${t('quality.autoDowngraded', { level: t('quality.level.suggest'), time: q.downgraded })}</span>` : q.gate >= 45 ? `<span class="badge success">${t('quality.healthy')}</span>` : ''}</td></tr>`).join('')}
    </tbody></table></div></div></div></div>`;
}

/* ---------------- Settings (SCR-10) ---------------- */
function settingsView() {
  const nav = panel('sectionNav', 'start', t('settings.title'), `<nav class="snav" aria-label="${t('settings.title')}"><h2>${t('settings.title')}</h2>
    ${['hours', 'users', 'sla', 'macros', 'audit'].map((k) => `<a href="#/settings" ${k === 'hours' ? 'aria-current="page"' : ''}>${t(`settings.${k}`)}</a>`).join('')}</nav>`);
  return `<div class="body">${nav}<div class="list-wrap">${header(t('settings.hours'), [['#/settings', 'settings.title']])}
    <form class="page" data-form="hours" style="max-width:640px"><div class="panel"><table class="tbl"><thead><tr><th>${t('settings.day')}</th><th>${t('settings.open')}</th><th>${t('settings.close')}</th></tr></thead><tbody>
    ${D.HOURS.map(([d, o, c]) => `<tr><td class="t">${d}</td>${o ? `<td><input class="input num" aria-label="${d} ${t('settings.open')}" value="${o}" style="width:100px"></td><td><input class="input num" aria-label="${d} ${t('settings.close')}" value="${c}" style="width:100px"></td>` : `<td colspan="2"><span class="badge">${t('settings.closed')}</span></td>`}</tr>`).join('')}
    </tbody></table></div><div><button class="btn primary">${t('common.save')}</button></div></form></div></div>`;
}

/* ---------------- Palette (SCR-04) ---------------- */
function goResult(target) {
  const [kind, id] = target.split(':');
  if (kind === 'conv') { openConv(id); return; }
  if (kind === 'cust') { if (id === D.CUSTOMER.id) openConv('CNV-20481'); else { state.custSel = id; location.hash = '#/lookup/customers'; render(); } return; }
  openRecord(kind, id);
}
function openConv(id) {
  state.conv = id;
  if (location.hash === '#/work') render(); else location.hash = '#/work';
}
function palette() {
  document.getElementById('dlg-pal')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog id="dlg-pal" class="palette" aria-label="${t('nav.search')}"><div class="pi">${icon('search')}<input id="pal-q" role="combobox" aria-expanded="true" aria-controls="pal-l" autocomplete="off" placeholder="${t('search.placeholder')}"><span class="kbd">Esc</span></div><div id="pal-l" role="listbox"></div><div class="ft"><span><span class="kbd">↑↓</span></span><span><span class="kbd">Enter</span></span><span>${t('shortcuts.open')}</span></div></dialog>`);
  const d = document.getElementById('dlg-pal');
  const input = $('#pal-q', d);
  let sel = 0;
  const opts = () => $$('.opt', d);
  const mark = () => { opts().forEach((o, i) => o.setAttribute('aria-selected', i === sel)); input.setAttribute('aria-activedescendant', `po-${sel}`); opts()[sel]?.scrollIntoView({ block: 'nearest' }); };
  const draw = () => {
    let i = 0;
    const groups = searchGroups(input.value);
    $('#pal-l', d).innerHTML = groups.length ? groups.map(([k, items]) => `<div class="grp" role="group" aria-label="${t(k)}"><h3>${t(k)}</h3>${items.map((x) => `<div class="opt" role="option" id="po-${i++}" data-go="${x.go}">${x.ic}<span style="flex:1">${x.a}</span>${x.b}</div>`).join('')}</div>`).join('')
      : `<p class="empty" style="padding:var(--space-6)">${t('search.empty')}</p>`;
    sel = 0; mark();
  };
  const go = (el) => {
    if (!el) return;
    d.close();
    goResult(el.dataset.go);
  };
  input.addEventListener('input', draw);
  input.addEventListener('keydown', (e) => {
    const n = opts().length;
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % n; mark(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + n) % n; mark(); }
    if (e.key === 'Enter') { e.preventDefault(); go(opts()[sel]); }
  });
  d.addEventListener('click', (e) => { if (e.target === d) { d.close(); return; } go(e.target.closest('.opt')); });
  d.addEventListener('close', () => d.remove());
  draw();
  d.showModal();
}

/* ---------------- Menus & toasts ---------------- */
function menu(anchor, items) {
  document.getElementById('menu')?.remove();
  const r = anchor.getBoundingClientRect();
  document.body.insertAdjacentHTML('beforeend', `<div id="menu" class="menu" role="menu" style="top:${r.bottom + 4}px;left:${Math.max(8, r.left)}px">${items.map(([l, ic, fn, cls], i) => `<button role="menuitem" data-mi="${i}" class="${cls ?? ''}" tabindex="-1">${icon(ic, 16)}${l}</button>`).join('')}</div>`);
  const m = document.getElementById('menu');
  const btns = $$('button', m);
  btns[0].focus();
  const close = () => { m.remove(); document.removeEventListener('pointerdown', outside); anchor.focus(); };
  const outside = (e) => { if (!m.contains(e.target)) close(); };
  setTimeout(() => document.addEventListener('pointerdown', outside));
  m.addEventListener('keydown', (e) => {
    const idx = btns.indexOf(document.activeElement);
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowDown') btns[(idx + 1) % btns.length].focus();
    if (e.key === 'ArrowUp') btns[(idx - 1 + btns.length) % btns.length].focus();
  });
  btns.forEach((b, i) => b.addEventListener('click', () => { close(); items[i][2](); }));
}
function toast(text, actionLabel, onAction, ms = 4000) {
  const box = $('.toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${icon('checkCircle', 16)}<span class="sp">${text}</span>${actionLabel ? `<button class="btn ghost sm">${actionLabel}</button>` : ''}`;
  box.append(el);
  const tm = setTimeout(() => el.remove(), ms);
  el.querySelector('button')?.addEventListener('click', () => { clearTimeout(tm); el.remove(); onAction(); });
}

/* ---------------- Events ---------------- */
const ACTIONS = {
  ...REPORT_ACTIONS,
  palette, theme: () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('proto.theme', state.theme); document.documentElement.dataset.theme = state.theme; render(); },
  status: (el) => menu(el, ['available', 'break', 'offline'].map((s) => [t(`status.${s}`), 'activity', () => { state.status = s; render(); }])),
  resolve: wrapupDialog, escalate: escalateDialog,
  sendOtp: () => { state.identity = 'sent'; render(); $('#otp')?.focus(); },
  followup: () => toast(t('conv.followUp')),
  convMenu: (el) => menu(el, [[t('conv.transfer'), 'forward', () => {}], [t('conv.call'), 'phone', () => {}], [t('conv.kbGap'), 'book', () => toast(t('conv.kbGap'))], [t('conv.block'), 'lock', () => {}, 'danger']]),
  myEsc: myEscDrawer,
  next: () => { const q = allQueue().find((x) => x.mine && !x.live); if (q) openConv(q.id); else toast(t('dash.nextEmpty')); },
  linkSimilar: () => {
    const conv = state.conv;
    document.getElementById('dlg-flm')?.close();
    setFlm(conv, { id: D.SIMILAR.id, status: 'in_review', linked: true, count: D.SIMILAR.count + 1, title: D.SIMILAR.title });
    addSys(conv, t('flm.sysLinked', { id: D.SIMILAR.id }));
    render();
    toast(t('flm.linked', { id: D.SIMILAR.id }));
  },
  flmToggle: () => { state.flmDown = !state.flmDown; render(); if (!state.flmDown) flmRetryQueued(); },
  flmRetry: () => { if (state.flmDown) { toast(t('flm.queued')); return; } flmRetryQueued(); },
  flmNext: () => { const k = nextFlmConv(); if (!k) return; const x = state.flm[k]; flmWebhook(k, FLM_FLOW[FLM_FLOW.indexOf(x.status) + 1]); },
  ring: () => setCall('ringing'), answer: () => setCall('active'), decline: () => setCall(null),
  hangup: () => setCall('acw'),
  goToCall: () => { state.conv = D.CALL.id; state.route = '#/work'; history.replaceState(null, '', '#/work'); render(); },
  acwForm: () => { ACTIONS.goToCall(); $('#a-cat')?.focus(); },
  txToggle: () => { state.txHidden = !state.txHidden; render(); $('[data-act="txToggle"]')?.focus(); },
  aiInsert: () => { const s = D.AI[state.conv]; if (!s) return; state.composer = 'reply'; state.draft = s.text; setAi(state.conv, { status: 'inserted' }); render(); const c = $('#cmp'); c?.focus(); c?.setSelectionRange(c.value.length, c.value.length); },
  aiUsed: () => { setAi(state.conv, { status: 'used' }); render(); toast(t('ai.thanks')); },
  aiDismiss: () => { const n = aiState(state.conv).dismissals + 1; setAi(state.conv, { status: n >= 3 ? 'silenced' : 'dismissed', dismissals: n }); render(); toast(t(n >= 3 ? 'ai.silenced' : 'ai.dismissed')); },
  aiShow: () => { setAi(state.conv, { status: 'show' }); render(); },
  mute: (el) => { const on = el.getAttribute('aria-pressed') !== 'true'; el.setAttribute('aria-pressed', on); el.innerHTML = `${icon(on ? 'micOff' : 'mic', 16)}${t(on ? 'call.unmute' : 'call.mute')}`; },
  incident: incidentDialog,
  newKb: () => kbEditor(null), editKb: () => kbEditor(state.kbRows.find((r) => r.id === state.kbSel)),
  approve: () => { state.kbRows = state.kbRows.map((r) => (r.id === state.kbSel ? { ...r, status: 'live' } : r)); render(); toast(t('kb.status.live')); },
  import: () => toast(t('kb.import')),
  kill: () => { state.aiOn = !state.aiOn; state.quality = state.quality.map((q) => (state.aiOn ? q : { ...q, level: 'off' })); if (state.aiOn) state.quality = D.QUALITY; render(); },
  openFile: () => { location.hash = '#/work'; },
  guide: () => toast(t('case.guide')),
};

function bind() {
  const root = $('#app');
  bindPanels(root);
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-act]');
  if (a && ACTIONS[a.dataset.act] && !a.disabled) { e.preventDefault(); ACTIONS[a.dataset.act](a); return; }
  if (onReportsClick(e)) return;
  const tg = e.target.closest('[data-toggle]'); if (tg) { togglePanel(tg.dataset.toggle); return; }
  // Admin panel deep link (D-41): audit first, then a new tab. The prototype has no real panel URL, so it only confirms.
  const ad = e.target.closest('[data-admin]'); if (ad) { e.stopPropagation(); toast(t('admin.opened')); return; }
  const cp = e.target.closest('[data-copy]'); if (cp) { navigator.clipboard?.writeText(cp.dataset.copy).catch(() => {}); toast(t('lookup.copied')); return; }
  const of = e.target.closest('[data-openfile]'); if (of) { document.getElementById('dlg-rec')?.close(); const id = of.dataset.openfile; if (id === D.CUSTOMER.id) { state.conv = 'CNV-20481'; location.hash = '#/work'; } else { state.custSel = id; location.hash = '#/lookup/customers'; } render(); return; }
  const lc = e.target.closest('[data-lkcust]'); if (lc) { state.lk = { f: { cust: lc.dataset.lkcust } }; return; }
  const lkc = e.target.closest('[data-lkc]'); if (lkc) { const [k, v] = lkc.dataset.lkc.split(':'); state.lk = { f: { ...state.lk.f, [k]: v || undefined } }; render(); return; }
  if (e.target.closest('[data-lkclear]')) { state.lk = { f: {} }; render(); $('.lk-bar input')?.focus(); return; }
  const rec = e.target.closest('[data-rec]'); if (rec) { const [k, ...rest] = rec.dataset.rec.split(':'); openRecord(k, rest.join(':')); return; }
  const qf = e.target.closest('[data-qf]'); if (qf) { state.queueFilter = qf.dataset.qf; if (state.route === '#/work') render(); else location.hash = '#/work'; return; }
  const gc = e.target.closest('[data-goconv]'); if (gc) { openConv(gc.dataset.goconv); return; }
  const gr = e.target.closest('[data-goresult]'); if (gr) { goResult(gr.dataset.goresult); return; }
  const cf = e.target.closest('[data-cf]'); if (cf) { state.custFilter = cf.dataset.cf; render(); return; }
  const kf = e.target.closest('[data-kf]'); if (kf) { state.kbFilter = kf.dataset.kf; render(); return; }
  const out = e.target.closest('#acw-form [data-out]'); if (out) { $$('#acw-form [data-out]').forEach((x) => x.setAttribute('aria-pressed', x === out)); return; }
  const md = e.target.closest('[data-mode]'); if (md) { state.composer = md.dataset.mode; render(); $('#cmp')?.focus(); return; }
  const lv = e.target.closest('[data-lv]'); if (lv) { const [i, l] = lv.dataset.lv.split(':'); state.quality = state.quality.map((q, j) => (j === +i ? { ...q, level: l } : q)); render(); return; }
  const rm = e.target.closest('[data-rowmenu]');
  if (rm) { e.stopPropagation(); const id = rm.dataset.rowmenu; menu(rm, [[t('common.edit'), 'edit', () => { state.kbSel = id; ACTIONS.editKb(); }], [t('kb.delete.action'), 'trash', () => deleteKb(id), 'danger']]); return; }
  const kb = e.target.closest('[data-kb]'); if (kb) { state.kbSel = kb.dataset.kb; render(); return; }
  const cv = e.target.closest('[data-conv]'); if (cv) { if (cv.dataset.conv !== state.conv) state.draft = ''; state.conv = cv.dataset.conv; state.identity = 'unverified'; if (isPhone() && cv.closest('#pnl-queue')) localStorage.setItem('proto.panel.queue.closed', '1'); render(); }
});
document.addEventListener('submit', (e) => {
  const f = e.target.dataset.form;
  if (f === 'otp') {
    e.preventDefault();
    const v = $('#otp').value.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
    if (v === '12345') { state.identity = 'verified'; render(); toast(t('case.identity.otp_verified')); }
    else { const er = $('#otp-err'); er.hidden = false; er.querySelector('span').textContent = t('auth.totpInvalid'); $('#otp').setAttribute('aria-invalid', 'true'); }
  }
  if (f === 'composer') {
    e.preventDefault(); const v = $('#cmp').value.trim(); if (!v) return;
    D.THREAD.push(state.composer === 'note' ? { kind: 'note', text: v, by: D.ME.name, at: '۱۰:۵۳' } : { kind: 'out', text: v, by: D.ME.name, at: '۱۰:۵۳' });
    // Outcome signal for the assistant: sent as drafted = used, changed = edited (AiSuggestion.outcome).
    if (aiState(state.conv).status === 'inserted') setAi(state.conv, { status: 'used', outcome: v === D.AI[state.conv]?.text ? 'used' : 'edited' });
    state.draft = ''; render();
  }
  if (f === 'callnote') { e.preventDefault(); const v = $('#cmp').value.trim(); if (!v) return; state.callNotes = [...state.callNotes, v]; render(); $('#cmp')?.focus(); }
  if (f === 'acw') { e.preventDefault(); state.conv = 'CNV-20481'; setCall(null); toast(t('call.acwDone')); }
  if (f === 'hours') { e.preventDefault(); toast(t('common.save')); }
});
let lkTimer = 0;
const setLkFilter = (el) => { state.lk = { f: { ...state.lk.f, [el.dataset.lkf]: el.value.trim() || undefined } }; render(); };
document.addEventListener('change', (e) => { if (e.target.matches('select[data-lkf]')) setLkFilter(e.target); else onReportsChange(e); });
document.addEventListener('input', (e) => {
  if (e.target.matches('input[data-lkf]')) { clearTimeout(lkTimer); const el = e.target; lkTimer = setTimeout(() => setLkFilter(el), 300); return; }
  if (e.target.id !== 'cmp') return;
  if (e.target.closest('[data-form="composer"]')) state.draft = e.target.value;
  const m = D.MACROS.find((x) => e.target.value.endsWith(x.key));
  if (m) { e.target.value = e.target.value.replace(m.key, m.text); state.draft = e.target.value; }
});
document.addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette(); return; }
  if (e.altKey && (e.code === 'BracketLeft' || e.code === 'BracketRight')) {
    e.preventDefault();
    const start = e.code === 'BracketLeft';
    const p = $(`.pnl.${start ? 'start' : 'end'}`); if (p) togglePanel(p.dataset.panel); return;
  }
  if (e.altKey && e.key === 'Enter' && $('[data-act="aiInsert"]')) { e.preventDefault(); ACTIONS.aiInsert(); return; }
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && state.route === '#/work' && state.conv !== D.CALL.id) { e.preventDefault(); wrapupDialog(); return; }
  if (typing || document.querySelector('dialog[open]')) return;
  const tr = document.activeElement?.closest?.('tr[data-rec]');
  if (tr && e.key === 'Enter') { e.preventDefault(); tr.click(); return; }
  if (tr && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); (e.key === 'ArrowDown' ? tr.nextElementSibling : tr.previousElementSibling)?.focus(); return; }
  if (e.key === '/') { e.preventDefault(); const dq = document.getElementById('dash-q'); if (dq) dq.focus(); else palette(); }
  if (state.route === '#/dash' && (e.key === 'n' || e.key === 'N')) { e.preventDefault(); ACTIONS.next(); return; }
  if (state.route === '#/work' && (e.key === 'j' || e.key === 'k')) {
    const rows = queueRows(); const i = rows.findIndex((r) => r.id === state.conv);
    const n = rows[Math.max(0, Math.min(rows.length - 1, i + (e.key === 'j' ? 1 : -1)))];
    if (n) { state.conv = n.id; render(); $(`[data-conv="${n.id}"]`)?.focus(); }
  }
});
// Old addresses keep working: customers moved into lookup (D-53), live team into reports (D-55).
const MOVED = { '#/customers': '#/lookup/customers', '#/lead': '#/reports/live' };
window.addEventListener('hashchange', () => { const moved = MOVED[location.hash]; if (moved) { location.replace(moved); return; } state.route = location.hash || '#/dash'; render(); $('#main')?.focus(); });

function render() {
  const ae = document.activeElement;
  const keep = ae?.dataset?.act;
  const keepId = !keep && ae?.id && ae.closest('#app') ? ae.id : null;
  const sel = keepId && 'selectionStart' in ae ? [ae.selectionStart, ae.selectionEnd] : null;
  $('#app').innerHTML = shell();
  document.body.classList.toggle('has-dock', state.call === 'active' || state.call === 'acw');
  bind();
  const th = $('.thread'); if (th) th.scrollTop = th.scrollHeight;
  initDashSearch();
  if (keep) $(`[data-act="${keep}"]`)?.focus();
  if (keepId) { const el = document.getElementById(keepId); el?.focus(); if (sel && el?.setSelectionRange) el.setSelectionRange(...sel); }
}

initReports({ leadBody: () => leadBody(), cat, t, fa, esc, icon, D, state, render: () => render(), toast: (...a) => toast(...a) });
initLookup({ customersBody: () => customersBody(), t, fa, esc, icon, D, state, render: () => render(), toast: (...a) => toast(...a), dialog: (...a) => dialog(...a), $, $$ });

async function boot() {
  document.documentElement.dataset.theme = state.theme;
  try {
    FA = await (await fetch('../locales/fa.json')).json();
  } catch (err) {
    $('#app').textContent = 'locales/fa.json'; // cannot translate without the file itself
    throw err;
  }
  document.title = `${t('nav.dash')} · ${t('app.name')}`;
  if (MOVED[location.hash]) history.replaceState(null, '', MOVED[location.hash]);
  state.route = location.hash || '#/dash';
  render();
}
boot();
