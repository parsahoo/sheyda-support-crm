// Help center (public) prototype: SCR-11 home, SCR-12 answer, SCR-13 assistant, SCR-14 escalation to agent.
import { icon } from './icons.js';
import * as D from './data.js';

let FA = {};
const nf = new Intl.NumberFormat('fa-IR', { useGrouping: false });
const fa = (n) => (typeof n === 'number' ? nf.format(n) : n);
function t(key, params = {}) {
  const v = key.split('.').reduce((o, k) => (o == null ? o : o[k]), FA);
  return typeof v === 'string' ? v.replace(/\{\{(\w+)\}\}/g, (_, k) => fa(params[k] ?? '')) : key;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const $ = (s, r = document) => r.querySelector(s);
const state = { route: 'home', chat: false, log: [], helpful: null };

function top() {
  return `<header class="hc-top"><a class="brand" href="#"><i aria-hidden="true">ش</i>${t('hc.brand')}</a><span style="flex:1"></span>
    <a class="lnk hide-sm" href="#">${t('hc.myRequests')}</a><a class="lnk" href="#">${t('hc.backToSheyda')}</a></header>`;
}
function contact() {
  return `<section class="contact" aria-labelledby="ct-h">
    <div style="display:grid;gap:var(--space-3)"><h2 id="ct-h">${t('hc.contact.title')}</h2>
      <div class="meta"><span>${icon('chat', 16)}${t('hc.contact.wait', { n: 3 })}</span><span>${icon('clock', 16)}${t('hc.contact.closed', { time: '۰۹:۰۰' })}</span></div>
      <details><summary class="hint">${t('hc.contact.prepare')}</summary><ol class="prep">${[0, 1, 2].map((i) => `<li>${t(`hc.contact.prepareItems.${i}`)}</li>`).join('')}</ol></details></div>
    <div class="acts"><button class="btn primary lg" data-act="chat">${icon('chat', 16)}${t('hc.contact.chat')}</button><a class="btn secondary lg" href="tel:90002908">${icon('phone', 16)}${t('hc.contact.phone')}</a></div>
  </section>`;
}
function home() {
  return `${top()}
  <section class="hero"><div class="hero-in">
    <h1>${t('hc.home.title')}</h1>
    <form role="search" data-form="search"><label class="sr-only" for="q">${t('hc.home.searchPlaceholder')}</label>${icon('search')}<input id="q" type="search" placeholder="${t('hc.home.searchPlaceholder')}"></form>
    <div><p class="sr-only">${t('hc.home.topIssues')}</p><div class="top-issues">${D.HC_TOP.map((x) => `<button data-open="${x.id}">${icon(x.icon, 16)}${x.title}</button>`).join('')}</div></div>
  </div></section>
  <main class="hc-main" id="main">
    <section aria-labelledby="tp-h"><h2 id="tp-h">${t('hc.home.topics')}</h2>
      <div class="topics">${D.HC_TOPICS.map((g) => `<div class="topic"><h3>${icon(g.icon)}${t(`category.${g.cat}`)}</h3><ul>${g.items.map((i) => `<li><a href="#" data-open="KB-0142">${i}${icon('chevron', 16)}</a></li>`).join('')}</ul></div>`).join('')}</div>
    </section>
    ${contact()}
  </main>`;
}
function answer() {
  const a = D.HC_ANSWER;
  const fb = state.helpful === 'yes' ? `<p role="status" style="margin:0">${icon('checkCircle', 16)} ${t('hc.answer.thanks')}</p>`
    : `<span>${t('hc.answer.helpful')}</span><button class="btn secondary sm" data-help="yes">${t('hc.answer.yes')}</button><button class="btn secondary sm" data-help="no">${t('hc.answer.no')}</button>`;
  return `${top()}<main class="hc-main" id="main">
    <article class="answer">
      <a class="back" href="#" data-act="home">${icon('arrowLeft', 16)}${t('hc.brand')}</a>
      <h1>${a.title}</h1>
      <ol>${a.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      <p class="callout">${a.note}</p>
      <div class="helpful" aria-live="polite">${fb}</div>
      ${state.helpful === 'no' ? contact() : ''}
      <section><h2>${t('hc.related')}</h2><div class="topic"><ul>${a.related.map((r) => `<li><a href="#" data-open="KB-0142">${r}${icon('chevron', 16)}</a></li>`).join('')}</ul></div></section>
    </article></main>`;
}
function chat() {
  if (!state.chat) return `<button class="btn primary lg fab" data-act="chat" aria-haspopup="dialog">${icon('chat', 16)}${t('bot.open')}</button>`;
  const log = state.log.map((m) => {
    if (m.k === 'wait') return `<div class="wait" role="status">${icon('checkCircle', 16)}${t('bot.handoff.waiting', { n: 3 })}</div>`;
    return `<div class="b ${m.k}">${esc(m.text)}${m.src ? `<div class="src">${t('bot.source')}: <span class="num">${m.src}</span></div>` : ''}</div>`;
  }).join('');
  return `<section class="chatw" role="dialog" aria-labelledby="cw-t">
    <header>${icon('chat')}<b id="cw-t" style="flex:1">${t('bot.title')}</b><button class="btn ghost ibtn sm" data-act="close" aria-label="${t('common.close')}">${icon('x', 16)}</button></header>
    <div class="log" aria-live="polite">
      <div class="b bot">${t('bot.welcome')}</div>
      ${state.log.length ? '' : `<div class="quick">${D.HC_TOP.slice(0, 3).map((x) => `<button class="chip" data-ask="${esc(x.title)}">${x.title}</button>`).join('')}</div>`}
      ${log}
      ${state.log.some((m) => m.k === 'bot' && m.src) && !state.log.some((m) => m.k === 'wait') ? `<div class="quick"><button class="chip" data-act="resolved">${t('hc.answer.yes')}</button><button class="chip" data-act="human">${t('bot.toHuman')}</button></div>` : ''}
    </div>
    <form data-form="chat"><label class="sr-only" for="cm">${t('bot.title')}</label><input class="input" id="cm" autocomplete="off"><button class="btn primary ibtn" aria-label="${t('conv.send')}">${icon('send', 16)}</button></form>
  </section>`;
}
function ask(text) {
  state.log = [...state.log, { k: 'me', text }, { k: 'bot', text: D.KB_PREVIEW.a, src: 'KB-0142' }];
  render(); $('#cm')?.focus();
}
function render() {
  $('#app').innerHTML = `<div class="hc">${state.route === 'answer' ? answer() : home()}${chat()}</div>`;
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); state.route = 'answer'; state.helpful = null; render(); scrollTo(0, 0); return; }
  const h = e.target.closest('[data-help]'); if (h) { state.helpful = h.dataset.help; render(); return; }
  const q = e.target.closest('[data-ask]'); if (q) { ask(q.dataset.ask); return; }
  const a = e.target.closest('[data-act]'); if (!a) return;
  e.preventDefault();
  const act = a.dataset.act;
  if (act === 'home') { state.route = 'home'; render(); }
  if (act === 'chat') { state.chat = true; render(); $('#cm')?.focus(); }
  if (act === 'close') { state.chat = false; render(); $('[data-act="chat"]')?.focus(); }
  if (act === 'human') { state.log = [...state.log, { k: 'wait' }]; render(); }
  if (act === 'resolved') { state.log = [...state.log, { k: 'bot', text: t('hc.answer.thanks') }]; render(); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.dataset.form === 'chat') { const v = $('#cm').value.trim(); if (v) ask(v); }
  if (e.target.dataset.form === 'search') { state.route = 'answer'; render(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.chat) { state.chat = false; render(); } });

(async () => {
  document.documentElement.dataset.theme = 'light';
  FA = await (await fetch('../locales/fa.json')).json();
  document.title = `${t('hc.brand')} · ${t('app.name')}`;
  render();
})();
