// Učilnica – pregled napredka za starše (#starsi).
window.Starsi = async (app, P, esc) => {
  const R = window.R;
  document.title = 'Pregled napredka – Učilnica';
  let osvezeno = new Date();
  const head = () => `<div class="ubar"><a href="#zgodovina">Odpri predmete</a> · <button class="linkbtn" id="st-osvezi" type="button">Osveži</button> · <button class="linkbtn" id="odjava" type="button">Odjava</button></div>`;
  app.innerHTML = `<div class="hub"><div class="wrap wide">${head()}<h1>Pregled napredka</h1><p>Nalagam podatke …</p></div></div>`;
  let otroci, ev, izbran;
  try {
    otroci = await R.otroci();
    if (!otroci.length) { app.querySelector('p').textContent = 'Ni povezanih otrok. V Supabase zaženi datoteko supabase/uporabniki.sql.'; return; }
    izbran = otroci.find(o => o.id === window.STARSI_OTROK) || otroci[0];
    ev = await R.dogodki(izbran.id);
    render(izbran);
  } catch (e) { app.querySelector('p').textContent = 'Podatkov ni bilo mogoče naložiti: ' + (e.message || e); }

  // Osveži podatke (gumb ali poteg navzdol na vrhu strani)
  async function osvezi() {
    if (!izbran) return;
    try { ev = await R.dogodki(izbran.id); osvezeno = new Date(); const y = scrollY; render(izbran); scrollTo(0, y); }
    catch (e) { const p = app.querySelector('.osv'); if (p) p.textContent = 'Osvežitev ni uspela. Preveri povezavo.'; }
  }
  window.STARSI_OSVEZI = osvezi;
  if (!window.STARSI_POTEG) {
    window.STARSI_POTEG = true;
    const ind = document.createElement('div'); ind.className = 'osvezi'; ind.setAttribute('aria-hidden', 'true'); document.body.appendChild(ind);
    let y0 = null, dy = 0, dela = false;
    const aktiven = () => !!document.querySelector('.kpis') && window.STARSI_OSVEZI;
    const pokazi = (t, px) => { ind.textContent = t; ind.style.transform = `translate(-50%, ${px}px)`; };
    const skrij = () => { ind.style.transform = 'translate(-50%, -100%)'; };
    addEventListener('touchstart', e => { y0 = aktiven() && !dela && scrollY <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    addEventListener('touchmove', e => {
      if (y0 == null) return; dy = e.touches[0].clientY - y0;
      if (dy <= 0 || scrollY > 0) { skrij(); return; }
      pokazi(dy > 80 ? '↻ Spusti za osvežitev' : '↓ Povleci za osvežitev', Math.min(dy / 2, 50) - 10);
    }, { passive: true });
    addEventListener('touchend', async () => {
      if (y0 == null) return; y0 = null;
      if (dy > 80 && aktiven()) { dela = true; pokazi('Osvežujem …', 30); await window.STARSI_OSVEZI(); pokazi('Osveženo ✓', 30); setTimeout(skrij, 900); dela = false; }
      else skrij();
    });
  }

  function render(otrok) {
    ev = (ev || []).slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    const day = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
    const fmtD = d => new Date(d).toLocaleDateString('sl-SI', { weekday: 'short', day: 'numeric', month: 'numeric' });
    const fmtDT = d => new Date(d).toLocaleString('sl-SI', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
    const min = s => Math.round(s / 60);
    const pName = id => P[id] ? P[id].naslov : id;
    const cist = s => String(s == null ? '' : s).replace(/[⟦⟧]/g, ''); // oznake tujega jezika
    const cName = (pid, cid) => { const c = P[pid] && P[pid].poglavja.find(c => c.id === cid); return c ? c.t : (cid || ''); };
    const now = Date.now(), D7 = now - 7 * 864e5;
    const last7 = ev.filter(e => new Date(e.created_at) >= D7);
    const lis7 = last7.filter(e => e.vrsta === 'poslusanje').reduce((a, e) => a + (e.sekunde || 0), 0);
    const ex7 = last7.filter(e => e.vrsta === 'vaje' || e.vrsta === 'preizkus');
    const ok7 = ex7.reduce((a, e) => a + (e.pravilni || 0), 0), all7 = ex7.reduce((a, e) => a + (e.vseh || 0), 0);
    const days7 = new Set(last7.map(e => day(e.created_at))).size;
    const lastAct = ev[0] ? fmtDT(ev[0].created_at) : '—';

    // zadnjih 14 dni
    const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - i); return day(d); }); // danes najprej
    const perDay = Object.fromEntries(days.map(d => [d, {}]));
    ev.forEach(e => {
      const k = day(e.created_at); if (!perDay[k]) return;
      const x = perDay[k][e.predmet] || (perDay[k][e.predmet] = { s: 0, v: 0 });
      if (e.vrsta === 'poslusanje') x.s += e.sekunde || 0;
      if (e.vrsta === 'vaje' || e.vrsta === 'preizkus' || e.vrsta === 'kartice') x.v++;
    });
    // dolžina traku: poslušanje v sekundah + 2 minuti za vsake vaje, kartice ali preizkus (najmanj 30 s, če je poglavje samo odprla)
    const teza = x => (x.s + x.v * 120) || 30;
    const dayW = d => Object.values(perDay[d]).reduce((a, x) => a + teza(x), 0);
    const maxW = Math.max(600, ...days.map(dayW));
    const BARVE = ['var(--accent)', 'var(--seg2)', 'var(--seg3)'];
    const barva = pid => BARVE[Math.max(0, Object.keys(P).indexOf(pid)) % BARVE.length];
    const vaj = n => n + ' ' + (n % 100 === 1 ? 'vaja' : n % 100 === 2 ? 'vaji' : n % 100 === 3 || n % 100 === 4 ? 'vaje' : 'vaj');
    const opis = (pid, x) => `${pName(pid)}: ${[x.s >= 30 ? Math.max(1, min(x.s)) + ' min' : '', x.v ? vaj(x.v) : ''].filter(Boolean).join(' · ') || 'odprla'}`;
    const trak = d => {
      const W = dayW(d); if (!W) return '<span class="prazno">ni učenja</span>';
      const seg = Object.entries(perDay[d]).map(([pid, x]) => `<span style="flex:${teza(x)} 1 0;background:${barva(pid)}" title="${esc(opis(pid, x))}">${esc(opis(pid, x))}</span>`).join('');
      return `<div class="dt" style="width:${Math.max(50, W / maxW * 100)}%">${seg}</div>`;
    };

    // po poglavjih
    const subj = Object.keys(P).map(pid => {
      const rows = P[pid].poglavja.map(c => {
        const E = ev.filter(e => e.predmet === pid && e.poglavje === c.id);
        const vaje = E.filter(e => e.vrsta === 'vaje');
        const best = vaje.reduce((b, e) => (!b || e.pravilni / e.vseh > b.pravilni / b.vseh) ? e : b, null);
        return { t: c.t, odprto: E.filter(e => e.vrsta === 'odprto').length, s: E.filter(e => e.vrsta === 'poslusanje').reduce((a, e) => a + (e.sekunde || 0), 0), n: vaje.length, best, zadnjic: E[0] ? E[0].created_at : null };
      });
      rows.sort((a, b) => (b.zadnjic ? new Date(b.zadnjic) : 0) - (a.zadnjic ? new Date(a.zadnjic) : 0));
      const tests = ev.filter(e => e.predmet === pid && e.vrsta === 'preizkus');
      return { pid, rows, tests };
    });
    const mist = ev.filter(e => (e.vrsta === 'vaje' || e.vrsta === 'preizkus' || e.vrsta === 'glas') && Array.isArray(e.napacni) && e.napacni.length).flatMap(e => e.napacni.map(m => ({ ...m, e }))).slice(0, 20);
    const words = e => e.vrsta === 'kartice' ? `kartice: znala ${e.pravilni}/${e.vseh}` : e.vrsta === 'glas' ? `odgovor z glasom: ${e.pravilni ? 'pravilno' : 'napačno'}` : e.vrsta === 'odprto' ? 'odprla poglavje' : e.vrsta === 'poslusanje' ? `poslušala ${Math.max(1, min(e.sekunde))} min` : e.vrsta === 'vaje' ? `vaje: ${e.pravilni}/${e.vseh}` : `preizkus: ${e.pravilni}/${e.vseh}`;

    const sel = otroci.length > 1 ? `<label class="pick">Otrok <select id="st-otrok">${otroci.map(o => `<option value="${esc(o.id)}"${o.id === otrok.id ? ' selected' : ''}>${esc(o.ime)}</option>`).join('')}</select></label>` : '';
    app.innerHTML = `
    <div class="hub"><div class="wrap wide">${head()}<h1>Pregled napredka: ${esc(otrok.ime)}</h1><p class="osv">Podatki ob ${esc(osvezeno.toLocaleTimeString('sl-SI', { hour: '2-digit', minute: '2-digit' }))}<span class="pull"> · za osvežitev povleci stran navzdol</span></p>${sel}
     <div class="kpis">
      <div><b>${min(lis7)} min</b><span>poslušanja v zadnjih 7 dneh</span></div>
      <div><b>${ex7.length}</b><span>rešenih vaj in preizkusov (7 dni)</span></div>
      <div><b>${all7 ? Math.round(ok7 / all7 * 100) + ' %' : '—'}</b><span>pravilnih odgovorov (7 dni)</span></div>
      <div><b>${days7} od 7</b><span>dni z učenjem</span></div>
      <div><b>${esc(lastAct)}</b><span>zadnja dejavnost</span></div>
     </div></div></div>
    <div class="wrap wide">
     <h2>Zadnjih 14 dni</h2>
     <div class="days">${days.map(d => `<div class="day"><span class="dl">${esc(fmtD(d + 'T12:00'))}</span><div class="db">${trak(d)}</div></div>`).join('')}</div>
     ${subj.map(S => `<h2>${esc(pName(S.pid))}</h2>
      <table class="stack"><thead><tr><th>Poglavje</th><th>Odprto</th><th>Poslušano</th><th>Vaje (najboljše)</th><th>Zadnjič</th></tr></thead><tbody>
      ${S.rows.map(r => `<tr><td>${esc(r.t)}</td><td>${r.odprto}×</td><td>${min(r.s)} min</td><td>${r.best ? `${r.best.pravilni}/${r.best.vseh} (${r.n}× rešeno)` : '—'}</td><td>${r.zadnjic ? esc(fmtDT(r.zadnjic)) : '—'}</td></tr>`).join('')}
      </tbody></table>
      <p class="muted">Preizkusi: ${S.tests.length ? S.tests.slice(0, 8).map(t => `${t.pravilni}/${t.vseh} (${esc(fmtDT(t.created_at))})`).join(' · ') : 'še ni'}</p>`).join('')}
     <h2>Zadnje napake</h2>
     ${mist.length ? `<div class="mist">${mist.map(m => `<div><small>${esc(pName(m.e.predmet))}${m.e.poglavje ? ' · ' + esc(cName(m.e.predmet, m.e.poglavje)) : ' · preizkus'} · ${esc(fmtDT(m.e.created_at))}</small><b>${esc(cist(m.v))}</b><span>Izbrala: <i class="no">${esc(cist(m.izbrala))}</i> · Pravilno: <i class="ok">${esc(cist(m.pravilno))}</i></span></div>`).join('')}</div>` : '<p class="muted">Še ni napak.</p>'}
     <h2>Zadnje dejavnosti</h2>
     <ul class="act">${ev.slice(0, 25).map(e => `<li><small>${esc(fmtDT(e.created_at))}</small> ${esc(pName(e.predmet))}${e.poglavje ? ' · ' + esc(cName(e.predmet, e.poglavje)) : ''}: ${esc(words(e))}</li>`).join('') || '<li>Še ni dejavnosti.</li>'}</ul>
     <footer>Podatki se zapišejo, ko je otrok prijavljen in ima povezavo.</footer>
    </div>`;
    const s = document.getElementById('st-otrok');
    if (s) s.addEventListener('change', async () => { window.STARSI_OTROK = s.value; izbran = otroci.find(o => o.id === s.value); ev = await R.dogodki(s.value); osvezeno = new Date(); render(izbran); });
    const ob = document.getElementById('st-osvezi'); if (ob) ob.addEventListener('click', osvezi);
  }
};
