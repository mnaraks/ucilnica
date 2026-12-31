// Učilnica – skupni pogon za vse predmete.
// Predmet se registrira z U.predmet({...}) v datoteki predmeti/<id>.js.
{
const $ = s => document.querySelector(s);
const app = $('#app');
const P = {};               // naloženi predmeti po id
const U = window.U = {};

/* ---------- pomočniki, ki jih uporabljajo datoteke predmetov ---------- */
U.predmet = p => { P[p.id] = p; };
U.bars = rows => `<div class="bars">${rows.map(r => `<div class="bar"><b>${r[0]}</b><div><span style="width:${r[3] || 100}%;margin-left:${r[4] || 0}%;background:${r[2]}">${r[1]}</span></div></div>`).join('')}</div>`;
U.pyr = (items, color = '#a3562a') => `<div class="pyr">${items.map((p, i) => `<div style="width:${Math.min(100, 30 + i * (70 / Math.max(1, items.length - 1)))}%;background:${color}">${p}</div>`).join('')}</div>`;
U.steps = items => `<div class="steps">${items.map(s => `<span>${s}</span>`).join('<i>→</i>')}</div>`;
U.tiles = items => `<div class="tiles">${items.map(t => t[2] ? `<div class="tile">${t[2]}${t[0]}<span>${t[1] || ''}</span></div>` : `<div class="tile box">${t[0]}<span>${t[1] || ''}</span></div>`).join('')}</div>`;
U.prejPotem = (a, b) => `<div class="tiles" style="grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center"><div class="tile">${a[1]}${a[0]}</div><b style="color:var(--red);font-size:22px">→</b><div class="tile">${b[1]}${b[0]}</div></div>`;

/* ---------- shranjevanje napredka ---------- */
const load = id => { try { return JSON.parse(localStorage.getItem('ucilnica-' + id)) || {}; } catch (e) { return {}; } };
const save = (id, s) => { try { localStorage.setItem('ucilnica-' + id, JSON.stringify(s)); } catch (e) {} };
const starsOf = r => r >= .9 ? 3 : r >= .7 ? 2 : r > 0 ? 1 : 0;
const starHtml = n => `<span class="stars" aria-label="${n} od 3 zvezdic">${'★'.repeat(n)}<i>${'★'.repeat(3 - n)}</i></span>`;
const NQ = p => p.preizkus || 14;

/* ---------- branje na glas (prednost: Microsoft Petra) ---------- */
const synth = window.speechSynthesis;
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const plain = s => String(s).replace(/<[^>]+>/g, '');
/* Tuji jezik: v besedilu ga označi <span lang="de">…</span>, v nizih (vaje, kartice, Na kratko) pa ⟦…⟧.
   Takšno besedilo prebere nemški glas, ostalo slovenski. */
const D = t => '⟦' + t + '⟧';
const deMark = s => String(s).replace(/<(\w+)[^>]*\blang="de"[^>]*>([\s\S]*?)<\/\1>/g, (m, tag, inner) => D(plain(inner)));
const deHtml = s => String(s).replace(/⟦([^⟧]*)⟧/g, '<span lang="de">$1</span>');
const brezOznak = s => String(s == null ? '' : s).replace(/[⟦⟧]/g, '');
const SAY = t => `<button class="say" data-say="${esc(plain(deMark(t)))}" aria-label="Preberi na glas" title="Preberi na glas">${SPK}</button>`;
/* predvajalnik: Predvajaj / Pavza / Ustavi, izbira glasu (privzeto Petra) in hitrosti.
   Besedilo razdelimo na stavke; pavza si zapomni stavek in nadaljuje od tam. */
const VKEY = 'ucilnica-glas', RKEY = 'ucilnica-hitrost';
const getLS = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const PL = { parts: [], n: 0, state: 'stop', btn: null, label: null, gen: 0, t0: 0 };
let KJE = { predmet: null, poglavje: null };
const R = window.R || { on: false, log() {} };
function logListen() {
  if (!PL.t0) return;
  const sec = Math.round((Date.now() - PL.t0) / 1000); PL.t0 = 0;
  if (sec >= 3 && KJE.predmet) R.log({ vrsta: 'poslusanje', predmet: KJE.predmet, poglavje: KJE.poglavje, sekunde: sec });
}
const isNat = v => /natural|online/i.test(v.name);
function voiceList() { if (!synth) return []; const all = synth.getVoices(), sl = all.filter(v => /^sl/i.test(v.lang)); return sl.length ? sl : all; }
function defVoice(l) { return l.find(v => /petra/i.test(v.name) && isNat(v)) || l.find(v => /petra/i.test(v.name)) || l.find(isNat) || l[0]; }
function curVoice() { const l = voiceList(), n = getLS(VKEY); return l.find(v => v.name === n) || defVoice(l); }
const curRate = () => +(getLS(RKEY) || 1);
/* Nemški glas: prednost imajo naravni Microsoftovi glasovi (Katja, Amala, Seraphina), nato kateri koli de-DE. */
function deVoice() {
  if (!synth) return null;
  const l = synth.getVoices().filter(v => /^de/i.test(v.lang)), dd = v => /de-DE/i.test(v.lang);
  return l.find(v => /katja|amala|seraphina/i.test(v.name) && isNat(v)) || l.find(v => isNat(v) && dd(v)) || l.find(isNat) || l.find(v => /katja/i.test(v.name)) || l.find(dd) || l[0] || null;
}
/* Izgovorjava okrajšav in znakov, da glas bere naravno (pomembno pri disleksiji). */
const IZG = [
  [/pr\.\s?n\.\s?št\./g, 'pred našim štetjem'], [/pr\.\s?Kr\./g, 'pred Kristusom'], [/po\s?Kr\./g, 'po Kristusu'], [/n\.\s?št\./g, 'našega štetja'],
  [/s\.g\.š\./g, 'severne geografske širine'], [/j\.g\.š\./g, 'južne geografske širine'], [/v\.g\.d\./g, 'vzhodne geografske dolžine'], [/z\.g\.d\./g, 'zahodne geografske dolžine'],
  [/\s?\((GŠ|GD)\)/g, ''], [/(?<!\p{L})GŠ(?!\p{L})/gu, 'geografska širina'], [/(?<!\p{L})GD(?!\p{L})/gu, 'geografska dolžina'],
  [/(\d)\s*°/g, '$1 stopinj'], [/(\d)\s?km\b/g, '$1 kilometrov'], [/(\d)\s?cm\b/g, '$1 centimetrov'], [/(\d)\s?%/g, '$1 odstotkov'],
  [/(\d)\s?:\s?(\d)/g, '$1 proti $2'], [/\s×\s/g, ' krat '], [/(\d+)\.\s?tis\./g, '$1. tisočletje'], [/\btis\./g, 'tisočletje'],
  [/(\d+)\.\s?st(ol)?\./g, '$1. stoletje'], [/\bnpr\./g, 'na primer'], [/\bmio\b/g, 'milijona'], [/\bS, J, V, Z\b/g, 'sever, jug, vzhod, zahod'],
  [/\s[–-]\s(?=\d)/g, ' do '], [/→/g, ', '], [/[»«"]/g, ''], [/\s[–-]\s/g, ', ']
];
const izgovor = t => IZG.reduce((a, [r, z]) => a.replace(r, z), String(t));
const split = t => izgovor(t).split(/(?<=[.!?])\s+(?=[A-ZČŠŽ])|(?<=:)\s+|\n+/).map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
const EMO = /\p{Extended_Pictographic}\uFE0F?/gu;
const splitDe = t => String(t).replace(EMO, '').replace(/[»«"„“]/g, '').split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
/* Niz z oznakami ⟦…⟧ razdeli na stavke z jezikom (sl ali de). */
const textToParts = (s, el) => String(s).split(/⟦([^⟧]*)⟧/).flatMap((t, i) => i % 2 ? splitDe(t).map(x => ({ t: x, el, lang: 'de' })) : split(t.replace(EMO, '')).map(x => ({ t: x, el, lang: 'sl' })));
/* Besedilo elementa z oznakami ⟦…⟧ za dele v jeziku lang="de" (brez tujega jezika ostane enako kot prej). */
function markDe(el) {
  const inDe = /^de/i.test((el.closest('[lang]') || {}).lang || '');
  if (!el.querySelector('[lang^="de"]')) return inDe ? D(el.innerText) : el.innerText;
  let s = '', de = false, n; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while ((n = w.nextNode())) {
    const pe = n.parentElement; if (!pe || pe.closest('svg,.say,script,style,[hidden]')) continue;
    const jeDe = /^de/i.test((pe.closest('[lang]') || {}).lang || '');
    if (jeDe !== de) { s += jeDe ? ' ⟦' : '⟧ '; de = jeDe; }
    s += n.textContent;
  }
  return s + (de ? '⟧' : '');
}
/* Besedilo razdeli po vidnih odstavkih, da lahko označimo, kaj se trenutno bere. */
const BLOKI = 'h1,h2,h3,p,li,.tile,.bar,.steps span,.pyr div,summary,.qq,.opts button,.fb,.res h2,.res p,.now,.be';
function toParts(root) {
  if (!root) return [];
  const all = [...root.querySelectorAll(BLOKI)].filter(e => e.offsetParent !== null || e.closest('details[open]'));
  const set = new Set(all);
  return all.filter(e => { for (let p = e.parentElement; p && p !== root; p = p.parentElement) if (set.has(p)) return false; return true; })
    .flatMap(el => textToParts(markDe(el), el));
}
function oznaci(el) {
  document.querySelectorAll('.bere').forEach(x => x.classList.remove('bere'));
  if (!el || !el.isConnected) return;
  el.classList.add('bere');
  const r = el.getBoundingClientRect(), h = innerHeight - 150;
  if (r.top < 60 || r.bottom > h) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function plUI() {
  const pb = $('#pl-play'), st = $('#pl-st');
  if (pb) pb.innerHTML = PL.state === 'play' ? '❚❚ Pavza' : PL.state === 'pause' ? '▶ Nadaljuj' : '▶ Predvajaj';
  if (st) { const v = curVoice(), w = !v ? 'branje ni na voljo' : PL.parts.some(x => x.lang === 'de') && !deVoice() ? 'ni nemškega glasu (uporabi Microsoft Edge)' : /^sl/i.test(v.lang) ? '' : 'ni slovenskega glasu'; st.textContent = [PL.state === 'stop' ? '' : `Stavek ${Math.min(PL.n + 1, PL.parts.length)} od ${PL.parts.length}`, w].filter(Boolean).join(' · '); }
  document.querySelectorAll('.say.on').forEach(x => x.classList.remove('on'));
  if (PL.btn && PL.state !== 'stop') { PL.btn.classList.add('on'); if (PL.label) PL.btn.textContent = PL.state === 'play' ? 'Pavza' : 'Nadaljuj'; }
  else if (PL.btn && PL.label) PL.btn.textContent = PL.label;
}
/* Bralni trak: trenutni stavek z velikimi črkami, označena beseda, ki jo glas izgovarja. */
function trak(t) {
  const el = $('#trak'); if (!el) return;
  if (t == null) { el.hidden = true; el.innerHTML = ''; return; }
  let pos = 0;
  el.innerHTML = t.split(/(\s+)/).map(w => { const a = pos; pos += w.length; return /^\s+$/.test(w) ? w : `<span data-a="${a}" data-b="${pos}">${esc(w)}</span>`; }).join('');
  el.hidden = false;
}
function trakBeseda(i) {
  const el = $('#trak'); if (!el) return;
  el.querySelectorAll('.bw').forEach(x => x.classList.remove('bw'));
  for (const w of el.querySelectorAll('span')) if (i >= +w.dataset.a && i < +w.dataset.b) { w.classList.add('bw'); break; }
}
function sayNext() {
  if (PL.state !== 'play') return;
  if (PL.n >= PL.parts.length) { if (PL.glavno) zadnjeStavek(PL.parts.length, true); stopSpeak(); return; }
  if (PL.glavno) zadnjeStavek(PL.n);
  const g = PL.gen, v = curVoice(), part = PL.parts[PL.n], u = new SpeechSynthesisUtterance(part.t);
  oznaci(part.el); trak(part.t);
  u.onboundary = e => { if (g === PL.gen && (e.name === 'word' || e.name === undefined)) trakBeseda(e.charIndex); };
  if (part.lang === 'de') { const dv = deVoice(); u.lang = dv ? dv.lang : 'de-DE'; if (dv) u.voice = dv; u.rate = curRate() * (dv && isNat(dv) ? .9 : .85); }
  else { u.lang = v ? v.lang : 'sl-SI'; if (v) u.voice = v; u.rate = curRate() * (v && isNat(v) ? 1 : .9); }
  u.onend = () => { if (g !== PL.gen || PL.state !== 'play') return; PL.n++; plUI(); sayNext(); };
  u.onerror = e => { if (g !== PL.gen || /interrupt|cancel/.test(e.error)) return; PL.n++; sayNext(); };
  synth.speak(u);
}
function plPlay() {
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') { const st = $('#pl-st'); if (st) st.textContent = 'Ta brskalnik ne zna brati na glas.'; return; }
  if (!PL.parts.length) { const t = $('#txt'); PL.parts = toParts(t || $('.qs')); if (!PL.parts.length) return; PL.glavno = !!t; PL.n = t ? zacetniStavek(PL.parts.length) : 0; PL.btn = null; PL.label = null; }
  if (PL.n >= PL.parts.length) PL.n = 0;
  PL.state = 'play'; PL.gen++; synth.cancel(); plUI(); if (!PL.t0) PL.t0 = Date.now();
  setTimeout(sayNext, 60);
}
function plPause() { logListen(); PL.state = 'pause'; PL.gen++; if (synth) synth.cancel(); plUI(); if (PL.glavno) zadnjeStavek(PL.n, true); }
function stopSpeak() { logListen(); oznaci(null); trak(null); PL.state = 'stop'; PL.gen++; if (synth) synth.cancel(); PL.n = 0; plUI(); PL.parts = []; PL.btn = null; PL.label = null; PL.glavno = false; }
function speak(text, btn, label) {
  if (PL.btn === btn && PL.state !== 'stop') { PL.state === 'play' ? plPause() : plPlay(); return; }
  stopSpeak();
  const box = btn && btn.closest ? btn.closest('.qc, details, .short, .be') : null;
  PL.parts = typeof text === 'string' ? textToParts(text, box) : toParts(text);
  PL.glavno = text && text.id === 'txt';
  PL.n = PL.glavno ? zacetniStavek(PL.parts.length) : 0; PL.btn = btn; PL.label = label || null; plPlay();
}
function fillVoices() {
  const sel = $('#pl-voice'); if (!sel) return;
  const l = voiceList(), cv = curVoice();
  sel.innerHTML = l.length ? l.map(v => `<option value="${esc(v.name)}"${cv && v.name === cv.name ? ' selected' : ''}>${esc(v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*Slovenian.*$/i, '').replace(/\s*\(Slovenia\)/i, ''))}</option>`).join('') : '<option>ni glasov</option>';
  plUI();
}
if (synth) { synth.getVoices(); synth.addEventListener ? synth.addEventListener('voiceschanged', fillVoices) : (synth.onvoiceschanged = fillVoices); }
/* Nastavitve branja: zberi in uporabi (za shranjevanje v račun). */
const NKEYS = { glas: VKEY, hitrost: RKEY, tema: 'ucilnica-tema', razmik: 'ucilnica-razmik', velikost: 'ucilnica-velikost', koraki: 'ucilnica-koraki' };
/* Kje je ostala: predmet, poglavje, del (način po korakih), stavek branja. Shrani se lokalno in v račun. */
const ZKEY = 'ucilnica-zadnje';
function beriZadnje() { try { const z = JSON.parse(getLS(ZKEY) || 'null'); return z && typeof z === 'object' && typeof z.p === 'string' && typeof z.c === 'string' ? z : null; } catch (e) { return null; } }
function zapisiZadnje(z, vRacun) { z.t = Date.now(); setLS(ZKEY, JSON.stringify(z)); if (vRacun && R.shrani) R.shrani(zberiNastavitve()); }
function zadnjeStavek(n, vRacun) { const z = beriZadnje(); if (z && z.p === KJE.predmet && z.c === KJE.poglavje) { z.st = n; zapisiZadnje(z, vRacun); } }
function zacetniStavek(n) { const z = beriZadnje(); return z && z.p === KJE.predmet && z.c === KJE.poglavje && z.st > 0 && z.st < n ? z.st : 0; }
function zberiNastavitve() {
  const o = {}; for (const k in NKEYS) { const v = getLS(NKEYS[k]); if (v) o[k] = String(v).slice(0, 120); }
  const z = beriZadnje(); if (z) o.zadnje = { p: z.p.slice(0, 40), c: z.c.slice(0, 40), del: +z.del || 0, st: +z.st || 0, konec: !!z.konec, t: +z.t || 0 };
  return o;
}
function uporabiNastavitve(n) {
  if (!n || typeof n !== 'object') return;
  const z = n.zadnje; if (z && typeof z === 'object' && typeof z.p === 'string' && typeof z.c === 'string') { const l = beriZadnje(); if (!l || (+z.t || 0) > (+l.t || 0)) setLS(ZKEY, JSON.stringify(z)); }
  for (const k in NKEYS) if (typeof n[k] === 'string' && n[k]) setLS(NKEYS[k], n[k]);
  const D = document.documentElement, tema = getLS(NKEYS.tema), raz = getLS(NKEYS.razmik), vel = getLS(NKEYS.velikost);
  if (tema) { D.dataset.tema = tema; if (tema === 'temno') delete D.dataset.svetlo; else D.dataset.svetlo = '1'; }
  if (raz) D.dataset.razmik = raz;
  if (vel) D.style.setProperty('--vel', vel);
  const set = (id, v) => { const e = $(id); if (e && v) e.value = v; };
  set('#pl-tema', tema); set('#pl-razmik', raz); set('#pl-velikost', vel); set('#pl-rate', getLS(RKEY));
  fillVoices();
}
R.uporabi = uporabiNastavitve;
function initPlayer() {
  $('#pl-play').addEventListener('click', () => PL.state === 'play' ? plPause() : plPlay());
  // »Ustavi« pomeni: naslednjič beri od začetka (pavza pa si zapomni stavek)
  $('#pl-stop').addEventListener('click', () => { if (PL.glavno) zadnjeStavek(0, true); stopSpeak(); });
  // ob zaprtju ali skritju strani takoj shrani, kje je ostala
  document.addEventListener('visibilitychange', () => { if (document.hidden && R.shrani) R.shrani(zberiNastavitve(), true); });
  $('#pl-voice').addEventListener('change', e => { setLS(VKEY, e.target.value); if (PL.state === 'play') plPlay(); else plUI(); });
  const r = $('#pl-rate'); r.value = String(curRate()); if (!r.value) r.value = '1';
  r.addEventListener('change', e => { setLS(RKEY, e.target.value); if (PL.state === 'play') plPlay(); });
  const tm = $('#pl-tema'), vl = $('#pl-velikost');
  tm.value = document.documentElement.dataset.tema || 'temno';
  vl.value = getLS('ucilnica-velikost') || '1';
  const D = document.documentElement, rz = $('#pl-razmik');
  tm.addEventListener('change', () => { D.dataset.tema = tm.value; if (tm.value === 'temno') delete D.dataset.svetlo; else D.dataset.svetlo = '1'; setLS('ucilnica-tema', tm.value); });
  rz.value = D.dataset.razmik || 'obicajni';
  rz.addEventListener('change', () => { D.dataset.razmik = rz.value; setLS('ucilnica-razmik', rz.value); });
  vl.addEventListener('change', () => { document.documentElement.style.setProperty('--vel', vl.value); setLS('ucilnica-velikost', vl.value); });
  // vsako spremembo nastavitev shrani tudi v račun
  $('#player').addEventListener('change', () => { if (R.shrani) R.shrani(zberiNastavitve()); });
  fillVoices(); setTimeout(fillVoices, 500);
  // na telefonu so nastavitve skrite za gumbom, da predvajalnik ne zakrije pol zaslona
  const pl = $('#player'), nb = $('#pl-nast');
  nb.addEventListener('click', () => { const o = pl.classList.toggle('odprto'); nb.setAttribute('aria-expanded', String(o)); });
  // spodnji odmik strani = dejanska višina predvajalnika (nič ne ostane skrito pod njim)
  if (window.ResizeObserver) new ResizeObserver(() => document.body.style.setProperty('--plh', pl.offsetHeight + 'px')).observe(pl);
}
document.addEventListener('click', e => { const b = e.target.closest('.say'); if (!b || b.classList.contains('mic')) return; e.preventDefault(); e.stopPropagation(); speak(b.dataset.say, b); }, true);

/* ---------- strani ---------- */
const DEF_ICON = '<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><rect x="16" y="8" width="32" height="28" rx="3" fill="#fff" stroke="#4a6a8a"/><path d="M22 16h20M22 22h20M22 28h12" stroke="#4a6a8a" stroke-width="2"/></svg>';
const icon = (p, id) => (p.ikone && p.ikone[id]) || p.ikona || DEF_ICON;

/* ---------- slovarček ---------- */
const norm = t => String(t).toLowerCase().replace(/\s+/g, ' ').trim();
function najdiPojem(p, txt) { const t = norm(txt); let best = null; for (const e of (p.slovar || [])) if (t.startsWith(e[0]) && (!best || e[0].length > best[0].length)) best = e; return best; }
function pojmiIz(p, html) { const tmp = document.createElement('div'); tmp.innerHTML = html; const m = new Map(); tmp.querySelectorAll('.k').forEach(k => { const e = najdiPojem(p, k.textContent); if (e) m.set(e[1], e); }); return [...m.values()]; }
let POP = null;
function zapriPojem() { if (POP) { POP.remove(); POP = null; } }
function pokaziPojem(p, el) {
  zapriPojem(); const e = p.slovar[+el.dataset.gl]; if (!e) return;
  POP = document.createElement('div'); POP.className = 'pop'; POP.setAttribute('role', 'dialog'); POP.setAttribute('aria-label', e[1]);
  POP.innerHTML = `<div class="qtop"><b>${esc(e[1])}</b>${SAY(e[1] + '. ' + e[2])}</div><p>${esc(e[2])}</p><button class="btn2 popx" type="button">Zapri</button>`;
  document.body.appendChild(POP);
  const r = el.getBoundingClientRect();
  POP.style.top = (scrollY + r.bottom + 8) + 'px';
  POP.style.left = Math.max(8, Math.min(scrollX + r.left, scrollX + innerWidth - POP.offsetWidth - 8)) + 'px';
  const x = POP.querySelector('.popx'); x.addEventListener('click', () => { zapriPojem(); el.focus(); }); x.focus();
}
function oznaciPojme(p, root) {
  root.querySelectorAll('.k').forEach(el => { const e = najdiPojem(p, el.textContent); if (!e) return; el.classList.add('gl'); el.tabIndex = 0; el.setAttribute('role', 'button'); el.dataset.gl = p.slovar.indexOf(e); el.title = 'Klikni za razlago'; });
  root.addEventListener('click', ev => { const g = ev.target.closest('.gl'); if (g) pokaziPojem(p, g); });
  root.addEventListener('keydown', ev => { const g = ev.target.closest('.gl'); if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); pokaziPojem(p, g); } });
}
document.addEventListener('click', e => { if (POP && !POP.contains(e.target) && !e.target.closest('.gl')) zapriPojem(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') zapriPojem(); });

/* ---------- ponavljanje v presledkih (1, 2, 4, 7, 14 dni) ---------- */
const INT = [1, 2, 4, 7, 14];
function zapisiPonovitev(S, cid, ok) { const r = S._rep || (S._rep = {}); const x = r[cid] || { n: 0, t: 0 }; x.n = ok ? Math.min(x.n + 1, INT.length - 1) : 0; x.t = Date.now(); r[cid] = x; }
function zaPonoviti() {
  const out = [], now = Date.now();
  for (const id in P) { const p = P[id], r = load(id)._rep || {}; p.poglavja.forEach(c => { const x = r[c.id]; if (x && now >= x.t + INT[x.n] * 864e5) out.push({ p, c, dni: Math.floor((now - x.t) / 864e5) }); }); }
  return out.sort((a, b) => b.dni - a.dni);
}

/* ---------- miselni vzorec (iz naslovov in ključnih besed poglavja) ---------- */
const MVB = ['#5b8def', '#e8955f', '#5fc27a', '#c47ad8', '#e0b84a', '#4ab8c4'];
function miselniVzorec(c) {
  const tmp = document.createElement('div'); tmp.innerHTML = c.body; const veje = []; let cur = null;
  for (const el of tmp.children) {
    if (el.tagName === 'H2') { cur = { t: el.textContent.trim(), k: [] }; veje.push(cur); continue; }
    if (!cur) continue;
    el.querySelectorAll('.k, b').forEach(k => { const v = k.textContent.trim(); if (v && v.length < 40 && !cur.k.includes(v) && cur.k.length < 5) cur.k.push(v); });
  }
  if (!veje.length) return '';
  return `<section class="mv"><h2>Miselni vzorec</h2><p>Glavne veje poglavja. Klikni zvočnik in poslušaj vejo.</p>
   <div class="mv-c">${esc(c.t)}</div>
   <div class="mv-v">${veje.map((v, i) => `<div class="mv-b" style="--b:${MVB[i % MVB.length]}"><div class="qtop"><b>${esc(v.t)}</b>${SAY(v.t + (v.k.length ? ': ' + v.k.join(', ') : ''))}</div><div class="mv-k">${v.k.map(k => `<span>${esc(k)}</span>`).join('')}</div></div>`).join('')}</div></section>`;
}

/* ---------- tuji jezik: besede s spolom in vaje iz njih ----------
   c.besede: [[nemško (s členom), slovensko, množina?, emoji?], ...]; c.stavki: [[nemški stavek, slovenski pomen], ...] */
const CLEN = /^(der|die|das)\s+/;
function besedeHtml(c) {
  const B = c.besede || []; if (!B.length) return '';
  const spol = B.some(b => CLEN.test(b[0]));
  return `<h2>Nove besede</h2>${spol ? '<p class="spoli">Barva pove spol: <b class="g-der" lang="de">der</b> moški, <b class="g-die" lang="de">die</b> ženski, <b class="g-das" lang="de">das</b> srednji.</p>' : ''}
  <div class="bes">${B.map(b => {
    const m = b[0].match(CLEN), beseda = m ? `<b class="cl">${m[1]}</b> ${esc(b[0].slice(m[0].length))}` : esc(b[0]);
    return `<div class="be${m ? ' g-' + m[1] : ''}">${b[3] ? `<span class="em" aria-hidden="true">${b[3]}</span>` : ''}<span class="bde" lang="de">${beseda}</span><span class="bsl">${esc(b[1])}${b[2] ? `<small>množina: <span lang="de">${esc(b[2])}</span></small>` : ''}</span>${SAY(D(b[0]) + ' ' + b[1])}</div>`;
  }).join('')}</div>`;
}
function jezikVaje(p, c) {
  const B = c.besede || [], out = []; if (B.length < 3) return out;
  const druge = (b, k) => shuffle(B.filter(x => x !== b && x[k] !== b[k])).slice(0, 2).map(x => x[k]);
  // 1. poslušaj in izberi pomen (brez branja)
  shuffle(B).slice(0, 3).forEach(b => { const o = shuffle([b[1], ...druge(b, 1)]); out.push({ id: 'Poslušaj: ' + D(b[0]), q: 'Poslušaj in izberi, kaj pomeni.', audio: b[0], o, a: o.indexOf(b[1]) }); });
  // 2. kako se reče po nemško
  shuffle(B).slice(0, 2).forEach(b => { const o = shuffle([b[0], ...druge(b, 0)]); out.push({ q: `Kako se po nemško reče »${b[1]}«?`, o: o.map(D), a: o.indexOf(b[0]) }); });
  // 3. der, die ali das
  shuffle(B.filter(b => CLEN.test(b[0]))).slice(0, 2).forEach(b => { const m = b[0].match(CLEN); out.push({ q: `${D(b[0].slice(m[0].length))} (${b[1]})`, spol: true, o: ['der', 'die', 'das'].map(D), a: ['der', 'die', 'das'].indexOf(m[1]) }); });
  // 4. sestavi stavek
  shuffle(c.stavki || []).slice(0, 1).forEach(([de, sl]) => { const w = de.split(' '); let cur = shuffle(w); for (let k = 0; k < 5 && w.length > 1 && cur.join(' ') === de; k++) cur = shuffle(w); out.push({ type: 'vrsta', de: true, q: `Sestavi stavek: ${sl}`, ok: w, cur }); });
  return out;
}

/* ---------- odgovarjanje z glasom ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>';
const STOPB = new Set('je in na v z s se so da ki ali pa ga jih po za od do iz kot tudi to ta te bi ne a o'.split(' '));
const besede = t => norm(t).replace(/[^\p{L}\d\s]/gu, ' ').split(' ').filter(w => w && !STOPB.has(w));
const koren = w => /^\d/.test(w) ? w : w.slice(0, Math.max(3, Math.min(5, w.length - 1)));
function oceni(alts, odg, tuj) { const iz = tuj ? (t => t) : izgovor; const a = [...new Set(besede(iz(odg)).map(koren))]; if (!a.length) return 0; return Math.max(...alts.map(r => { const s = new Set(besede(iz(r)).map(koren)); return a.filter(x => s.has(x)).length / a.length; })); }
function poslusajOdgovor(p, c, i, btn) {
  const out = $('#glas-' + i), [q, odg] = c.re[i];
  if (!SR) { out.textContent = 'Ta brskalnik ne zna poslušati. Uporabi Microsoft Edge ali Chrome.'; return; }
  stopSpeak();
  const tuj = !!p.jezik, rec = new SR(); rec.lang = tuj ? 'de-DE' : 'sl-SI'; rec.interimResults = false; rec.maxAlternatives = 4;
  btn.classList.add('on'); out.textContent = 'Poslušam … povej odgovor.';
  rec.onresult = ev => {
    const alts = [...ev.results[0]].map(a => a.transcript), sc = Math.max(...[odg, ...(c.re[i][2] || [])].map(o => oceni(alts, o, tuj))), ok = sc >= .5;
    const msg = ok ? 'Pravilno!' : sc >= .25 ? 'Skoraj. Poglej pravilni odgovor.' : 'Ni čisto prav. Poglej pravilni odgovor.';
    out.innerHTML = `Rekla si: »${esc(alts[0])}«. <b>${msg}</b>`;
    out.previousElementSibling.open = true;
    speak(msg + (ok ? '' : ' Pravilno je: ' + (tuj ? D(odg) : odg)), btn);
    R.log({ vrsta: 'glas', predmet: p.id, poglavje: c.id, pravilni: ok ? 1 : 0, vseh: 1, napacni: ok ? null : [{ v: q, izbrala: '(odgovor z glasom)', pravilno: odg }] });
  };
  rec.onerror = ev => { out.textContent = ev.error === 'not-allowed' ? 'Dovoli uporabo mikrofona v brskalniku in poskusi znova.' : ev.error === 'no-speech' ? 'Nič nisem slišal. Poskusi znova.' : 'Poslušanje ni uspelo. Poskusi znova.'; };
  rec.onend = () => btn.classList.remove('on');
  try { rec.start(); } catch (e) { btn.classList.remove('on'); }
}

/* ---------- kartice ---------- */
function kartice(p, c) {
  document.title = 'Kartice: ' + c.t + ' – ' + p.naslov;
  // tuji jezik: kartice so besede poglavja, pol v smeri nemško → slovensko, pol obratno
  const cards = c.besede && c.besede.length
    ? c.besede.map(b => { const sl = (b[3] ? b[3] + ' ' : '') + b[1]; return Math.random() < .5 ? { f: D(b[0]), b: sl } : { f: sl, b: D(b[0]) }; })
    : pojmiIz(p, c.body).map(e => ({ f: e[1], b: e[2] })).concat(c.re.map(r => ({ f: r[0], b: r[1] })));
  let deck = shuffle(cards), i = 0, flip = false, znam = 0; const dvom = new Set();
  const draw = () => {
    if (i >= deck.length) {
      const S = load(p.id); zapisiPonovitev(S, c.id, znam / cards.length >= .7); save(p.id, S);
      R.log({ vrsta: 'kartice', predmet: p.id, poglavje: c.id, pravilni: znam, vseh: cards.length });
      app.innerHTML = `<div class="chead"><div class="wrap"><a class="back" href="#${p.id}/${c.id}">← Nazaj na poglavje</a><h1>Kartice: ${esc(c.t)}</h1></div></div>
      <div class="wrap"><div class="res"><div class="big">${'★'.repeat(starsOf(znam / cards.length))}${'☆'.repeat(3 - starsOf(znam / cards.length))}</div><h2 style="margin:8px 0">Takoj si znala ${znam} od ${cards.length}</h2><p>${znam === cards.length ? 'Odlično!' : 'Kartice, ki jih še nisi znala, si ponovila še enkrat.'}</p></div>
      <div class="row"><button class="btn2" id="kz">Še enkrat</button><a class="btn" href="#${p.id}/${c.id}/vaje">Reši vaje</a></div></div>`;
      $('#kz').addEventListener('click', () => kartice(p, c)); return;
    }
    const k = deck[i], txt = flip ? k.b : k.f;
    app.innerHTML = `<div class="chead"><div class="wrap"><a class="back" href="#${p.id}/${c.id}">← Nazaj na poglavje</a><h1>Kartice: ${esc(c.t)}</h1><p>Kartica ${i + 1} od ${deck.length}. Preberi ali poslušaj, povej odgovor, nato obrni.</p></div></div>
    <div class="wrap"><div class="kart ${flip ? 'zadaj' : ''}" id="kart" tabindex="0"><small>${flip ? 'Odgovor' : 'Vprašanje ali pojem'}</small><div class="kt">${deHtml(esc(txt))}</div><div class="qtop" style="justify-content:flex-end">${SAY(txt)}</div></div>
    <div class="row">${flip ? '<button id="kda">Znam</button><button class="btn2" id="kne">Še ne</button>' : '<button id="kob">Obrni kartico</button>'}</div></div>`;
    const nx = ok => { if (ok) { if (!dvom.has(k)) znam++; } else if (!dvom.has(k)) { dvom.add(k); deck.push(k); } i++; flip = false; draw(); };
    if (flip) { $('#kda').addEventListener('click', () => nx(true)); $('#kne').addEventListener('click', () => nx(false)); }
    else $('#kob').addEventListener('click', () => { flip = true; draw(); });
    const sb = app.querySelector('#kart .say'); setTimeout(() => speak(txt, sb), 250);
  };
  draw();
}

function userBar() {
  if (!R.on || !R.user) return '';
  const ime = R.profil ? R.profil.ime : '';
  return `<div class="ubar">${ime ? 'Prijavljen/a: <b>' + esc(ime) + '</b>' : ''}${R.profil && R.profil.vloga === 'stars' ? ' · <a href="#starsi">Pregled napredka</a>' : ''} · <button class="linkbtn" id="odjava" type="button">Odjava</button></div>`;
}
document.addEventListener('click', async e => {
  if (e.target.id !== 'odjava') return;
  stopSpeak();
  try { if (R.shrani) await R.shrani(zberiNastavitve(), true); } catch (er) {}
  try { localStorage.removeItem(ZKEY); } catch (er) {} // naslednji uporabnik naj ne vidi tega mesta; ob prijavi pride iz računa
  await R.logout(); location.hash = ''; route();
});
function prijava(napaka) {
  document.title = 'Prijava – Učilnica';
  app.innerHTML = `<div class="vstop">
   <section class="vstop-l" aria-label="Učilnica">
    <div class="logo"><span class="logo-i" aria-hidden="true"><svg viewBox="0 0 32 32" width="22" height="22"><path d="M5 7c4-1.5 7.5-1 11 1.5V26c-3.5-2.5-7-3-11-1.5z" fill="currentColor"/><path d="M27 7c-4-1.5-7.5-1-11 1.5V26c3.5-2.5 7-3 11-1.5z" fill="currentColor" opacity=".6"/></svg></span>Učilnica</div>
    <div class="vstop-txt"><h1>Poslušaj, preberi,<br><span>zapomni si.</span></h1>
     <p>Vsi predmeti na enem mestu.<br>Branje na glas, vaje in kartice.</p></div>
    <small class="vstop-noga">Učilnica</small>
   </section>
   <section class="vstop-d">
    <form id="login" class="login" autocomplete="on">
     <h2>Prijava</h2>
     <label for="lg-ime">E-pošta</label><input id="lg-ime" name="username" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" required>
     <label for="lg-geslo">Geslo</label><input id="lg-geslo" name="password" type="password" autocomplete="current-password" required>
     <div class="err" id="lg-err" role="alert">${napaka || ''}</div>
     <button type="submit" id="lg-btn">Prijava</button>
     <p class="vstop-op">Račun ti nastavi starš. Če si pozabila geslo, vprašaj atija ali mami.</p>
    </form>
   </section></div>`;
  $('#login').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('#lg-btn'); b.disabled = true; b.textContent = 'Prijavljam …';
    try { await R.login($('#lg-ime').value, $('#lg-geslo').value); location.hash = ''; route(); }
    catch (er) { prijava(/invalid|credentials/i.test(er.message || '') ? 'Napačno uporabniško ime ali geslo.' : 'Prijava ni uspela. Preveri povezavo in poskusi znova.'); }
  });
  setTimeout(() => { const i = $('#lg-ime'); if (i) i.focus(); }, 50);
}
/* »Nadaljuj, kjer si ostala« na začetni strani. */
function nadaljujHtml() {
  const z = beriZadnje(), p = z && P[z.p], c = p && p.poglavja.find(x => x.id === z.c);
  if (!c) return '';
  let href = `#${p.id}/${c.id}`, gumb = '▶ Nadaljuj', opis = z.del > 0 || z.st > 0 ? 'Nadaljuj, kjer si ostala.' : 'To poglavje si nazadnje odprla.', ime = c.t;
  if (z.konec) {
    const ima = (load(p.id)[c.id] || 0) > 0, nx = p.poglavja[p.poglavja.indexOf(c) + 1];
    if (!ima) { href += '/vaje'; gumb = 'Reši vaje'; opis = 'Poglavje si prebrala. Zdaj reši vaje.'; }
    else if (nx) { href = `#${p.id}/${nx.id}`; gumb = '▶ Začni'; opis = 'Naslednje poglavje'; ime = nx.t; }
    else { href = `#${p.id}/preizkus`; gumb = 'Preizkus znanja'; opis = 'Vsa poglavja si prebrala. Preizkusi, kaj znaš.'; ime = p.naslov; }
  }
  return `<div class="pon nadaljuj"><div><small>${esc(p.naslov)}</small><h2>${esc(ime)}</h2><p>${opis}</p></div><a class="btn" href="${href}">${gumb}</a></div>`;
}
const NOGA = () => `<footer>${R.on ? 'Napredek se shrani v tvoj račun.' : 'Napredek se shrani samo v tem brskalniku.'}</footer>`;
function hub() {
  document.title = 'Učilnica';
  app.innerHTML = `
  <div class="hub"><div class="wrap wide">${userBar()}<h1>Učilnica</h1>
   <p>Izberi predmet. Preberi ali poslušaj poglavje, reši vaje in zbiraj zvezdice.</p>
   ${nadaljujHtml()}
   ${(() => { const d = zaPonoviti().slice(0, 6); return d.length ? `<div class="pon"><h2>Ponovi danes</h2><p>Ta poglavja je čas ponoviti, da si jih bolje zapomniš.</p><div class="pon-l">${d.map(x => `<div><b>${esc(x.c.t)}</b><small>${esc(x.p.naslov)} · nazadnje pred ${x.dni} ${x.dni === 1 ? 'dnem' : 'dnevi'}</small><span><a class="btn" href="#${x.p.id}/${x.c.id}/kartice">Kartice</a> <a class="btn btn2" href="#${x.p.id}/${x.c.id}/vaje">Vaje</a></span></div>`).join('')}</div></div>` : ''; })()}
   <div class="subs">${window.PREDMETI.filter(m => P[m.id]).map(m => {
     const p = P[m.id], s = load(p.id), max = p.poglavja.length * 3, got = p.poglavja.reduce((a, c) => a + (s[c.id] || 0), 0);
     return `<a class="sub" href="#${p.id}"><div class="pic" style="--c:${m.barva || '#dfeefa'}">${p.ikona || DEF_ICON}</div>
      <div class="txt"><h2>${p.naslov}</h2><small>${m.opis || p.opis || ''}</small><small>${p.poglavja.length} poglavij · ${got} od ${max} zvezdic</small>
      <div class="meter"><span style="width:${max ? got / max * 100 : 0}%"></span></div></div></a>`;
   }).join('')}</div></div></div>
  <div class="wrap wide">${NOGA()}</div>`;
}

function tlSvg(p, i) {
  const E = p.casovniTrak, n = E.length, X = E.map((_, j) => 40 + j * (325 / Math.max(1, n - 1)));
  const ic = icon(p, E[i][3]).replace('<svg viewBox="0 0 64 44">', '<svg viewBox="0 0 64 44" width="64" height="44">');
  return `<svg viewBox="0 0 400 150" role="img" aria-label="Časovni trak: ${esc(E[i][0])}">
  <rect width="400" height="150" rx="12" fill="#cfe6f5"/><rect y="104" width="400" height="46" fill="#9cc46a"/>
  <line x1="30" y1="118" x2="375" y2="118" stroke="#24446b" stroke-width="4" stroke-linecap="round"/>
  ${X.map((x, j) => `<circle cx="${x}" cy="118" r="${j === i ? 9 : 5}" fill="${j === i ? '#f5d547' : '#24446b'}" stroke="#24446b" stroke-width="2"/>`).join('')}
  <g transform="translate(${Math.min(330, Math.max(6, X[i] - 32))} 22)">${ic}</g>
  <path d="M${X[i]} 70 v38" stroke="#24446b" stroke-width="2" stroke-dasharray="3 3"/></svg>`;
}

function subject(p) {
  document.title = p.naslov + ' – Učilnica';
  const S = load(p.id), done = p.poglavja.filter(c => S[c.id]).length, t = S.preizkus, nq = NQ(p);
  const E = p.casovniTrak;
  const pic = p.hero ? `<div class="tl">${p.hero}</div>` : E ?`<div class="tl"><div id="tls">${tlSvg(p, 0)}</div><div class="now" id="tln">${E[0][0]}</div><div class="fact" id="tlf">${E[0][1]} · ${E[0][2]}</div>
     <label for="tlr">Premakni drsnik skozi čas</label><input type="range" id="tlr" min="0" max="${E.length - 1}" step="1" value="0"></div>`
    : `<div class="icons">${p.poglavja.slice(0, 6).map(c => `<div>${icon(p, c.id)}</div>`).join('')}</div>`;
  app.innerHTML = `
  <div class="hero"><div class="wrap wide hgrid">
   <div><a class="back" href="#">← Učilnica</a><h1 style="margin-top:10px">${p.naslov}</h1><p>Preberi poglavje. Potem reši vaje. Na koncu naredi preizkus.</p>
   <div class="row"><a class="btn" href="#${p.id}/${p.poglavja[0].id}">Začni</a><a class="btn btn2" href="#${p.id}/preizkus">Preizkus znanja</a></div></div>
   ${pic}
  </div></div>
  <div class="wrap"><h2>Poglavja</h2><p>Opravljenih poglavij: <b>${done}</b> od ${p.poglavja.length}</p>
  <ol class="list">${p.poglavja.map((c, i) => `<li><div class="num">${i + 1}</div><div class="ico">${icon(p, c.id)}</div><div><a href="#${p.id}/${c.id}">${c.t}</a><small>${c.s}</small></div>${starHtml(S[c.id] || 0)}</li>`).join('')}
  <li><div class="num q">?</div><div class="ico" style="background:#f7d8d2;font-weight:700;color:#7a2a20;font-size:22px">?</div><div><a href="#${p.id}/preizkus">Preizkus znanja</a><small>${nq} vprašanj iz vseh poglavij${t ? ` · najboljši rezultat ${t}/${nq}` : ''}</small></div>${starHtml(t ? starsOf(t / nq) : 0)}</li></ol>
  ${NOGA()}</div>`;
  if (p.init) try { p.init(app.querySelector('.hero')); } catch (e) { console.error(e); }
  const r = $('#tlr');
  if (r) r.addEventListener('input', () => { const i = +r.value; $('#tls').innerHTML = tlSvg(p, i); $('#tln').textContent = E[i][0]; $('#tlf').textContent = E[i][1] + ' · ' + E[i][2]; });
}

/* Cilji poglavja: iz naslovov razdelkov (ali c.cilji). */
function cilji(c) {
  const h = c.cilji || [...c.body.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map(m => m[1].replace(/<[^>]+>/g, '').trim()).slice(0, 5);
  if (!h.length) return '';
  return `<div class="cilji"><div class="qtop"><h3>Kaj se boš naučila</h3>${SAY('Kaj se boš naučila. ' + h.join('. '))}</div><ul>${h.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}

/* Način po korakih: poglavje po razdelkih, po vsakem hitro preverjanje, po vsakih dveh predlog za odmor. */
const KKEY = 'ucilnica-koraki';
function poKorakih(p, c, start, obKoraku) {
  const art = $('#txt'), konec = $('#konec'), short = art.querySelector('.short');
  const kids = [...art.children].filter(el => el !== short && !el.classList.contains('cilji'));
  const deli = []; let cur = null;
  kids.forEach(el => { if (el.tagName === 'H2' || !cur) { cur = document.createElement('section'); cur.className = 'del'; art.insertBefore(cur, el); deli.push(cur); } cur.appendChild(el); });
  if (getLS(KKEY) === 'vse' || deli.length < 2) return;
  let k = Math.max(0, Math.min(+start || 0, deli.length - 1)), prvic = true;
  short.hidden = true; konec.hidden = true;
  const box = document.createElement('div'); box.className = 'korak';
  const naprej = () => {
    if (k === deli.length - 1) {
      box.remove(); short.hidden = false; konec.hidden = false; stopSpeak(); if (obKoraku) obKoraku(-1);
      short.scrollIntoView({ block: 'start', behavior: 'smooth' }); return;
    }
    k++;
    if (k % 2 === 0) {
      stopSpeak(); let sek = 60, tm = null;
      box.innerHTML = `<div class="kprog">Prebrala si že ${k} od ${deli.length} delov</div><p><b>Odlično! Si za kratek odmor?</b> Vstani, pretegni se in popij malo vode.</p><div class="row"><button id="k-odmor">Odmor 1 minuta</button><button class="btn2" id="k-dalje">Nadaljuj brez odmora</button></div><div class="fb" id="k-cas" aria-live="polite"></div>`;
      $('#k-dalje').addEventListener('click', () => { clearInterval(tm); pokazi(); });
      $('#k-odmor').addEventListener('click', e => { e.target.disabled = true; tm = setInterval(() => { sek--; $('#k-cas').textContent = sek > 0 ? `Odmor: še ${sek} sekund` : 'Odmor je končan. Gremo naprej!'; if (sek <= 0) { clearInterval(tm); speak('Odmor je končan. Gremo naprej!', $('#k-dalje')); } }, 1000); $('#k-cas').textContent = 'Odmor: še 60 sekund'; });
      return;
    }
    pokazi();
  };
  const pokazi = () => {
    deli.forEach((d, j) => d.hidden = j > k);
    deli[k].after(box);
    const zadnji = k === deli.length - 1, pj = pojmiIz(p, deli[k].innerHTML);
    const e = pj.length ? pj[Math.floor(Math.random() * pj.length)] : null, drug = e ? shuffle((p.slovar || []).filter(x => x !== e))[0] : null;
    const op = e && drug ? shuffle([[e[2], 1], [drug[2], 0]]) : [];
    box.innerHTML = `<div class="kprog">Del ${k + 1} od ${deli.length}</div>` +
      (op.length ? `<div class="kq"><div class="qtop"><b>Hitro preverjanje: kaj pomeni »${esc(e[1])}«?</b>${SAY('Hitro preverjanje. Kaj pomeni ' + e[1] + '? Prva možnost: ' + op[0][0] + ' Druga možnost: ' + op[1][0])}</div>
       <div class="opts">${op.map((o, j) => `<button data-ok="${o[1]}">${j ? 'B' : 'A'}: ${esc(o[0])}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>` : '') +
      `<div class="row"><button class="knaprej" ${op.length ? 'disabled' : ''}>${zadnji ? 'Končaj poglavje' : 'Naprej na del ' + (k + 2)}</button></div>`;
    box.querySelectorAll('[data-ok]').forEach(bt => bt.addEventListener('click', () => {
      const ok = bt.dataset.ok === '1'; box.querySelectorAll('[data-ok]').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
      if (!ok) bt.classList.add('no');
      box.querySelector('.fb').textContent = ok ? 'Pravilno!' : 'Ni čisto prav. Pravilni odgovor je označen z zeleno.';
      box.querySelector('.knaprej').disabled = false;
      speak(ok ? 'Pravilno!' : 'Ni čisto prav. Pravilno je: ' + e[2], bt);
    }));
    box.querySelector('.knaprej').addEventListener('click', () => { stopSpeak(); naprej(); if (!box.isConnected) return; deli[k].scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    if (obKoraku) obKoraku(k, deli[k], prvic); prvic = false;
  };
  pokazi();
}

/* Povej s svojimi besedami: prosto pripovedovanje, stran prešteje omenjene ključne pojme. */
function razlozi(p, c, btn) {
  const pj = pojmiIz(p, c.body), out = $('#rz-txt'), rez = $('#rz-rez'), kon = $('#rz-kon');
  stopSpeak(); rez.innerHTML = '';
  const rec = new SR(); rec.lang = 'sl-SI'; rec.continuous = true; rec.interimResults = true;
  let koncno = '', stop = null;
  btn.disabled = true; kon.hidden = false; out.textContent = 'Poslušam … pripoveduj.';
  rec.onresult = ev => { let vmes = ''; for (let i = ev.resultIndex; i < ev.results.length; i++) { if (ev.results[i].isFinal) koncno += ev.results[i][0].transcript + ' '; else vmes += ev.results[i][0].transcript; } out.textContent = (koncno + vmes).trim() || 'Poslušam …'; };
  rec.onerror = ev => { out.textContent = ev.error === 'not-allowed' ? 'Dovoli uporabo mikrofona v brskalniku in poskusi znova.' : ev.error === 'no-speech' ? 'Nič nisem slišal. Poskusi znova.' : 'Poslušanje ni uspelo. Poskusi znova.'; };
  rec.onend = () => {
    clearTimeout(stop); btn.disabled = false; kon.hidden = true;
    const t = izgovor(koncno).toLowerCase(); if (!t.trim()) return;
    const ima = pj.filter(e => t.includes(e[0])), manj = pj.filter(e => !ima.includes(e)), r = pj.length ? ima.length / pj.length : 0;
    const msg = r >= .6 ? 'Odlično razloženo!' : r >= .3 ? 'Dobro! Lahko bi dodala še kakšen pojem.' : 'Lep začetek. Pomagaj si z miselnim vzorcem in poskusi še enkrat.';
    rez.innerHTML = `<p><b>${msg}</b> Omenila si ${ima.length} od ${pj.length} pomembnih pojmov.</p>
      ${ima.length ? `<div class="mv-k" style="--b:#5fc27a">${ima.map(e => `<span>✓ ${esc(e[1])}</span>`).join('')}</div>` : ''}
      ${manj.length ? `<p style="margin-top:10px">Lahko bi omenila še:</p><dl class="slov-l">${manj.slice(0, 6).map(e => `<div><dt>${esc(e[1])}</dt><dd>${esc(e[2])}</dd>${SAY(e[1] + '. ' + e[2])}</div>`).join('')}</dl>` : ''}`;
    speak(msg + ' Omenila si ' + ima.length + ' od ' + pj.length + ' pomembnih pojmov.', btn);
    R.log({ vrsta: 'glas', predmet: p.id, poglavje: c.id, pravilni: ima.length, vseh: pj.length, napacni: null });
  };
  kon.onclick = () => rec.stop();
  stop = setTimeout(() => rec.stop(), 120000);
  try { rec.start(); } catch (e) { btn.disabled = false; kon.hidden = true; }
}

function chapter(p, c) {
  document.title = c.t + ' – ' + p.naslov;
  R.log({ vrsta: 'odprto', predmet: p.id, poglavje: c.id });
  const i = p.poglavja.indexOf(c), nx = p.poglavja[i + 1], nacin = getLS(KKEY) === 'vse' ? 'vse' : 'koraki', pj = pojmiIz(p, c.body);
  app.innerHTML = `
  <div class="chead"><div class="wrap"><a class="back" href="#${p.id}">← ${p.naslov}: vsa poglavja</a><h1>${c.t}</h1>
  <div class="row"><a class="btn" href="#${p.id}/${c.id}/vaje">Reši vaje</a><button class="btn2" id="say">Preberi na glas</button><a class="btn btn2" href="#${p.id}/${c.id}/kartice">Kartice</a>
   <label class="nacin">Branje <select id="nacin"><option value="koraki"${nacin === 'koraki' ? ' selected' : ''}>po korakih</option><option value="vse"${nacin === 'vse' ? ' selected' : ''}>vse naenkrat</option></select></label></div></div></div>
  <div class="wrap"><article id="txt">${cilji(c)}${c.body}${besedeHtml(c)}
  <div class="short"><div class="qtop"><h3>Na kratko</h3>${SAY('Na kratko. ' + c.sh.join(' '))}</div><ul>${c.sh.map(x => `<li>${deHtml(x)}</li>`).join('')}</ul></div></article>
  <div id="konec">
  ${miselniVzorec(c)}
  ${pj.length ? `<details class="slov"><summary><span>Slovarček poglavja (${pj.length} pojmov)</span></summary><dl>${pj.map(e => `<div><dt>${esc(e[1])}</dt><dd>${esc(e[2])}</dd>${SAY(e[1] + '. ' + e[2])}</div>`).join('')}</dl></details>` : ''}
  ${p.jezik ? `<h2>Povej po nemško</h2><p>${SR ? 'Klikni mikrofon in povej po nemško. Ali pa povej na glas in klikni, da preveriš.' : 'Najprej povej na glas. Potem klikni in preveri.'}</p>` : `<h2>Se spomniš?</h2><p>${SR ? 'Klikni mikrofon in povej odgovor. Ali pa odgovori na glas in klikni, da preveriš.' : 'Najprej odgovori na glas. Potem klikni in preveri.'}</p>`}
  ${c.re.map((r, i) => `<details><summary><span>${deHtml(r[0])}</span>${SAY(r[0])}${SR ? `<button class="say mic" type="button" data-mic="${i}" aria-label="Povej odgovor" title="Povej odgovor">${MIC}</button>` : ''}</summary><p>${p.jezik ? `<span lang="de">${esc(r[1])}</span>${SAY(D(r[1]))}` : `<span>${r[1]}</span>${SAY(r[1])}`}</p></details><div class="glas" id="glas-${i}" aria-live="polite"></div>`).join('')}
  ${SR && pj.length >= 2 ? `<section class="razlozi"><h2>Povej s svojimi besedami</h2><p>Klikni »Začni govoriti« in povej, kaj si se naučila. Ko končaš, klikni »Končaj«.</p>
   <div class="row"><button id="rz-zac" type="button">${MIC} Začni govoriti</button><button class="btn2" id="rz-kon" type="button" hidden>Končaj</button></div>
   <div id="rz-txt" class="rz-txt" aria-live="polite"></div><div id="rz-rez" aria-live="polite"></div></section>` : ''}
  <div class="row"><a class="btn" href="#${p.id}/${c.id}/vaje">Reši vaje</a>${nx ? `<a class="btn btn2" href="#${p.id}/${nx.id}">Naslednje poglavje</a>` : `<a class="btn btn2" href="#${p.id}/preizkus">Preizkus znanja</a>`}</div>
  </div>
  ${NOGA()}</div>`;
  const sb = $('#say'); sb.addEventListener('click', () => speak($('#txt'), sb, 'Preberi na glas'));
  $('#nacin').addEventListener('change', e => { setLS(KKEY, e.target.value); if (R.shrani) R.shrani(zberiNastavitve()); chapter(p, c); });
  oznaciPojme(p, app);
  app.querySelectorAll('.mic').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); poslusajOdgovor(p, c, +b.dataset.mic, b); }, true));
  const rz = $('#rz-zac'); if (rz) rz.addEventListener('click', () => razlozi(p, c, rz));
  if (c.init) try { c.init($('#txt')); } catch (e) { console.error(e); }
  // nadaljuj, kjer je ostala (isto poglavje, ki ga še ni prebrala do konca)
  const z0 = beriZadnje(), isti = !!(z0 && z0.p === p.id && z0.c === c.id && !z0.konec);
  const Z = isti ? z0 : { p: p.id, c: c.id, del: 0, st: 0 };
  zapisiZadnje(Z, true);
  poKorakih(p, c, Z.del, (k, del, prvic) => {
    const z = beriZadnje() || Z;
    if (k < 0) { z.konec = true; z.st = 0; zapisiZadnje(z, true); return; }
    if (prvic) return;
    // nov del: branje naj se začne na začetku tega dela
    const i = toParts($('#txt')).findIndex(x => del.contains(x.el));
    z.del = k; z.st = Math.max(0, i); zapisiZadnje(z, true);
  });
  if (isti && Z.st > 0) setTimeout(() => {
    const parts = toParts($('#txt')); if (Z.st >= parts.length) return;
    PL.parts = parts; PL.n = Z.st; PL.state = 'pause'; PL.btn = sb; PL.label = 'Preberi na glas'; PL.glavno = true;
    plUI(); oznaci(parts[Z.st].el);
    const st = $('#pl-st'); if (st) st.textContent = `Nadaljuješ, kjer si ostala: stavek ${Z.st + 1} od ${parts.length}. Klikni ▶ Nadaljuj.`;
  }, 0);
}

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Vrstni red: najprej vprašanja, pri katerih se je zmotila (premešana), nato ostala (premešana).
const qid = q => q.id || q.q;
const uredi = (p, qs) => { const N = new Set(load(p.id)._napake || []); return [...shuffle(qs.filter(q => N.has(qid(q)))), ...shuffle(qs.filter(q => !N.has(qid(q))))]; };
const prep = (arr, from) => arr.map(x => { const o = shuffle(x.slice(1)); return { q: x[0], o, a: o.indexOf(x[1]), from }; });

/* Ali je odgovor pravilen (za vse vrste vprašanj). */
const prav = (q, x) => q.type ? !!(x && x.ok) : x === q.a;
const opisOdg = (q, x) => q.type === 'tf' ? (x && x.c ? 'drži' : 'ne drži') : q.type === 'pari' ? (x ? x.n + ' napačnih povezav' : '') : q.type === 'vrsta' ? (x ? x.cur.join(', ') : '') : q.o[x];
const opisPrav = q => q.type === 'tf' ? (q.t ? 'drži' : 'ne drži (pravilno: ' + q.pr + ')') : q.type === 'pari' ? 'vse povezave pravilne' : q.type === 'vrsta' ? q.ok.join(q.de ? ' ' : ', ') : q.o[q.a];

/* Vaje poglavja: izbirna vprašanja + drži/ne drži + poveži pare + razvrsti po vrsti. */
function sestaviVaje(p, c) {
  const vse = p.jezik ? shuffle(p.vprasanja[c.id] || []).slice(0, 5) : p.vprasanja[c.id] || [], tf = shuffle(vse).slice(0, Math.min(2, Math.max(0, vse.length - 4)));
  const out = prep(vse.filter(x => !tf.includes(x)));
  tf.forEach((x, i) => { const t = i % 2 === 0, odg = t ? x[1] : x[2 + Math.floor(Math.random() * (x.length - 2))]; out.push({ type: 'tf', q: x[0] + ' → ' + odg, t, pr: x[1] }); });
  const pj = pojmiIz(p, c.body);
  if (pj.length >= 3) { const s4 = shuffle(pj).slice(0, 4); out.push({ type: 'pari', q: 'Poveži pojme z razlagami.', L: s4.map(e => e[1]), D: shuffle(s4.map(e => e[2])), key: Object.fromEntries(s4.map(e => [e[1], e[2]])) }); }
  const v = p.vrstni && p.vrstni[c.id]; if (v) out.push({ type: 'vrsta', de: !!p.jezik, q: 'Razvrsti po vrsti: ' + v[0], ok: v[1], cur: shuffle(v[1]) });
  return out.concat(jezikVaje(p, c));
}

function quiz(p, key, title, qs, back) {
  document.title = title + ' – ' + p.naslov;
  const ans = {}, tmp = {};
  const konec = () => {
    const g = qs.filter((q, k) => prav(q, ans[k])).length, S = load(p.id);
    const nap = new Set(S._napake || []); qs.forEach((q, k) => prav(q, ans[k]) ? nap.delete(qid(q)) : nap.add(qid(q))); S._napake = [...nap].slice(-200);
    if (key === 'preizkus') S.preizkus = Math.max(S.preizkus || 0, g); else { S[key] = Math.max(S[key] || 0, starsOf(g / qs.length)); zapisiPonovitev(S, key, g / qs.length >= .7); }
    save(p.id, S);
    R.log({ vrsta: key === 'preizkus' ? 'preizkus' : 'vaje', predmet: p.id, poglavje: key === 'preizkus' ? null : key, pravilni: g, vseh: qs.length,
      napacni: qs.map((q, k) => prav(q, ans[k]) ? null : { v: qid(q), izbrala: opisOdg(q, ans[k]), pravilno: opisPrav(q) }).filter(Boolean) });
  };
  const odgovori = (i, x) => { if (ans[i] !== undefined) return; ans[i] = x; if (Object.keys(ans).length === qs.length) konec(); stopSpeak(); const y = window.scrollY; draw(); window.scrollTo(0, y); };
  const karta = (q, i) => {
    const x = ans[i], done = x !== undefined, ok = done && prav(q, x);
    const fb = !done ? '' : ok ? 'Pravilno!' : q.type === 'tf' ? (q.t ? 'Ni pravilno. Trditev drži.' : 'Ni pravilno. Trditev ne drži. Pravilno je: ' + q.pr) : q.type === 'pari' ? 'Povezala si vse, a z ' + x.n + ' napačnimi poskusi. Naslednjič bo šlo bolje!' : 'Ni pravilno. Pravilno je: ' + opisPrav(q);
    let say, body;
    if (q.type === 'tf') {
      say = `Vprašanje ${i + 1}. Ali drži? ${q.q}. ` + (done ? fb : 'Izberi: drži ali ne drži.');
      body = `<div class="opts tf">${[[true, 'Drži'], [false, 'Ne drži']].map(([v, l]) => `<button data-tf="${v}" ${done ? 'disabled' : ''} class="${done && v === q.t ? 'ok' : done && x.c === v ? 'no' : ''}">${l}</button>`).join('')}</div>`;
    } else if (q.type === 'pari') {
      const st = tmp[i] || (tmp[i] = { sel: null, m: {}, n: 0 });
      say = `Vprašanje ${i + 1}. ${q.q} Pojmi: ${q.L.join(', ')}. Razlage: ${q.D.join(' ')}`;
      body = `<p class="muted">Klikni pojem, nato njegovo razlago.</p><div class="pari"><div>${q.L.map((l, j) => `<button data-l="${j}" ${done || st.m[l] ? 'disabled' : ''} class="${st.m[l] || done ? 'ok' : st.sel === j ? 'izbran' : ''}">${esc(l)}</button>`).join('')}</div><div>${q.D.map((d, j) => { const used = Object.values(st.m).includes(d) || done; return `<button data-d="${j}" ${used ? 'disabled' : ''} class="${used ? 'ok' : ''}">${esc(d)}</button>`; }).join('')}</div></div>`;
    } else if (q.type === 'vrsta') {
      const cur = done ? x.cur : (tmp[i] || (tmp[i] = q.cur.slice()));
      say = `Vprašanje ${i + 1}. ${q.q}. Zdaj je vrstni red: ${cur.map(x => q.de ? D(x) : x).join(', ')}.` + (done ? ' ' + fb : '');
      body = `<ol class="vrsta">${cur.map((it, j) => `<li class="${done ? (it === q.ok[j] ? 'ok' : 'no') : ''}"><span${q.de ? ' lang="de"' : ''}>${esc(it)}</span>${done ? '' : `<span class="vb"><button class="btn2" data-gor="${j}" aria-label="Premakni gor" ${j === 0 ? 'disabled' : ''}>↑</button><button class="btn2" data-dol="${j}" aria-label="Premakni dol" ${j === cur.length - 1 ? 'disabled' : ''}>↓</button></span>`}</li>`).join('')}</ol>${done ? '' : '<button class="preveri">Preveri vrstni red</button>'}`;
    } else {
      say = `Vprašanje ${i + 1}. ${q.q} ` + (q.audio ? D(q.audio) + ' ' : '') + (done ? fb : q.spol ? 'Izberi: ' + D('der, die, das') : 'Možni odgovori: ' + q.o.map((o, k) => 'ABCD'[k] + ': ' + o + '.').join(' '));
      body = (q.audio ? `<button class="say poslusaj" type="button" data-say="${esc(D(q.audio))}">${SPK} Poslušaj besedo</button>` : '') + `<div class="opts${q.spol ? ' spol' : ''}">${q.o.map((o, j) => `<button data-o="${j}" ${done ? 'disabled' : ''} class="${q.spol ? 'g-' + brezOznak(o) + ' ' : ''}${done && j === q.a ? 'ok' : done && j === x ? 'no' : ''}">${q.spol ? '' : 'ABCD'[j] + ': '}${deHtml(o)}</button>`).join('')}</div>`;
    }
    const lbl = q.type === 'tf' ? 'Drži ali ne drži?' : q.type === 'pari' ? 'Poveži pare' : q.type === 'vrsta' ? (q.de && /^Sestavi/.test(q.q) ? 'Sestavi stavek' : 'Razvrsti') : q.audio ? 'Poslušanje' : q.spol ? 'der, die ali das?' : '';
    return `<div class="qc ${done ? (ok ? 'good' : 'bad') : ''}" data-i="${i}"><div class="qtop"><div class="qq">${lbl ? `<span class="tip">${lbl}</span>` : ''}${i + 1}. ${deHtml(esc(q.q))}${q.from ? `<small>${q.from}</small>` : ''}</div>${SAY(say)}</div>${body}<div class="fb">${deHtml(fb)}</div></div>`;
  };
  const draw = () => {
    const n = Object.keys(ans).length, good = qs.filter((q, i) => prav(q, ans[i])).length, end = n === qs.length, st = starsOf(good / qs.length);
    app.innerHTML = `
    <div class="chead"><div class="wrap"><a class="back" href="${back.href}">← ${back.t}</a><h1>${title}</h1><p>Odgovorjenih: ${n} od ${qs.length}.</p></div></div>
    <div class="wrap"><div class="qs">${qs.map(karta).join('')}</div>
    ${end ? `<div class="res"><div class="big">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div><h2 style="margin:8px 0">${good} od ${qs.length} pravilnih</h2><p>${good === qs.length ? 'Odlično, vse pravilno!' : good / qs.length >= .7 ? 'Zelo dobro!' : 'Še enkrat preberi poglavje in poskusi znova.'}</p></div>` : ''}
    <div class="row"><button class="btn2" id="again">Reši znova</button><a class="btn" href="${back.href}">${back.t}</a>${back.next ? `<a class="btn btn2" href="${back.next}">Naslednje poglavje</a>` : ''}</div>
    ${NOGA()}</div>`;
    app.querySelectorAll('.qc').forEach(card => {
      const i = +card.dataset.i, q = qs[i];
      card.querySelectorAll('[data-o]').forEach(b => b.addEventListener('click', () => odgovori(i, +b.dataset.o)));
      card.querySelectorAll('[data-tf]').forEach(b => b.addEventListener('click', () => { const c = b.dataset.tf === 'true'; odgovori(i, { ok: c === q.t, c }); }));
      card.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { tmp[i].sel = +b.dataset.l; draw(); }));
      card.querySelectorAll('[data-d]').forEach(b => b.addEventListener('click', () => {
        const st = tmp[i]; if (st.sel == null) return; const l = q.L[st.sel], d = q.D[+b.dataset.d];
        if (q.key[l] === d) { st.m[l] = d; st.sel = null; if (Object.keys(st.m).length === q.L.length) return odgovori(i, { ok: st.n === 0, n: st.n }); }
        else { st.n++; b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 700); return; }
        const y = window.scrollY; draw(); window.scrollTo(0, y);
      }));
      const mv = (j, d) => { const cur = tmp[i]; [cur[j], cur[j + d]] = [cur[j + d], cur[j]]; const y = window.scrollY; draw(); window.scrollTo(0, y); };
      card.querySelectorAll('[data-gor]').forEach(b => b.addEventListener('click', () => mv(+b.dataset.gor, -1)));
      card.querySelectorAll('[data-dol]').forEach(b => b.addEventListener('click', () => mv(+b.dataset.dol, 1)));
      const pv = card.querySelector('.preveri'); if (pv) pv.addEventListener('click', () => { const cur = tmp[i]; odgovori(i, { ok: cur.every((it, j) => it === q.ok[j]), cur: cur.slice() }); });
    });
    $('#again').addEventListener('click', () => { stopSpeak(); route(); });
  };
  draw();
}

function route() {
  stopSpeak(); zapriPojem();
  if (R.on && !R.user) { $('#player').hidden = true; return prijava(); }
  if (R.on && R.user && R.brezProfila) {
    $('#player').hidden = true; document.title = 'Učilnica';
    app.innerHTML = `<div class="hub" style="min-height:100vh"><div class="wrap">${userBar()}<h1>Učilnica</h1><p>Ta račun še ni nastavljen (manjka profil učenca ali starša). Starš ga nastavi v Supabase z datoteko supabase/uporabniki.sql.</p></div></div>`;
    return;
  }
  const h0 = decodeURIComponent(location.hash.slice(1));
  if (R.on && R.profil && R.profil.vloga === 'stars' && (h0 === '' || h0 === 'starsi')) { $('#player').hidden = true; return window.Starsi ? window.Starsi(app, P, esc) : hub(); }
  const pl = $('#player'); if (pl) pl.hidden = !P[decodeURIComponent(location.hash.slice(1)).split('/')[0]];
  const [pid, cid, extra] = h0.split('/');
  KJE = { predmet: P[pid] ? pid : null, poglavje: P[pid] && cid !== 'preizkus' ? cid || null : null };
  const p = P[pid];
  if (!p) hub();
  else if (cid === 'preizkus') {
    const qs = shuffle(uredi(p, p.poglavja.flatMap(c => prep(p.vprasanja[c.id] || [], c.t).concat(p.jezik ? jezikVaje(p, c).filter(q => !q.type).map(q => ({ ...q, from: c.t })) : []))).slice(0, NQ(p)));
    quiz(p, 'preizkus', 'Preizkus znanja', qs, { href: '#' + p.id, t: 'Vsa poglavja' });
  } else {
    const c = p.poglavja.find(c => c.id === cid);
    if (!c) subject(p);
    else if (extra === 'kartice') kartice(p, c);
    else if (extra === 'vaje') { const i = p.poglavja.indexOf(c), nx = p.poglavja[i + 1]; quiz(p, c.id, 'Vaje: ' + c.t, uredi(p, sestaviVaje(p, c)), { href: '#' + p.id + '/' + c.id, t: 'Nazaj na poglavje', next: nx && '#' + p.id + '/' + nx.id }); }
    else chapter(p, c);
  }
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
initPlayer();

/* ---------- naloži vse predmete, nato prikaži ---------- */
Promise.all((window.PREDMETI || []).map(m => new Promise(res => {
  const s = document.createElement('script'); s.src = 'predmeti/' + m.id + '.js' + (window.SVEZE || ''); s.onload = res; s.onerror = res; document.body.appendChild(s);
}))).then(() => (R.init ? R.init() : null)).then(route);
}
