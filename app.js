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
U.pyr = (items, color = '#c8743e') => `<div class="pyr">${items.map((p, i) => `<div style="width:${Math.min(100, 30 + i * (70 / Math.max(1, items.length - 1)))}%;background:${color}">${p}</div>`).join('')}</div>`;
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
const SAY = t => `<button class="say" data-say="${esc(plain(t))}" aria-label="Preberi na glas" title="Preberi na glas">${SPK}</button>`;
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
/* Besedilo razdeli po vidnih odstavkih, da lahko označimo, kaj se trenutno bere. */
const BLOKI = 'h1,h2,h3,p,li,.tile,.bar,.steps span,.pyr div,summary,.qq,.opts button,.fb,.res h2,.res p,.now';
function toParts(root) {
  if (!root) return [];
  const all = [...root.querySelectorAll(BLOKI)].filter(e => e.offsetParent !== null || e.closest('details[open]'));
  const set = new Set(all);
  return all.filter(e => { for (let p = e.parentElement; p && p !== root; p = p.parentElement) if (set.has(p)) return false; return true; })
    .flatMap(el => split(el.innerText).map(t => ({ t, el })));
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
  if (st) { const v = curVoice(), w = !v ? 'branje ni na voljo' : /^sl/i.test(v.lang) ? '' : 'ni slovenskega glasu'; st.textContent = [PL.state === 'stop' ? '' : `Stavek ${Math.min(PL.n + 1, PL.parts.length)} od ${PL.parts.length}`, w].filter(Boolean).join(' · '); }
  document.querySelectorAll('.say.on').forEach(x => x.classList.remove('on'));
  if (PL.btn && PL.state !== 'stop') { PL.btn.classList.add('on'); if (PL.label) PL.btn.textContent = PL.state === 'play' ? 'Pavza' : 'Nadaljuj'; }
  else if (PL.btn && PL.label) PL.btn.textContent = PL.label;
}
function sayNext() {
  if (PL.state !== 'play') return;
  if (PL.n >= PL.parts.length) { stopSpeak(); return; }
  const g = PL.gen, v = curVoice(), part = PL.parts[PL.n], u = new SpeechSynthesisUtterance(part.t);
  oznaci(part.el);
  u.lang = v ? v.lang : 'sl-SI'; if (v) u.voice = v; u.rate = curRate() * (v && isNat(v) ? 1 : .9);
  u.onend = () => { if (g !== PL.gen || PL.state !== 'play') return; PL.n++; plUI(); sayNext(); };
  u.onerror = e => { if (g !== PL.gen || /interrupt|cancel/.test(e.error)) return; PL.n++; sayNext(); };
  synth.speak(u);
}
function plPlay() {
  if (!synth || typeof SpeechSynthesisUtterance === 'undefined') { const st = $('#pl-st'); if (st) st.textContent = 'Ta brskalnik ne zna brati na glas.'; return; }
  if (!PL.parts.length) { PL.parts = toParts($('#txt') || $('.qs')); if (!PL.parts.length) return; PL.n = 0; PL.btn = null; PL.label = null; }
  if (PL.n >= PL.parts.length) PL.n = 0;
  PL.state = 'play'; PL.gen++; synth.cancel(); plUI(); if (!PL.t0) PL.t0 = Date.now();
  setTimeout(sayNext, 60);
}
function plPause() { logListen(); PL.state = 'pause'; PL.gen++; if (synth) synth.cancel(); plUI(); }
function stopSpeak() { logListen(); oznaci(null); PL.state = 'stop'; PL.gen++; if (synth) synth.cancel(); PL.n = 0; plUI(); PL.parts = []; PL.btn = null; PL.label = null; }
function speak(text, btn, label) {
  if (PL.btn === btn && PL.state !== 'stop') { PL.state === 'play' ? plPause() : plPlay(); return; }
  stopSpeak();
  const box = btn && btn.closest ? btn.closest('.qc, details, .short') : null;
  PL.parts = typeof text === 'string' ? split(text).map(t => ({ t, el: box })) : toParts(text);
  PL.n = 0; PL.btn = btn; PL.label = label || null; plPlay();
}
function fillVoices() {
  const sel = $('#pl-voice'); if (!sel) return;
  const l = voiceList(), cv = curVoice();
  sel.innerHTML = l.length ? l.map(v => `<option value="${esc(v.name)}"${cv && v.name === cv.name ? ' selected' : ''}>${esc(v.name.replace(/^Microsoft\s+/, '').replace(/\s*-\s*Slovenian.*$/i, '').replace(/\s*\(Slovenia\)/i, ''))}</option>`).join('') : '<option>ni glasov</option>';
  plUI();
}
if (synth) { synth.getVoices(); synth.addEventListener ? synth.addEventListener('voiceschanged', fillVoices) : (synth.onvoiceschanged = fillVoices); }
/* Nastavitve branja: zberi in uporabi (za shranjevanje v račun). */
const NKEYS = { glas: VKEY, hitrost: RKEY, tema: 'ucilnica-tema', razmik: 'ucilnica-razmik', velikost: 'ucilnica-velikost' };
function zberiNastavitve() { const o = {}; for (const k in NKEYS) { const v = getLS(NKEYS[k]); if (v) o[k] = String(v).slice(0, 120); } return o; }
function uporabiNastavitve(n) {
  if (!n || typeof n !== 'object') return;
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
  $('#pl-stop').addEventListener('click', stopSpeak);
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

/* ---------- odgovarjanje z glasom ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>';
const STOPB = new Set('je in na v z s se so da ki ali pa ga jih po za od do iz kot tudi to ta te bi ne a o'.split(' '));
const besede = t => norm(t).replace(/[^\p{L}\d\s]/gu, ' ').split(' ').filter(w => w && !STOPB.has(w));
const koren = w => /^\d/.test(w) ? w : w.slice(0, Math.max(3, Math.min(5, w.length - 1)));
function oceni(alts, odg) { const a = [...new Set(besede(izgovor(odg)).map(koren))]; if (!a.length) return 0; return Math.max(...alts.map(r => { const s = new Set(besede(izgovor(r)).map(koren)); return a.filter(x => s.has(x)).length / a.length; })); }
function poslusajOdgovor(p, c, i, btn) {
  const out = $('#glas-' + i), [q, odg] = c.re[i];
  if (!SR) { out.textContent = 'Ta brskalnik ne zna poslušati. Uporabi Microsoft Edge ali Chrome.'; return; }
  stopSpeak();
  const rec = new SR(); rec.lang = 'sl-SI'; rec.interimResults = false; rec.maxAlternatives = 4;
  btn.classList.add('on'); out.textContent = 'Poslušam … povej odgovor.';
  rec.onresult = ev => {
    const alts = [...ev.results[0]].map(a => a.transcript), sc = oceni(alts, odg), ok = sc >= .5;
    const msg = ok ? 'Pravilno!' : sc >= .25 ? 'Skoraj. Poglej pravilni odgovor.' : 'Ni čisto prav. Poglej pravilni odgovor.';
    out.innerHTML = `Rekla si: »${esc(alts[0])}«. <b>${msg}</b>`;
    out.previousElementSibling.open = true;
    speak(msg + (ok ? '' : ' Pravilno je: ' + odg), btn);
    R.log({ vrsta: 'glas', predmet: p.id, poglavje: c.id, pravilni: ok ? 1 : 0, vseh: 1, napacni: ok ? null : [{ v: q, izbrala: '(odgovor z glasom)', pravilno: odg }] });
  };
  rec.onerror = ev => { out.textContent = ev.error === 'not-allowed' ? 'Dovoli uporabo mikrofona v brskalniku in poskusi znova.' : ev.error === 'no-speech' ? 'Nič nisem slišal. Poskusi znova.' : 'Poslušanje ni uspelo. Poskusi znova.'; };
  rec.onend = () => btn.classList.remove('on');
  try { rec.start(); } catch (e) { btn.classList.remove('on'); }
}

/* ---------- kartice ---------- */
function kartice(p, c) {
  document.title = 'Kartice: ' + c.t + ' – ' + p.naslov;
  const cards = pojmiIz(p, c.body).map(e => ({ f: e[1], b: e[2] })).concat(c.re.map(r => ({ f: r[0], b: r[1] })));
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
    <div class="wrap"><div class="kart ${flip ? 'zadaj' : ''}" id="kart" tabindex="0"><small>${flip ? 'Odgovor' : 'Vprašanje ali pojem'}</small><div class="kt">${esc(txt)}</div><div class="qtop" style="justify-content:flex-end">${SAY(txt)}</div></div>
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
document.addEventListener('click', async e => { if (e.target.id === 'odjava') { await R.logout(); location.hash = ''; route(); } });
function prijava(napaka) {
  document.title = 'Prijava – Učilnica';
  app.innerHTML = `<div class="hub" style="min-height:100vh"><div class="wrap">
   <h1>Učilnica</h1><p>Prijavi se s svojim e-naslovom in geslom.</p>
   <form id="login" class="login" autocomplete="on">
    <label for="lg-ime">E-pošta ali uporabniško ime</label><input id="lg-ime" name="username" autocomplete="username" autocapitalize="none" required>
    <label for="lg-geslo">Geslo</label><input id="lg-geslo" name="password" type="password" autocomplete="current-password" required>
    <div class="err" id="lg-err" role="alert">${napaka || ''}</div>
    <button type="submit" id="lg-btn">Prijava</button>
   </form></div></div>`;
  $('#login').addEventListener('submit', async e => {
    e.preventDefault(); const b = $('#lg-btn'); b.disabled = true; b.textContent = 'Prijavljam …';
    try { await R.login($('#lg-ime').value, $('#lg-geslo').value); location.hash = ''; route(); }
    catch (er) { prijava(/invalid|credentials/i.test(er.message || '') ? 'Napačno uporabniško ime ali geslo.' : 'Prijava ni uspela. Preveri povezavo in poskusi znova.'); }
  });
  setTimeout(() => { const i = $('#lg-ime'); if (i) i.focus(); }, 50);
}
function hub() {
  document.title = 'Učilnica';
  app.innerHTML = `
  <div class="hub"><div class="wrap wide">${userBar()}<h1>Učilnica</h1>
   <p>Izberi predmet. Preberi ali poslušaj poglavje, reši vaje in zbiraj zvezdice.</p>
   ${(() => { const d = zaPonoviti().slice(0, 6); return d.length ? `<div class="pon"><h2>Ponovi danes</h2><p>Ta poglavja je čas ponoviti, da si jih bolje zapomniš.</p><div class="pon-l">${d.map(x => `<div><b>${esc(x.c.t)}</b><small>${esc(x.p.naslov)} · nazadnje pred ${x.dni} ${x.dni === 1 ? 'dnem' : 'dnevi'}</small><span><a class="btn" href="#${x.p.id}/${x.c.id}/kartice">Kartice</a> <a class="btn btn2" href="#${x.p.id}/${x.c.id}/vaje">Vaje</a></span></div>`).join('')}</div></div>` : ''; })()}
   <div class="subs">${window.PREDMETI.filter(m => P[m.id]).map(m => {
     const p = P[m.id], s = load(p.id), max = p.poglavja.length * 3, got = p.poglavja.reduce((a, c) => a + (s[c.id] || 0), 0);
     return `<a class="sub" href="#${p.id}"><div class="pic" style="--c:${m.barva || '#dfeefa'}">${p.ikona || DEF_ICON}</div>
      <div class="txt"><h2>${p.naslov}</h2><small>${m.opis || p.opis || ''}</small><small>${p.poglavja.length} poglavij · ${got} od ${max} zvezdic</small>
      <div class="meter"><span style="width:${max ? got / max * 100 : 0}%"></span></div></div></a>`;
   }).join('')}</div></div></div>
  <div class="wrap wide"><footer>Napredek se shrani samo v tem brskalniku.</footer></div>`;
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
  <footer>Napredek se shrani samo v tem brskalniku.</footer></div>`;
  if (p.init) try { p.init(app.querySelector('.hero')); } catch (e) { console.error(e); }
  const r = $('#tlr');
  if (r) r.addEventListener('input', () => { const i = +r.value; $('#tls').innerHTML = tlSvg(p, i); $('#tln').textContent = E[i][0]; $('#tlf').textContent = E[i][1] + ' · ' + E[i][2]; });
}

function chapter(p, c) {
  document.title = c.t + ' – ' + p.naslov;
  R.log({ vrsta: 'odprto', predmet: p.id, poglavje: c.id });
  const i = p.poglavja.indexOf(c), nx = p.poglavja[i + 1];
  app.innerHTML = `
  <div class="chead"><div class="wrap"><a class="back" href="#${p.id}">← ${p.naslov}: vsa poglavja</a><h1>${c.t}</h1>
  <div class="row"><a class="btn" href="#${p.id}/${c.id}/vaje">Reši vaje</a><button class="btn2" id="say">Preberi na glas</button><a class="btn btn2" href="#${p.id}/${c.id}/kartice">Kartice</a></div></div></div>
  <div class="wrap"><article id="txt">${c.body}
  <div class="short"><div class="qtop"><h3>Na kratko</h3>${SAY('Na kratko. ' + c.sh.join(' '))}</div><ul>${c.sh.map(x => `<li>${x}</li>`).join('')}</ul></div></article>
  ${miselniVzorec(c)}
  ${(() => { const pj = pojmiIz(p, c.body); return pj.length ? `<details class="slov"><summary><span>Slovarček poglavja (${pj.length} pojmov)</span></summary><dl>${pj.map(e => `<div><dt>${esc(e[1])}</dt><dd>${esc(e[2])}</dd>${SAY(e[1] + '. ' + e[2])}</div>`).join('')}</dl></details>` : ''; })()}
  <h2>Se spomniš?</h2><p>${SR ? 'Klikni mikrofon in povej odgovor. Ali pa odgovori na glas in klikni, da preveriš.' : 'Najprej odgovori na glas. Potem klikni in preveri.'}</p>
  ${c.re.map((r, i) => `<details><summary><span>${r[0]}</span>${SAY(r[0])}${SR ? `<button class="say mic" type="button" data-mic="${i}" aria-label="Povej odgovor" title="Povej odgovor">${MIC}</button>` : ''}</summary><p><span>${r[1]}</span>${SAY(r[1])}</p></details><div class="glas" id="glas-${i}" aria-live="polite"></div>`).join('')}
  <div class="row"><a class="btn" href="#${p.id}/${c.id}/vaje">Reši vaje</a>${nx ? `<a class="btn btn2" href="#${p.id}/${nx.id}">Naslednje poglavje</a>` : `<a class="btn btn2" href="#${p.id}/preizkus">Preizkus znanja</a>`}</div>
  <footer>Napredek se shrani samo v tem brskalniku.</footer></div>`;
  const sb = $('#say'); sb.addEventListener('click', () => speak($('#txt'), sb, 'Preberi na glas'));
  oznaciPojme(p, app);
  app.querySelectorAll('.mic').forEach(b => b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); poslusajOdgovor(p, c, +b.dataset.mic, b); }, true));
  if (c.init) try { c.init($('#txt')); } catch (e) { console.error(e); }
}

function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// Vrstni red: najprej vprašanja, pri katerih se je zmotila (premešana), nato ostala (premešana).
const uredi = (p, qs) => { const N = new Set(load(p.id)._napake || []); return [...shuffle(qs.filter(q => N.has(q.q))), ...shuffle(qs.filter(q => !N.has(q.q)))]; };
const prep = (arr, from) => arr.map(x => { const o = shuffle(x.slice(1)); return { q: x[0], o, a: o.indexOf(x[1]), from }; });

function quiz(p, key, title, qs, back) {
  document.title = title + ' – ' + p.naslov;
  const ans = {};
  const draw = () => {
    const n = Object.keys(ans).length, good = qs.filter((q, i) => ans[i] === q.a).length, end = n === qs.length, st = starsOf(good / qs.length);
    app.innerHTML = `
    <div class="chead"><div class="wrap"><a class="back" href="${back.href}">← ${back.t}</a><h1>${title}</h1><p>Izberi pravilen odgovor. Odgovorjenih: ${n} od ${qs.length}.</p></div></div>
    <div class="wrap"><div class="qs">${qs.map((q, i) => {
      const a = ans[i], done = a !== undefined;
      const sayTxt = `Vprašanje ${i + 1}. ${q.q} ` + (done ? (a === q.a ? 'Pravilno! Odgovor je: ' + q.o[q.a] + '.' : 'Ni pravilno. Pravilno je: ' + q.o[q.a] + '.') : 'Možni odgovori: ' + q.o.map((o, k) => 'ABCD'[k] + ': ' + o + '.').join(' '));
      return `<div class="qc ${done ? (a === q.a ? 'good' : 'bad') : ''}"><div class="qtop"><div class="qq">${i + 1}. ${q.q}${q.from ? `<small>${q.from}</small>` : ''}</div>${SAY(sayTxt)}</div>
      <div class="opts">${q.o.map((o, j) => `<button data-q="${i}" data-o="${j}" ${done ? 'disabled' : ''} class="${done && j === q.a ? 'ok' : done && j === a ? 'no' : ''}">${'ABCD'[j]}: ${o}</button>`).join('')}</div>
      <div class="fb">${done ? (a === q.a ? 'Pravilno!' : 'Ni pravilno. Pravilno je: ' + q.o[q.a]) : ''}</div></div>`;
    }).join('')}</div>
    ${end ? `<div class="res"><div class="big">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div><h2 style="margin:8px 0">${good} od ${qs.length} pravilnih</h2><p>${good === qs.length ? 'Odlično, vse pravilno!' : good / qs.length >= .7 ? 'Zelo dobro!' : 'Še enkrat preberi poglavje in poskusi znova.'}</p></div>` : ''}
    <div class="row"><button class="btn2" id="again">Reši znova</button><a class="btn" href="${back.href}">${back.t}</a>${back.next ? `<a class="btn btn2" href="${back.next}">Naslednje poglavje</a>` : ''}</div>
    <footer>Napredek se shrani samo v tem brskalniku.</footer></div>`;
    app.querySelectorAll('.opts button').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q; if (ans[i] !== undefined) return; ans[i] = +b.dataset.o;
      if (Object.keys(ans).length === qs.length) {
        const g = qs.filter((q, k) => ans[k] === q.a).length, S = load(p.id);
        const nap = new Set(S._napake || []); qs.forEach((q, k) => ans[k] === q.a ? nap.delete(q.q) : nap.add(q.q)); S._napake = [...nap].slice(-200);
        if (key === 'preizkus') S.preizkus = Math.max(S.preizkus || 0, g); else { S[key] = Math.max(S[key] || 0, starsOf(g / qs.length)); zapisiPonovitev(S, key, g / qs.length >= .7); }
        save(p.id, S);
        R.log({ vrsta: key === 'preizkus' ? 'preizkus' : 'vaje', predmet: p.id, poglavje: key === 'preizkus' ? null : key, pravilni: g, vseh: qs.length,
          napacni: qs.map((q, k) => ans[k] === q.a ? null : { v: q.q, izbrala: q.o[ans[k]], pravilno: q.o[q.a] }).filter(Boolean) });
      }
      stopSpeak(); const y = window.scrollY; draw(); window.scrollTo(0, y);
    }));
    $('#again').addEventListener('click', () => { stopSpeak(); route(); });
  };
  draw();
}

function route() {
  stopSpeak(); zapriPojem();
  if (R.on && !R.user) { $('#player').hidden = true; return prijava(); }
  const h0 = decodeURIComponent(location.hash.slice(1));
  if (R.on && R.profil && R.profil.vloga === 'stars' && (h0 === '' || h0 === 'starsi')) { $('#player').hidden = true; return window.Starsi ? window.Starsi(app, P, esc) : hub(); }
  const pl = $('#player'); if (pl) pl.hidden = !P[decodeURIComponent(location.hash.slice(1)).split('/')[0]];
  const [pid, cid, extra] = h0.split('/');
  KJE = { predmet: P[pid] ? pid : null, poglavje: P[pid] && cid !== 'preizkus' ? cid || null : null };
  const p = P[pid];
  if (!p) hub();
  else if (cid === 'preizkus') {
    const qs = shuffle(uredi(p, p.poglavja.flatMap(c => prep(p.vprasanja[c.id] || [], c.t))).slice(0, NQ(p)));
    quiz(p, 'preizkus', 'Preizkus znanja', qs, { href: '#' + p.id, t: 'Vsa poglavja' });
  } else {
    const c = p.poglavja.find(c => c.id === cid);
    if (!c) subject(p);
    else if (extra === 'kartice') kartice(p, c);
    else if (extra === 'vaje') { const i = p.poglavja.indexOf(c), nx = p.poglavja[i + 1]; quiz(p, c.id, 'Vaje: ' + c.t, uredi(p, prep(p.vprasanja[c.id] || [])), { href: '#' + p.id + '/' + c.id, t: 'Nazaj na poglavje', next: nx && '#' + p.id + '/' + nx.id }); }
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
