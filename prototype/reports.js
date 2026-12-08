// Reports (SCR-06 + SCR-07, D-55): one rail item, three tabs.
// live = the old «تیم زنده» page (real time, team lead), team = period performance (v2), exec = monthly management report for the CEO and board (v3, PDF only).
// Wired from app.js through initReports(ctx) to avoid a circular import.
let X = null; // { t, fa, esc, icon, D, state, render, toast, leadBody, cat }
const num = new Intl.NumberFormat('fa-IR');

export function initReports(ctx) { X = ctx; }

export const TABS = [
  ['live', 'reports.tabs.live'],
  ['team', 'reports.tabs.team'],
  ['exec', 'reports.tabs.exec'],
];
const RANGES = ['7', '30', '90'];

export function tabFromRoute(route) {
  const slug = route.split('/')[2];
  return (TABS.find(([s]) => s === slug) ?? TABS[0])[0];
}

/* ---------- shared bits ---------- */
// A change is good or bad only when the metric has a direction; volume has none, so it stays neutral.
function delta(d, good, vsKey) {
  const { t, fa } = X;
  const tone = good === 'none' ? '' : (d < 0) === (good === 'down') ? 'good' : 'bad';
  const word = tone ? t(tone === 'good' ? 'reports.better' : 'reports.worse') : '';
  return `<span class="dl ${tone}">${d < 0 ? '↓' : '↑'} ${fa(Math.abs(d))}٪<span class="sr-only">${word ? ` · ${word}` : ''}</span></span><span class="hint">${t(vsKey)}</span>`;
}
const kpi = (label, id, value, body) => `<div class="kpi"><span class="kpi-l">${label}${id ? `<span class="kpi-id">${id}</span>` : ''}</span>${value === null ? `<p class="hint kpi-na">${X.t('metrics.baselineMissing')}</p>` : `<b>${value}</b><span class="kpi-d">${body}</span>`}</div>`;

/* ---------- team tab (FR-REP-01) ---------- */
function teamBody() {
  const { t, fa, esc, D, state } = X;
  const r = D.REPORT_TEAM;
  const max = Math.max(...r.byCat.map((c) => Math.max(c.n, c.prev)));
  const chTotal = r.byChannel.reduce((s, c) => s + c.n, 0);
  return `<div class="kpis">${r.kpis.map((k) => kpi(t(`reports.kpi.${k.key}`), k.id, k.value, k.value === null ? '' : delta(k.delta, k.good, 'reports.vsPrev'))).join('')}</div>
    <div class="two">
      <section class="blk" aria-labelledby="rc-h"><h2 id="rc-h">${t('reports.byCat')}</h2>
        <div class="panel vol">
          <p class="hint" style="margin:0">${t('reports.byCatHint')}</p>
          ${r.byCat.map((c) => `<div class="vol-row"><span>${X.cat(c.cat)}</span><span class="vol-bar" role="img" aria-label="${t(`category.${c.cat}`)}: ${fa(c.n)} / ${fa(c.prev)}"><i style="--c: var(--color-category-${c.cat}); width:${(c.n / max) * 100}%"></i><s style="inset-inline-start:${(c.prev / max) * 100}%"></s></span><span class="num">${num.format(c.n)}</span></div>`).join('')}
        </div>
      </section>
      <section class="blk" aria-labelledby="rch-h"><h2 id="rch-h">${t('reports.byChannel')}</h2>
        <div class="panel vol">
          ${r.byChannel.map((c) => `<div class="vol-row"><span>${t(`reports.channel.${c.ch}`)}</span><span class="vol-bar" role="img" aria-label="${t(`reports.channel.${c.ch}`)}: ${fa(c.n)}"><i style="--c: var(--color-accent-solid); width:${(c.n / chTotal) * 100}%"></i></span><span class="num">${fa(Math.round((c.n / chTotal) * 100))}٪</span></div>`).join('')}
        </div>
      </section>
    </div>
    <section class="blk" aria-labelledby="rag-h"><h2 id="rag-h">${t('reports.agents')}</h2>
      <div class="panel"><table class="tbl"><thead><tr><th>${t('reports.cols.name')}</th><th>${t('reports.cols.handled')}</th><th>${t('reports.cols.aht')}</th><th>${t('reports.cols.esc')}</th><th>${t('reports.cols.recontact')}</th></tr></thead>
      <tbody>${r.agents.map((a) => `<tr><td class="t">${esc(a.name)}</td><td class="num">${num.format(a.handled)}</td><td class="num">${a.aht}</td><td class="num">${a.esc}</td><td class="num">${a.recontact}</td></tr>`).join('')}</tbody></table></div>
    </section>`;
}

/* ---------- exec tab (FR-REP-03..05) ---------- */
function execBody() {
  const { t, fa, esc, D, state } = X;
  const r = D.REPORT_EXEC;
  const max = Math.max(...r.trend.map((m) => m.n));
  const summary = state.repSummary ?? r.summary;
  return `<article class="sheet" aria-labelledby="ex-h">
    <header class="sheet-h"><img src="brand/sheyda-logo-ink.png" alt="" width="96" height="28"><h2 id="ex-h">${t('reports.exec.sheetTitle', { month: r.months[state.repMonth] })}</h2></header>
    <section class="blk" aria-labelledby="ex-s"><h3 id="ex-s">${t('reports.exec.summary')}</h3>
      ${state.repEdit
        ? `<label class="sr-only" for="ex-sum">${t('reports.exec.summary')}</label><textarea class="textarea" id="ex-sum" rows="4">${esc(summary)}</textarea><div><button class="btn secondary sm" data-act="repEditDone">${t('reports.exec.done')}</button></div>`
        : `<p class="sheet-sum">${esc(summary)}</p><p class="hint ex-ai">${X.icon('sparkle', 16)} ${t('reports.exec.summaryHint')} <button class="btn ghost sm" data-act="repEdit">${t('reports.exec.edit')}</button></p>`}
    </section>
    <div class="kpis k4">${r.headline.map((k) => kpi(t(`reports.kpi.${k.key}`), '', k.value, delta(k.delta, k.good, 'reports.vsPrevMonth'))).join('')}</div>
    <section class="blk" aria-labelledby="ex-t"><h3 id="ex-t">${t('reports.exec.trend')}</h3>
      <div class="trend" role="img" aria-label="${r.trend.map((m) => `${m.m}: ${num.format(m.n)}`).join('، ')}">
        ${r.trend.map((m, i) => `<div class="tr-c"><span class="num">${num.format(m.n)}</span><i style="height:${(m.n / max) * 100}%" class="${i === r.trend.length - 1 ? 'cur' : ''}"></i><span>${m.m}</span></div>`).join('')}
      </div>
    </section>
    <div class="two">
      <section class="blk" aria-labelledby="ex-i"><h3 id="ex-i">${t('reports.exec.topIssues')}</h3>
        <ol class="top3">${r.topIssues.map((c) => `<li>${X.cat(c.cat)}<b class="num">${c.share}</b>${delta(c.delta, 'down', 'reports.vsPrevMonth')}</li>`).join('')}</ol>
      </section>
      <section class="blk" aria-labelledby="ex-n"><h3 id="ex-n">${t('reports.exec.incidents')}</h3>
        <div class="tbl-x"><table class="tbl"><thead><tr><th>${t('category.label')}</th><th>${t('reports.exec.cols.date')}</th><th>${t('reports.exec.cols.hours')}</th><th>${t('reports.exec.cols.linked')}</th></tr></thead>
        <tbody>${r.incidents.map((x) => `<tr><td>${X.cat(x.cat)}</td><td>${x.date}</td><td>${x.hours}</td><td class="num">${fa(x.linked)}</td></tr>`).join('')}</tbody></table></div>
      </section>
    </div>
    <footer class="hint sheet-f">${X.icon('lock', 16)} ${t('reports.exec.noPii')}</footer>
  </article>`;
}

/* ---------- page ---------- */
function headerParts(tab) {
  const { t, fa, state, icon, D } = X;
  if (tab === 'live') return [`<span class="badge success"><span class="live-dot"></span>${t('lead.fresh', { time: '۱۰:۵۲' })}</span>`, ''];
  if (tab === 'team') {
    return [`<div class="chips" role="group" aria-label="${t('reports.range')}">${RANGES.map((r) => `<button type="button" class="chip" data-rprange="${r}" aria-pressed="${state.repRange === r}">${t('reports.days', { n: fa(Number(r)) })}</button>`).join('')}</div>`,
      `<button class="btn secondary sm" data-act="repCsv">${icon('download', 16)}${t('reports.exportCsv')}</button>`];
  }
  return ['', `<label class="sr-only" for="rp-month">${t('reports.exec.month')}</label><select class="select sm" id="rp-month" data-rpmonth>${D.REPORT_EXEC.months.map((m, i) => `<option value="${i}" ${state.repMonth === i ? 'selected' : ''}>${m}</option>`).join('')}</select>
    <button class="btn primary sm" data-act="repPdf">${icon('download', 16)}${t('reports.exportPdf')}</button>`];
}

export function reportsView(header) {
  const { t, state } = X;
  const tab = tabFromRoute(state.route);
  const [meta, actions] = headerParts(tab);
  const body = tab === 'live' ? X.leadBody() : tab === 'team' ? teamBody() : execBody();
  return `${header(t('reports.title'))}
  <div class="page rp rp-${tab}">
    <div class="rp-head">
      <div class="tabs" role="tablist" aria-label="${t('reports.title')}">
        ${TABS.map(([k, key]) => `<a class="tab" role="tab" href="#/reports/${k}" aria-selected="${k === tab}">${t(key)}</a>`).join('')}
      </div>
      <div class="rp-bar">${meta}${tab === 'team' ? `<span class="hint">${t('reports.rangeHint', { n: X.fa(Number(state.repRange)) })}</span>` : ''}<div class="ph-sp"></div>${actions}</div>
    </div>
    ${body}
  </div>`;
}

/* ---------- actions ---------- */
function csv() {
  const { D, t, state } = X;
  const r = D.REPORT_TEAM;
  const rows = [[t('category.label'), t('reports.days', { n: state.repRange }), t('reports.vsPrev')], ...r.byCat.map((c) => [t(`category.${c.cat}`), c.n, c.prev]),
    [], [t('reports.cols.name'), t('reports.cols.handled'), t('reports.cols.aht'), t('reports.cols.esc'), t('reports.cols.recontact')], ...r.agents.map((a) => [a.name, a.handled, a.aht, a.esc, a.recontact])];
  const blob = new Blob(['﻿' + rows.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `sheyda-support-report-${state.repRange}d.csv` });
  a.click();
  URL.revokeObjectURL(a.href);
}

export const REPORT_ACTIONS = {
  repCsv: () => csv(),
  repPdf: () => window.print(),
  repEdit: () => { X.state.repEdit = true; X.render(); document.getElementById('ex-sum')?.focus(); },
  repEditDone: () => { X.state.repSummary = document.getElementById('ex-sum')?.value ?? X.state.repSummary; X.state.repEdit = false; X.render(); },
};

export function onReportsClick(e) {
  const r = e.target.closest('[data-rprange]');
  if (!r) return false;
  X.state.repRange = r.dataset.rprange;
  X.render();
  return true;
}
export function onReportsChange(e) {
  if (!e.target.matches('[data-rpmonth]')) return false;
  X.state.repMonth = Number(e.target.value);
  X.state.repSummary = null;
  X.render();
  return true;
}
