// Lookup (SCR-15, merged with customers per D-53) + admin panel links (D-41) + record drawer, file sections and search groups built on the same data.
// Read-only by design (D-37). Wired from app.js through initLookup(ctx) to avoid a circular import.
let X = null; // { t, fa, esc, icon, D, state, render, toast, dialog, $, $$ }

export function initLookup(ctx) { X = ctx; }

const money = new Intl.NumberFormat('fa-IR');
const DIGITS = '۰۱۲۳۴۵۶۷۸۹';
// Persian and Latin digits are the same input (normalizeDigits); spaces and dashes are ignored.
export const norm = (s) => String(s ?? '').replace(/[۰-۹]/g, (d) => DIGITS.indexOf(d)).replace(/[\s\-–]/g, '').toLowerCase();
const has = (hay, q) => norm(hay).includes(norm(q));

export const TABS = [
  ['customers', 'customers', 'lookup.tabs.customers'],
  ['transactions', 'transactions', 'lookup.tabs.transactions'],
  ['giftCodes', 'gift-codes', 'lookup.tabs.giftCodes'],
  ['content', 'content', 'lookup.tabs.content'],
  ['live', 'live-channels', 'lookup.tabs.live'],
];
const TAB_KEYS = { customers: [], transactions: ['cust', 'ref', 'phone', 'method', 'status'], giftCodes: ['code', 'partner', 'gstatus'], content: ['title', 'type', 'screening'], live: ['ltitle', 'publish'] };
const isActive = (tab) => TAB_KEYS[tab].some((k) => X.state.lk.f[k] && X.state.lk.f[k] !== 'all');
const TONE = { success: 'success', pending: 'warning', failed: 'danger', active: 'success', used: '', expired: 'warning', inactive: '', published: 'success', unpublished: '', blocked: 'danger' };

export function tabFromRoute(route) {
  const slug = route.split('/')[2];
  return (TABS.find(([, s]) => s === slug) ?? TABS[0])[0];
}
const custName = (id) => X.D.CUSTOMERS.find((c) => c.id === id)?.name;
const badge = (key, status) => `<span class="badge ${TONE[status] ?? ''}">${X.t(`${key}.${status}`)}</span>`;

/* ---------- admin panel link (D-41) ---------- */
export function adminLink(kind, id, { compact = false } = {}) {
  const { t, icon } = X;
  return compact
    ? `<button type="button" class="btn ghost ibtn sm" data-admin="${kind}:${id}" aria-label="${t('admin.open')}" title="${t('admin.hint')}">${icon('external', 16)}</button>`
    : `<button type="button" class="btn ghost sm admin-link" data-admin="${kind}:${id}" title="${t('admin.hint')}">${icon('external', 16)}${t('admin.open')}</button>`;
}

/* ---------- filtering ---------- */
function rows(tab) {
  const { D, state } = X;
  const f = state.lk.f;
  if (tab === 'transactions') {
    return D.TXNS.filter((x) => (f.cust ? x.cust === f.cust : true)
      && (f.ref ? has(x.ref, f.ref) || has(x.gatewayRef, f.ref) : true)
      && (f.phone ? has(x.phone.replace(/•+/, ''), f.phone.slice(-4)) : true)
      && (f.status && f.status !== 'all' ? x.status === f.status : true)
      && (f.method ? x.method === f.method : true)
      && (isActive('transactions') ? true : x.today));
  }
  if (tab === 'giftCodes') {
    return D.GIFTS.filter((x) => (f.code ? has(x.code, f.code) || has(x.group, f.code) : true)
      && (f.partner ? x.partner === f.partner : true)
      && (f.gstatus && f.gstatus !== 'all' ? x.status === f.gstatus : true));
  }
  if (tab === 'content') {
    return D.CONTENT.filter((x) => (f.title ? has(x.fa, f.title) || has(x.en, f.title) : true)
      && (f.type ? x.type === f.type : true)
      && (f.screening && f.screening !== 'all' ? x.screening === f.screening : true));
  }
  return D.LIVE.filter((x) => (f.ltitle ? has(x.title, f.ltitle) : true)
    && (f.publish && f.publish !== 'all' ? (f.publish === 'published') === x.published : true));
}

/* ---------- page ---------- */
const textF = (key, label) => `<div class="lk-f"><label for="lkf-${key}">${label}</label><input class="input num" id="lkf-${key}" data-lkf="${key}" value="${X.esc(X.state.lk.f[key] ?? '')}" autocomplete="off"></div>`;
const selectF = (key, label, opts) => `<div class="lk-f"><label for="lkf-${key}">${label}</label><select class="select" id="lkf-${key}" data-lkf="${key}"><option value="">${X.t('lookup.f.any')}</option>${opts.map(([v, l]) => `<option value="${v}" ${X.state.lk.f[key] === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div>`;
const chipsF = (key, label, values, labelKey) => `<div class="lk-f"><span class="lbl">${label}</span><div class="chips" role="group" aria-label="${label}">${['all', ...values].map((v) => `<button type="button" class="chip" id="lkc-${key}-${v}" data-lkc="${key}:${v}" aria-pressed="${(X.state.lk.f[key] ?? 'all') === v}">${v === 'all' ? X.t('lookup.f.any') : X.t(`${labelKey}.${v}`)}</button>`).join('')}</div></div>`;

function filters(tab) {
  const { t, D } = X;
  if (tab === 'transactions') {
    return [textF('ref', t('lookup.f.ref')), textF('phone', t('lookup.f.phone')),
      selectF('method', t('lookup.f.method'), ['bank_gateway', 'wallet', 'gift_code'].map((m) => [m, t(`lookup.method.${m}`)])),
      chipsF('status', t('lookup.f.status'), ['success', 'pending', 'failed'], 'lookup.status')].join('');
  }
  if (tab === 'giftCodes') {
    return [textF('code', t('lookup.f.code')), selectF('partner', t('lookup.f.partner'), [...new Set(D.GIFTS.map((g) => g.partner))].map((p) => [p, p])),
      chipsF('gstatus', t('lookup.f.status'), ['active', 'used', 'expired'], 'lookup.status')].join('');
  }
  if (tab === 'content') {
    return [textF('title', t('lookup.f.title')), selectF('type', t('lookup.f.type'), ['movie', 'series'].map((v) => [v, t(`lookup.type.${v}`)])),
      chipsF('screening', t('lookup.f.screening'), ['on_site', 'coming_soon', 'hidden'], 'lookup.screening')].join('');
  }
  return [textF('ltitle', t('lookup.f.title')), chipsF('publish', t('lookup.f.publish'), ['published', 'unpublished'], 'lookup.status')].join('');
}

function head(tab) {
  const c = (k, cls = '') => `<th scope="col" class="${cls}">${X.t(`lookup.cols.${k}`)}</th>`;
  const cols = {
    transactions: [c('time'), c('customer'), c('plan', 'p2'), c('amount'), c('method', 'p2'), c('status')],
    giftCodes: [c('code'), c('partner'), c('plan', 'p2'), c('discount', 'p3'), c('expires', 'p2'), c('uses'), c('status')],
    content: [c('title'), c('type'), c('year', 'p2'), c('age', 'p3'), c('screening'), c('status', 'p2')],
    live: [c('title'), c('publish'), c('status'), c('access')],
  }[tab];
  return `<tr>${cols.join('')}<th class="acts"><span class="sr-only">${X.t('admin.open')}</span></th></tr>`;
}

function row(tab, x) {
  const { t, esc, fa } = X;
  const kind = { transactions: 'txn', giftCodes: 'gift', content: 'content', live: 'live' }[tab];
  const id = kind === 'gift' ? x.code : x.id;
  const tr = (cells) => `<tr tabindex="0" data-rec="${kind}:${id}">${cells}<td class="acts">${adminLink(kind, id, { compact: true })}</td></tr>`;
  if (tab === 'transactions') {
    const who = x.cust ? `<b>${esc(custName(x.cust))}</b>` : `<span class="badge warning">${t('lookup.noAccount')}</span>`;
    return tr(`<td class="num muted">${x.at}</td><td>${who}<br><bdi dir="ltr" class="num muted">${x.phone}</bdi></td><td class="p2">${x.plan}</td><td class="num">${money.format(x.amount)}</td><td class="p2">${t(`lookup.method.${x.method}`)}</td><td>${badge('lookup.status', x.status)}${x.minutes ? `<br><small class="num muted">${t('common.minutes', { n: x.minutes })}</small>` : ''}</td>`);
  }
  if (tab === 'giftCodes') {
    return tr(`<td><bdi dir="ltr" class="num code">${x.code}</bdi></td><td>${esc(x.partner)}</td><td class="p2">${x.plan}</td><td class="p3 num">${fa(x.discount)}٪</td><td class="p2 num">${x.expires}</td><td class="num">${t('lookup.uses', { a: x.used, b: x.max })}</td><td>${badge('lookup.status', x.status)}</td>`);
  }
  if (tab === 'content') {
    return tr(`<td><b>${esc(x.fa)}</b><br><bdi dir="ltr" class="muted">${esc(x.en)}</bdi></td><td>${t(`lookup.type.${x.type}`)}</td><td class="p2 num">${x.year}</td><td class="p3 num">${x.age}</td><td><span class="badge ${x.screening === 'on_site' ? 'success' : x.screening === 'coming_soon' ? 'info' : ''}">${t(`lookup.screening.${x.screening}`)}</span></td><td class="p2">${badge('lookup.status', x.status)}</td>`);
  }
  return tr(`<td><b>${esc(x.title)}</b></td><td>${badge('lookup.status', x.published ? 'published' : 'unpublished')}</td><td>${badge('lookup.status', x.status)}</td><td>${t(`lookup.access.${x.access}`)}</td>`);
}

export function lookupView(header) {
  const { t, state, icon, esc } = X;
  const tab = tabFromRoute(state.route);
  const list = tab === 'customers' ? [] : rows(tab);
  const f = state.lk.f;
  const active = isActive(tab);
  const custChip = tab === 'transactions' && f.cust ? `<button type="button" class="chip" aria-pressed="true" data-lkc="cust:" id="lkc-cust">${esc(custName(f.cust))} ${icon('x', 16)}</button>` : '';
  return `${header(t('lookup.title'), null, `<span class="hint">${icon('lock', 16)} ${t('lookup.readonly')}</span>`)}
  <div class="page lk">
    <div class="tabs" role="tablist" aria-label="${t('lookup.title')}">
      ${TABS.map(([k, slug, key]) => `<a class="tab" role="tab" href="#/lookup/${slug}" aria-selected="${k === tab}">${t(key)}</a>`).join('')}
    </div>
    ${tab === 'customers' ? X.customersBody() : `<div class="lk-bar">${filters(tab)}${custChip}${active ? `<button type="button" class="btn ghost sm" data-lkclear>${t('lookup.clear')}</button>` : ''}</div>
    <div class="panel list-wrap">
      <div class="lk-count hint" aria-live="polite">${!active && tab === 'transactions' ? `${t('lookup.recent')} · ` : ''}${t('lookup.count', { n: list.length })}</div>
      ${list.length ? `<table class="tbl"><thead>${head(tab)}</thead><tbody>${list.map((x) => row(tab, x)).join('')}</tbody></table>`
        : `<div class="empty">${icon('fileSearch')}<p>${t('lookup.empty')}</p>${active ? `<button type="button" class="btn secondary sm" data-lkclear>${t('lookup.clear')}</button>` : ''}</div>`}
    </div>`}
  </div>`;
}

/* ---------- record drawer (FR-CASE-12, FR-LOOK-06) ---------- */
const copyBtn = (label, value) => `<button type="button" class="btn ghost ibtn sm" data-copy="${X.esc(value)}" aria-label="${X.t('lookup.copy', { label })}">${X.icon('copy', 16)}</button>`;
const dl = (pairs) => `<dl class="kv rec">${pairs.filter(Boolean).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;

export function openRecord(kind, id) {
  const { t, D, esc, fa, icon, dialog } = X;
  let title = ''; let body = ''; let cust = null;
  if (kind === 'txn') {
    const x = D.TXNS.find((r) => r.id === id); if (!x) return;
    cust = x.cust;
    title = `${t('lookup.tabs.transactions')} · ${x.plan}`;
    const code = (v, l) => (v === '—' ? '—' : `<span class="code-row"><bdi dir="ltr" class="num code">${v}</bdi>${copyBtn(l, v)}</span>`);
    body = `${x.status === 'pending' ? `<div class="diag" role="status"><div class="hd">${icon('clock', 16)}<span>${t('case.diagnosis.paymentPending', { gateway: x.gateway, time: x.at })}</span></div><p class="hint" style="margin:0">${t('lookup.pendingHint', { n: x.minutes })}</p></div>` : ''}
      ${!x.cust ? `<div class="diag" role="status"><div class="hd">${icon('alertCircle', 16)}<span>${t('lookup.noAccount')}</span></div><p class="hint" style="margin:0">${t('lookup.noAccountHint')}</p></div>` : ''}
      ${dl([[t('lookup.cols.status'), badge('lookup.status', x.status)], [t('lookup.d.trackingCode'), code(x.ref, t('lookup.d.trackingCode'))], [t('lookup.d.gatewayRef'), code(x.gatewayRef, t('lookup.d.gatewayRef'))],
        [t('lookup.cols.amount'), `<span class="num">${money.format(x.amount)}</span>`], [t('lookup.cols.method'), t(`lookup.method.${x.method}`)], [t('lookup.d.gateway'), x.gateway],
        [t('lookup.cols.plan'), x.plan], [t('lookup.cols.time'), `<span class="num">${x.at}</span>`], [t('lookup.cols.customer'), x.cust ? esc(custName(x.cust)) : t('lookup.noAccount')],
        [t('lookup.d.phone'), `<bdi dir="ltr" class="num">${x.phone}</bdi>`], [t('lookup.d.id'), `<span class="num muted">${x.id}</span>`]])}`;
  } else if (kind === 'gift') {
    const x = D.GIFTS.find((r) => r.code === id); if (!x) return;
    cust = x.usedBy ?? null;
    title = `${t('lookup.tabs.giftCodes')} · ${x.partner}`;
    body = dl([[t('lookup.cols.status'), badge('lookup.status', x.status)], [t('lookup.cols.code'), `<span class="code-row"><bdi dir="ltr" class="num code">${x.code}</bdi>${copyBtn(t('lookup.cols.code'), x.code)}</span>`],
      [t('lookup.d.group'), `<bdi dir="ltr" class="num">${x.group}</bdi>`], [t('lookup.cols.partner'), esc(x.partner)], [t('lookup.d.planGranted'), x.plan],
      [t('lookup.cols.discount'), `<span class="num">${fa(x.discount)}٪</span>`], [t('lookup.cols.expires'), `<span class="num">${x.expires}</span>`], [t('lookup.cols.uses'), t('lookup.uses', { a: x.used, b: x.max })],
      x.usedBy && [t('lookup.d.usedBy'), `${esc(custName(x.usedBy))} · <bdi dir="ltr" class="num">${x.usedPhone}</bdi>`], x.usedBy && [t('lookup.d.usedAt'), `<span class="num">${x.usedAt}</span>`]]);
  } else if (kind === 'content') {
    const x = D.CONTENT.find((r) => r.id === id); if (!x) return;
    title = x.fa;
    body = `${dl([[t('lookup.d.titleEn'), `<bdi dir="ltr">${esc(x.en)}</bdi>`], [t('lookup.cols.type'), t(`lookup.type.${x.type}`)], [t('lookup.cols.year'), `<span class="num">${x.year}</span>`], [t('lookup.cols.age'), `<span class="num">${x.age}</span>`],
      [t('lookup.cols.status'), badge('lookup.status', x.status)], [t('lookup.cols.screening'), t(`lookup.screening.${x.screening}`)], x.episodes && [t('lookup.d.episodes'), t('lookup.d.episodesVal', { a: x.episodes[0], b: x.episodes[1] })],
      [t('lookup.d.id'), `<span class="num muted">${x.id}</span>`]])}<p class="hint">${icon('arrowUpLeft', 16)} ${t('lookup.unavailableHint')}</p>`;
  } else {
    const x = D.LIVE.find((r) => r.id === id); if (!x) return;
    title = x.title;
    body = dl([[t('lookup.cols.publish'), badge('lookup.status', x.published ? 'published' : 'unpublished')], [t('lookup.cols.status'), badge('lookup.status', x.status)], [t('lookup.cols.access'), t(`lookup.access.${x.access}`)], [t('lookup.d.id'), `<span class="num muted">${x.id}</span>`]]);
  }
  const foot = `${cust ? `<button type="button" class="btn secondary" data-openfile="${cust}">${icon('users', 16)}${t('lookup.openFile')}</button>` : ''}${adminLink(kind, id)}<div class="ph-sp"></div><button class="btn ghost" value="close">${t('common.close')}</button>`;
  const opener = document.activeElement;
  const d = dialog('dlg-rec', esc(title), body, foot, 'drawer');
  d.addEventListener('close', () => opener?.isConnected && opener.focus());
}

/* ---------- customer file sections (FR-CASE-01, FR-CASE-13) ---------- */
export function fileAccount(c) {
  const { t } = X;
  return `<dl class="kv"><dt>${t('case.email')}</dt><dd><bdi dir="ltr">${c.email}</bdi></dd><dt>${t('case.accountStatus')}</dt><dd>${badge('customers.account', c.account)}</dd><dt>${t('case.joined')}</dt><dd class="num">${c.joined}</dd></dl>
    <div>${adminLink('customer', c.id)}</div>`;
}
export function fileTxns(c) {
  const { t, D } = X;
  return `${c.txns.map((id) => D.TXNS.find((x) => x.id === id)).map((x) => `<button type="button" class="txn" data-rec="txn:${x.id}"><span>${t('case.plan')} ${x.plan} · ${t(`lookup.method.${x.method}`)}<br><small class="num">${x.at}</small></span><span class="num">${money.format(x.amount)}<br>${badge('case.txn', x.status)}</span></button>`).join('')}
    <a class="more-link" href="#/lookup/transactions" data-lkcust="${c.id}">${t('case.allTxns')}</a>`;
}
export function fileGifts(c) {
  const { t, D } = X;
  const list = D.GIFTS.filter((g) => g.usedBy === c.id);
  return list.length ? list.map((g) => `<button type="button" class="txn" data-rec="gift:${g.code}"><span><bdi dir="ltr" class="num code">${g.code}</bdi><br><small>${X.esc(g.partner)}</small></span><span>${g.plan}<br><small class="num">${g.usedAt}</small></span></button>`).join('')
    : `<p class="hint" style="margin:0">${t('case.giftCodesEmpty')}</p>`;
}

/* ---------- global search groups (FR-CONV-07) ---------- */
export function searchGroups(q) {
  const { D, icon, esc, t } = X;
  const n = norm(q);
  const lim = (a) => a.slice(0, 5);
  const ok = (...vals) => !n || vals.some((v) => norm(v).includes(n));
  return [
    ['search.groups.customers', lim(D.CUSTOMERS.filter((c) => ok(c.name, c.phone, c.email)).map((c) => ({ ic: icon('users', 16), a: esc(c.name), b: `<bdi dir="ltr" class="num muted">${c.phone}</bdi>`, go: `cust:${c.id}` })))],
    ['search.groups.conversations', lim(D.QUEUE.filter((x) => ok(x.preview, x.id, x.name)).map((x) => ({ ic: icon('chat', 16), a: esc(x.preview), b: `<span class="num muted">${x.id}</span>`, go: `conv:${x.id}` })))],
    ['search.groups.transactions', n ? lim(D.TXNS.filter((x) => ok(x.ref, x.gatewayRef)).map((x) => ({ ic: icon('card', 16), a: `${x.plan} · ${money.format(x.amount)}`, b: `<bdi dir="ltr" class="num muted">${x.ref}</bdi>`, go: `txn:${x.id}` }))) : []],
    ['search.groups.giftCodes', n ? lim(D.GIFTS.filter((x) => ok(x.code, x.group)).map((x) => ({ ic: icon('gift', 16), a: esc(x.partner), b: `<bdi dir="ltr" class="num muted">${x.code}</bdi>`, go: `gift:${x.code}` }))) : []],
    ['search.groups.tickets', ok(D.SIMILAR.id, D.SIMILAR.title) ? [{ ic: icon('ticket', 16), a: D.SIMILAR.title, b: `<span class="num muted">${D.SIMILAR.id}</span>`, go: 'conv:CNV-20481' }] : []],
    ['search.groups.content', n ? lim(D.CONTENT.filter((x) => ok(x.fa, x.en)).map((x) => ({ ic: icon('film', 16), a: esc(x.fa), b: `<span class="muted">${t(`lookup.screening.${x.screening}`)}</span>`, go: `content:${x.id}` }))) : []],
  ].filter(([, items]) => items.length);
}
