// Učilnica – prijava (Supabase) in beleženje napredka.
// Če v nastavitve.js ni Supabase podatkov, stran deluje brez prijave.
{
const N = window.NASTAVITVE || {};
// Lokalni predogled brez prijave: http://127.0.0.1:8765/?brezprijave (deluje samo na tem računalniku).
const LOKALNO = location.hostname === '127.0.0.1' && /brezprijave/.test(location.search);
const ON = !!(N.supabaseUrl && N.supabaseKljuc && window.supabase) && !LOKALNO;
const R = window.R = { on: ON, user: null, profil: null };
const sb = ON ? window.supabase.createClient(N.supabaseUrl, N.supabaseKljuc, { auth: { persistSession: true, autoRefreshToken: true } }) : null;
const QK = 'ucilnica-vrsta';
const getQ = () => { try { return JSON.parse(localStorage.getItem(QK)) || []; } catch (e) { return []; } };
const setQ = q => { try { localStorage.setItem(QK, JSON.stringify(q.slice(-500))); } catch (e) {} };

async function loadProfil() {
  const { data, error } = await sb.from('profili').select('id, ime, vloga, stars_id, nastavitve').eq('id', R.user.id).maybeSingle();
  R.profil = data || null; R.brezProfila = !error && !data;
  if (R.profil && R.profil.nastavitve && R.uporabi) try { R.uporabi(R.profil.nastavitve); } catch (e) { console.error(e); }
}

R.init = async () => {
  if (!ON) return;
  try {
    const { data } = await sb.auth.getSession();
    R.user = data.session ? data.session.user : null;
    if (R.user) { await loadProfil(); R.flush(); R.sync(); }
  } catch (e) { console.error(e); }
};

R.login = async (ime, geslo) => {
  const v = String(ime).trim().toLowerCase(), email = v.includes('@') ? v : v + '@' + (N.domena || 'example.com');
  const { data, error } = await sb.auth.signInWithPassword({ email, password: geslo });
  if (error) throw error;
  R.user = data.user; await loadProfil(); await R.sync(); R.flush();
};

// Nastavitve branja shrani v račun (z zamikom, da ni preveč zapisov).
let nT = null;
// takoj = true: shrani zdaj (ob odjavi ali zaprtju strani) in vrni obljubo.
R.shrani = (obj, takoj) => {
  if (!ON || !R.user) return Promise.resolve();
  clearTimeout(nT);
  const zapisi = async () => { try { const { error } = await sb.from('profili').update({ nastavitve: obj }).eq('id', R.user.id); if (error) console.warn(error.message); else if (R.profil) R.profil.nastavitve = obj; } catch (e) {} };
  if (takoj) return zapisi();
  nT = setTimeout(zapisi, 800); return Promise.resolve();
};

R.logout = async () => { await R.flush(); if (sb) await sb.auth.signOut(); R.user = null; R.profil = null; };

// Dogodek: {vrsta, predmet, poglavje?, sekunde?, pravilni?, vseh?, napacni?}
R.log = ev => {
  if (!ON || !R.user || (R.profil && R.profil.vloga === 'stars')) return;
  const q = getQ(); q.push({ ...ev, created_at: new Date().toISOString() }); setQ(q); R.flush();
};

let flushing = false;
R.flush = async () => {
  if (!ON || !R.user || flushing) return;
  const q = getQ(); if (!q.length) return;
  flushing = true;
  try {
    const { error } = await sb.from('dogodki').insert(q.map(e => ({ ...e, user_id: R.user.id })));
    if (!error) setQ(getQ().slice(q.length)); else console.warn(error.message);
  } catch (e) { /* brez povezave: poskusi znova kasneje */ }
  flushing = false;
};
addEventListener('online', () => R.flush());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') R.flush(); });

// Zvezdice iz baze prenesi v brskalnik (da so enake na vseh napravah).
const starsOf = r => r >= .9 ? 3 : r >= .7 ? 2 : r > 0 ? 1 : 0;
R.sync = async () => {
  if (!ON || !R.user) return;
  try {
    const { data } = await sb.from('dogodki').select('vrsta, predmet, poglavje, pravilni, vseh, created_at').eq('user_id', R.user.id).in('vrsta', ['vaje', 'preizkus', 'kartice']).order('created_at', { ascending: true }).limit(5000);
    const by = {};
    (data || []).forEach(e => {
      const S = by[e.predmet] || (by[e.predmet] = (() => { try { return JSON.parse(localStorage.getItem('ucilnica-' + e.predmet)) || {}; } catch (x) { return {}; } })());
      if (e.vrsta === 'preizkus') S.preizkus = Math.max(S.preizkus || 0, e.pravilni || 0);
      else if (e.poglavje && e.vseh) {
        if (e.vrsta === 'vaje') S[e.poglavje] = Math.max(S[e.poglavje] || 0, starsOf(e.pravilni / e.vseh));
        // ponavljanje v presledkih: vzemi novejši zapis (baza ali ta naprava)
        const rp = S._rep || (S._rep = {}), x = rp[e.poglavje] || { n: 0, t: 0 }, t = new Date(e.created_at).getTime();
        if (t > x.t) rp[e.poglavje] = { n: e.pravilni / e.vseh >= .7 ? Math.min(x.n + 1, 4) : 0, t };
      }
    });
    Object.keys(by).forEach(k => { try { localStorage.setItem('ucilnica-' + k, JSON.stringify(by[k])); } catch (x) {} });
  } catch (e) { console.error(e); }
};

R.otroci = async () => {
  // RLS pokaže samo otroke, s katerimi je starš povezan (stars_id ali tabela starsi_otroci)
  const { data, error } = await sb.from('profili').select('id, ime').eq('vloga', 'ucenec').neq('id', R.user.id);
  if (error) throw error; return data || [];
};
R.dogodki = async uid => {
  const { data, error } = await sb.from('dogodki').select('vrsta, predmet, poglavje, sekunde, pravilni, vseh, napacni, created_at').eq('user_id', uid).order('created_at', { ascending: false }).limit(5000);
  if (error) throw error; return data || [];
};
}
