// Predmet: Geografija (prenešeno iz artifacta »Geografija – vaje«).
{
/* ---------- ikone poglavij (64×44) ---------- */
const IK = {
pokrajine:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#cfe6f5"/><path d="M0 30L14 14L26 26L38 10L64 34V44H0z" fill="#8fa2b8"/><path d="M0 34Q20 28 40 34T64 32V44H0z" fill="#7fb24a"/><path d="M28 44Q34 36 30 30" stroke="#3f86c6" stroke-width="4" fill="none"/></svg>`,
razgledanost:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><circle cx="32" cy="22" r="16" fill="#4a90c8"/><path d="M24 12q6 2 4 8t4 6q-6 4-10-2t2-12zM38 24q4-2 6 2t-2 8q-6-2-4-10z" fill="#fff"/></svg>`,
clovek:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#cfe6f5"/><path d="M0 32L12 18L24 30V44H0z" fill="#8fa2b8"/><rect y="32" width="64" height="12" fill="#8fbf6a"/><g fill="#c78a4a"><rect x="34" y="24" width="10" height="9"/><rect x="48" y="26" width="9" height="7"/></g><g fill="#8a3a2a"><path d="M33 25l6-6 6 6z"/><path d="M47 27l5-5 5 5z"/></g></svg>`,
orientacija:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><circle cx="32" cy="22" r="17" fill="#fff" stroke="#2f5a8a" stroke-width="3"/><path d="M32 8L36 22H28z" fill="#c8462e"/><path d="M32 36L36 22H28z" fill="#9aa8b8"/></svg>`,
koordinate:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><circle cx="32" cy="22" r="17" fill="#7fb0e0" stroke="#2f5a8a" stroke-width="2"/><ellipse cx="32" cy="22" rx="17" ry="4" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M32 5v34" stroke="#c8462e" stroke-width="2"/><path d="M17 14h30" stroke="#2440a0" stroke-width="2"/></svg>`,
zemljevid:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f6efc8"/><path d="M8 8l16 4 16-4 16 4v26l-16-4-16 4-16-4z" fill="#d9e8b8" stroke="#8aa070"/><path d="M12 30q10-10 20-4t20-10" stroke="#3f86c6" stroke-width="2.5" fill="none"/><path d="M14 16l20 10" stroke="#c0392b" stroke-width="2" stroke-dasharray="3 2"/><circle cx="14" cy="16" r="2.5" fill="#222"/><path d="M44 12l5 8h-10z" fill="#7a5a3a"/></svg>`};

/* ---------- slike ---------- */
const s = (vb, body, bg = '#dfeefa') => `<svg viewBox="${vb}"><rect width="100%" height="100%" fill="${bg}"/>${body}</svg>`;
const GLOBUS = s('0 0 120 90', '<circle cx="60" cy="44" r="26" fill="#4a90c8"/><path d="M48 30q8 2 6 10t6 8q-8 6-14-2t2-16zM66 44q6-2 8 4t-2 10q-8-2-6-14z" fill="#7fb24a"/><path d="M60 72v10M44 84h32" stroke="#a87a3a" stroke-width="4"/>', '#fbf0c2');
const PISATI = s('0 0 120 90', '<rect x="34" y="14" width="44" height="58" rx="3" fill="#fff" stroke="#4a6a8a" stroke-width="2"/><path d="M42 30h28M42 40h28M42 50h18" stroke="#4a6a8a" stroke-width="3"/><path d="M78 62l14-28 6 3-14 28-7 3z" fill="#f2b632"/>');
const KARTA = s('0 0 120 90', '<path d="M16 16l28 6 28-6 28 6v52l-28-6-28 6-28-6z" fill="#d9e8b8" stroke="#8aa070" stroke-width="2"/><path d="M22 56q18-18 36-8t36-16" stroke="#3f86c6" stroke-width="4" fill="none"/><path d="M26 28l40 22" stroke="#c0392b" stroke-width="3" stroke-dasharray="5 4"/><circle cx="26" cy="28" r="4" fill="#222"/><path d="M82 22l8 13H74z" fill="#7a5a3a"/>', '#fbf0c2');
const POKRAJINA = `<svg viewBox="0 0 400 210"><rect width="400" height="210" fill="#cfe6f5"/><circle cx="345" cy="38" r="18" fill="#f5d547"/><path d="M0 120L70 30L120 90L160 50L240 130H0z" fill="#8fa2b8"/><path d="M60 43l10-13 10 13-10 4zM152 58l8-8 8 9-8 3z" fill="#fff"/><path d="M0 125Q120 105 230 125T400 118V210H0z" fill="#8fbf6a"/><path d="M150 210Q190 160 150 130" stroke="#3f86c6" stroke-width="16" fill="none"/><path d="M230 210Q300 170 400 160V182Q320 190 270 210z" fill="#555"/><g fill="#c78a4a"><rect x="250" y="112" width="18" height="14"/><rect x="290" y="114" width="16" height="12"/></g><path d="M248 113l11-10 11 10zM288 115l10-9 10 9z" fill="#8a3a2a"/><rect x="340" y="100" width="34" height="24" fill="#a07050"/><rect x="364" y="80" width="6" height="22" fill="#555"/><g fill="#3e7a3a"><circle cx="30" cy="150" r="11"/><circle cx="52" cy="160" r="11"/><circle cx="38" cy="172" r="11"/></g>
<g font-family="Lexend" font-size="14" font-weight="700" text-anchor="middle"><rect x="50" y="62" width="50" height="22" rx="11" fill="#2f6a2f"/><text x="75" y="78" fill="#fff">gora</text><rect x="112" y="150" width="50" height="22" rx="11" fill="#2f6a2f"/><text x="137" y="166" fill="#fff">reka</text><rect x="14" y="184" width="50" height="22" rx="11" fill="#2f6a2f"/><text x="39" y="200" fill="#fff">gozd</text><rect x="240" y="82" width="66" height="22" rx="11" fill="#a0522d"/><text x="273" y="98" fill="#fff">naselje</text><rect x="320" y="62" width="70" height="22" rx="11" fill="#a0522d"/><text x="355" y="78" fill="#fff">tovarna</text><rect x="300" y="184" width="56" height="22" rx="11" fill="#a0522d"/><text x="328" y="200" fill="#fff">cesta</text></g></svg>`;
const POLJE = s('0 0 160 100', '<rect y="50" width="160" height="50" fill="#d9c65a"/><path d="M0 100L60 50H80L40 100zM80 100L95 50h14L120 100z" fill="#a9b84a"/><circle cx="24" cy="44" r="8" fill="#3e7a3a"/><circle cx="136" cy="44" r="8" fill="#3e7a3a"/>', '#cfe6f5');
const NASELJE = s('0 0 160 100', '<rect y="60" width="160" height="40" fill="#8fbf6a"/><g fill="#c78a4a"><rect x="20" y="48" width="24" height="18"/><rect x="70" y="40" width="22" height="26"/><rect x="110" y="50" width="22" height="16"/></g><path d="M18 50l14-12 14 12zM108 52l13-11 13 11z" fill="#8a3a2a"/><path d="M76 40V22l5-8 5 8v18z" fill="#8a3a2a"/>', '#cfe6f5');
const GORE = s('0 0 160 100', '<path d="M0 80L50 20L90 70L115 40L160 80V100H0z" fill="#8fa2b8"/><path d="M42 30l8-10 8 10-8 3z" fill="#fff"/><rect y="80" width="160" height="20" fill="#8fbf6a"/>', '#cfe6f5');
const RAVNINA = s('0 0 160 100', '<rect y="50" width="160" height="50" fill="#d9c65a"/><path d="M0 100L60 50H80L40 100zM80 100L95 50h14L120 100z" fill="#a9b84a"/>', '#cfe6f5');

const OVOJI = [
['litosfera','Zemljina skorja',s('0 0 120 70','<path d="M0 30q30-14 60 0t60 0V70H0z" fill="#8a8a8a"/><path d="M0 46q30-10 60 0t60 0" stroke="#666" stroke-width="3" fill="none"/>','#b8c0c8')],
['hidrosfera','vodovje',s('0 0 120 70','<path d="M0 20q15-8 30 0t30 0 30 0 30 0M0 40q15-8 30 0t30 0 30 0 30 0" stroke="#fff" stroke-width="3" fill="none"/><path d="M80 54l10-5v10z" fill="#f2b632"/>','#4a90c8')],
['atmosfera','ozračje',s('0 0 120 70','<path d="M20 40h50M20 50h40" stroke="#fff" stroke-width="3"/><circle cx="84" cy="32" r="10" fill="#fff"/><circle cx="96" cy="34" r="8" fill="#fff"/>','#9cc8ee')],
['pedosfera','plast prsti',s('0 0 120 70','<rect y="26" width="120" height="44" fill="#7a5638"/><path d="M60 26V10M60 16q-10-6-14 0M60 14q10-6 14 0" stroke="#4a9a3a" stroke-width="3" fill="none"/><path d="M20 44q6-4 12 0t12 0" stroke="#d87aa0" stroke-width="4" fill="none"/>','#cfe6f5')],
['biosfera','živa bitja',s('0 0 120 70','<rect y="50" width="120" height="20" fill="#8fbf6a"/><circle cx="30" cy="30" r="12" fill="#3e7a3a"/><rect x="28" y="38" width="4" height="14" fill="#6a4a2a"/><rect x="66" y="36" width="30" height="10" rx="4" fill="#b06a3a"/><path d="M92 36l4-8 4 6z" fill="#b06a3a"/><path d="M70 46v8M90 46v8" stroke="#b06a3a" stroke-width="3"/>','#cfe6f5')],
['antroposfera','človek in njegovo delo',s('0 0 120 70','<rect y="52" width="120" height="18" fill="#8fbf6a"/><circle cx="30" cy="28" r="6" fill="#e0b08a"/><rect x="24" y="34" width="12" height="18" fill="#c0392b"/><circle cx="48" cy="28" r="6" fill="#e0b08a"/><rect x="42" y="34" width="12" height="18" fill="#2f5a8a"/><rect x="72" y="34" width="30" height="18" fill="#c78a4a"/><path d="M70 36l17-12 17 12z" fill="#8a3a2a"/>','#cfe6f5')]];

const SFERE = `<svg viewBox="0 0 360 300"><rect width="360" height="300" rx="14" fill="#1f3550"/>
<g stroke="#7fb8ff" stroke-width="2" fill="none"><path d="M180 60L90 130M180 60L270 130M90 130L130 230M270 130L230 230M130 230H230M180 60L130 230M180 60L230 230M90 130H270M90 130L230 230M270 130L130 230"/></g>
<g stroke="#e8705f" stroke-width="2.5"><path d="M180 150L180 88M180 150L118 134M180 150L242 134M180 150L148 206M180 150L212 206"/></g>
<g font-family="Lexend" font-size="9.5" font-weight="700" text-anchor="middle" fill="#fff">
<circle cx="180" cy="60" r="31" fill="#1f3550" stroke="#c0c8d0" stroke-width="3"/><text x="180" y="64">litosfera</text>
<circle cx="90" cy="130" r="31" fill="#1f3550" stroke="#7fb24a" stroke-width="3"/><text x="90" y="134">biosfera</text>
<circle cx="270" cy="130" r="31" fill="#1f3550" stroke="#a07a4a" stroke-width="3"/><text x="270" y="134">pedosfera</text>
<circle cx="130" cy="230" r="31" fill="#1f3550" stroke="#f5d547" stroke-width="3"/><text x="130" y="234">atmosfera</text>
<circle cx="230" cy="230" r="31" fill="#1f3550" stroke="#4a5ad0" stroke-width="3"/><text x="230" y="234">hidrosfera</text>
<circle cx="180" cy="150" r="36" fill="#1f3550" stroke="#e8955f" stroke-width="3"/><text x="180" y="154" font-size="9">antroposfera</text></g></svg>`;

const OBCNA = s('0 0 160 100', '<circle cx="80" cy="50" r="38" fill="#4a90c8"/><path d="M62 30q10 2 8 12t6 10q-10 6-16-2t2-20zM88 48q8-2 10 6t-4 12q-10-2-6-18z" fill="#fff"/>');
const REGIONALNA = s('0 0 160 100', '<path d="M30 40q10-26 50-24t50 20q8 30-30 44T30 70q-14-14 0-30z" fill="#c8d0d8" stroke="#5a6a7a" stroke-width="3"/><path d="M84 34l26 6-6 26-24-6z" fill="#f5d547" stroke="#222" stroke-width="3"/>', '#fff');

/* kompas za azimut */
const KOMPAS = `<div class="tl"><svg id="az-svg" viewBox="0 0 220 220"></svg>
<div class="now" id="az-txt"></div><label for="az">Premakni drsnik in poglej puščico na kompasu</label><input type="range" id="az" min="0" max="359" step="1" value="60"></div>`;
function drawAz(a) {
  const r = 90, c = 110, rad = (a - 90) * Math.PI / 180, x = c + 70 * Math.cos(rad), y = c + 70 * Math.sin(rad);
  const ticks = Array.from({ length: 36 }, (_, i) => { const t = (i * 10 - 90) * Math.PI / 180; return `<line x1="${c + (r - 12) * Math.cos(t)}" y1="${c + (r - 12) * Math.sin(t)}" x2="${c + (r - 4) * Math.cos(t)}" y2="${c + (r - 4) * Math.sin(t)}" stroke="#cfd8e6" stroke-width="2"/>`; }).join('');
  const large = a > 180 ? 1 : 0, ax = c + 40 * Math.cos(rad), ay = c + 40 * Math.sin(rad);
  const arc = a === 0 ? '' : `<path d="M${c} ${c}L${c} ${c - 40}A40 40 0 ${large} 1 ${ax} ${ay}z" fill="#f5d547" opacity=".5"/>`;
  return `<circle cx="${c}" cy="${c}" r="${r}" fill="#152536" stroke="#4a6a8a" stroke-width="4"/>${ticks}${arc}
  <g font-family="Lexend" font-weight="700" font-size="16" text-anchor="middle"><text x="${c}" y="${c - r + 30}" fill="#e8705f">S</text><text x="${c}" y="${c + r - 18}" fill="#fff">J</text><text x="${c + r - 22}" y="${c + 6}" fill="#fff">V</text><text x="${c - r + 22}" y="${c + 6}" fill="#fff">Z</text></g>
  <line x1="${c}" y1="${c}" x2="${c}" y2="${c - 60}" stroke="#e8705f" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="#f08a6a" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="7" fill="#4a9a3a"/><circle cx="${c}" cy="${c}" r="5" fill="#fff"/>`;
}
const smer = a => a === 0 ? 'sever' : a < 90 ? 'med severom in vzhodom' : a === 90 ? 'vzhod' : a < 180 ? 'med vzhodom in jugom' : a === 180 ? 'jug' : a < 270 ? 'med jugom in zahodom' : a === 270 ? 'zahod' : 'med zahodom in severom';

/* globus s koordinatami */
const GLOBUS_W = `<div class="tl"><svg id="gl-svg" viewBox="0 0 240 220"></svg><div class="now" id="gl-txt"></div>
<label for="gl-lat">Širina: jug – sever</label><input type="range" id="gl-lat" min="-90" max="90" step="5" value="45">
<label for="gl-lon">Dolžina: zahod – vzhod</label><input type="range" id="gl-lon" min="-90" max="90" step="5" value="15"></div>`;
function drawGlobe(lat, lon) {
  const c = 120, cy = 105, r = 88, R = Math.PI / 180;
  const par = [-60, -30, 30, 60].map(p => `<ellipse cx="${c}" cy="${cy - r * Math.sin(p * R)}" rx="${r * Math.cos(p * R)}" ry="${8 * Math.cos(p * R)}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`).join('');
  const mer = [-60, -30, 30, 60].map(m => `<ellipse cx="${c}" cy="${cy}" rx="${Math.abs(r * Math.sin(m * R))}" ry="${r}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8"/>`).join('');
  const py = cy - r * Math.sin(lat * R), prx = r * Math.cos(lat * R);
  const mx = Math.abs(r * Math.sin(lon * R));
  const x = c + r * Math.cos(lat * R) * Math.sin(lon * R), y = py;
  return `<circle cx="${c}" cy="${cy}" r="${r}" fill="#7fb0e0" stroke="#fff" stroke-width="3"/>${par}${mer}
  <ellipse cx="${c}" cy="${cy}" rx="${r}" ry="8" fill="none" stroke="#fff" stroke-width="3"/>
  <line x1="${c}" y1="${cy - r}" x2="${c}" y2="${cy + r}" stroke="#c0392b" stroke-width="2" opacity=".6"/>
  <path d="M${c} ${cy - r}A${mx} ${r} 0 0 ${lon >= 0 ? 1 : 0} ${c} ${cy + r}" fill="none" stroke="#c0392b" stroke-width="4"/>
  <ellipse cx="${c}" cy="${py}" rx="${prx}" ry="${8 * Math.cos(lat * R)}" fill="none" stroke="#2440a0" stroke-width="4"/>
  <circle cx="${x}" cy="${y}" r="8" fill="#f5d547" stroke="#1f2a3a" stroke-width="3"/>
  <g font-family="Lexend" font-size="11" font-weight="700" fill="#1f2a3a"><text x="${c + r - 50}" y="${cy + 22}">ekvator</text><text x="${c + 6}" y="${cy + r - 18}" font-size="10">začetni poldnevnik</text></g>`;
}
const koord = (lat, lon) => `${Math.abs(lat)}° ${lat > 0 ? 's.g.š.' : lat < 0 ? 'j.g.š.' : '(ekvator)'}, ${Math.abs(lon)}° ${lon > 0 ? 'v.g.d.' : lon < 0 ? 'z.g.d.' : '(začetni poldnevnik)'}`;
function initGlobe(root) {
  const a = root.querySelector('#gl-lat'), b = root.querySelector('#gl-lon'), sv = root.querySelector('#gl-svg'), t = root.querySelector('#gl-txt');
  if (!a) return;
  const d = () => { sv.innerHTML = drawGlobe(+a.value, +b.value); t.textContent = koord(+a.value, +b.value); };
  a.addEventListener('input', d); b.addEventListener('input', d); d();
}

/* računanje z merilom */
const MERILO = `<div class="tl"><label for="me-m">Merilo</label>
<select id="me-m" style="font:inherit;font-size:16px;padding:8px;border-radius:8px;min-height:44px;background:#0f1620;color:#eef2f7;border:1px solid #3a4a5e">
<option value="25000">1 : 25.000</option><option value="50000">1 : 50.000</option><option value="1000000" selected>1 : 1.000.000</option><option value="16000000">1 : 16.000.000</option></select>
<label for="me-cm">Razdalja na zemljevidu</label><input type="range" id="me-cm" min="1" max="20" step="1" value="5">
<div class="now" id="me-txt"></div></div>`;
const km = n => (n >= 1 ? n.toLocaleString('sl-SI', { maximumFractionDigits: 2 }) + ' km' : (n * 1000).toLocaleString('sl-SI') + ' m');

U.predmet({
id:'geografija', naslov:'Geografija',
opis:'Pokrajina, ovoji Zemlje, orientacija, koordinate in zemljevid.',
ikona: IK.razgledanost, ikone: IK, preizkus:14,
vrstni:{
// [kaj razvrščamo, [pravilni vrstni red]]
orientacija:['korake merjenja azimuta', ['Stojiš na stojišču','Pogledaš proti severu','Meriš v smeri urinega kazalca','Zapišeš kot v stopinjah']],
koordinate:['od ekvatorja proti severu', ['Ekvator (0°)','30° s.g.š.','60° s.g.š.','Severni pol (90°)']],
zemljevid:['kako nastane zemljevid', ['Sateliti zbirajo podatke','Podatke obdelajo','Nastane zemljevid']]
},

slovar:[
// [začetek besede za prepoznavo, pojem, kratka razlaga]
['grščin','Grščina','Jezik starih in današnjih Grkov.'],
['zemljepis','Zemljepis','Slovenska beseda za geografijo.'],
['domač','Domača pokrajina','Pokrajina, kjer živiš.'],
['pokrajin','Pokrajina','Del Zemlje z naravnimi in družbenimi elementi.'],
['naravn','Naravni elementi','Deli pokrajine brez človeka, na primer gora, reka, gozd.'],
['družben','Družbeni elementi','Deli pokrajine, ki jih naredi človek, na primer cesta, naselje.'],
['dejavnik','Dejavniki','Drugo ime za elemente pokrajine.'],
['pojavi in proces','Pojavi in procesi','Kar se v naravi dogaja in kako se spreminja.'],
['proces','Procesi','Spreminjanje elementov v pokrajini.'],
['antik','Antika','Stari vek, čas starih Grkov in Rimljanov.'],
['zemeljsko površ','Zemeljsko površje','Zunanji del Zemlje, kjer živimo.'],
['geosfer','Geosfera','Zemeljsko površje, kjer se stikajo vsi ovoji Zemlje.'],
['ovoj','Ovoji Zemlje','Plasti Zemlje, na primer kamnine, voda in zrak.'],
['sfer','Sfera','Drugo ime za ovoj Zemlje.'],
['samostojn','Samostojna enota','Celota, ki je drugačna od sosednjih.'],
['neopazno','Neopazno prehajajo','Pokrajine se počasi spreminjajo ena v drugo, brez ostre meje.'],
['mej','Meja','Črta, kjer se ena pokrajina konča in začne druga.'],
['geografski element','Geografski elementi','Sestavni deli pokrajine.'],
['orientac','Orientacija','Ugotavljanje, kje smo in v kateri smeri je nekaj.'],
['azimut','Azimut','Kot od severa do smeri proti objektu, v stopinjah.'],
['ekvator','Ekvator','Namišljena črta okoli sredine Zemlje. Tam je 0° geografske širine.'],
['začetn','Začetni poldnevnik','Namišljena črta od pola do pola skozi Greenwich. Tam je 0° geografske dolžine.'],
['zemljevid','Zemljevid','Pomanjšana slika Zemljinega površja na ravni ploskvi.'],
['merilo','Merilo','Pove, kolikokrat je razdalja na zemljevidu manjša kot v naravi.'],
['topografsk','Topografski znaki','Risbe na zemljevidu za stvari v naravi.'],
['legend','Legenda','Razlaga znakov na zemljevidu.'],
['projekc','Projekcija','Način, kako okroglo Zemljo narišemo na ravno ploskev.'],
['pet ničel','Pet ničel','Pri merilu prečrtaš pet ničel in dobiš, koliko kilometrov je 1 centimeter.'],
['litosfer','Litosfera','Zemljina skorja iz kamnin.'],
['hidrosfer','Hidrosfera','Vsa voda na Zemlji.'],
['atmosfer','Atmosfera','Zračni ovoj okoli Zemlje.'],
['pedosfer','Pedosfera','Plast prsti.'],
['biosfer','Biosfera','Vsa živa bitja na Zemlji.'],
['antroposfer','Antroposfera','Človek in vse, kar je ustvaril.']
],

hero: GLOBUS_W,
init: initGlobe,
poglavja:[
{id:'pokrajine',t:'Geografija in pokrajine',s:'Kaj je geografija? Kaj je pokrajina?',body:`
<h2>Kaj pomeni beseda geografija?</h2>
<div class="tiles" style="grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);align-items:center">
<div class="tile">${GLOBUS}ge = Zemlja</div><b style="color:var(--red)">+</b><div class="tile">${PISATI}grafein = pisati</div><b style="color:var(--red)">=</b><div class="tile">${KARTA}geografija = zemljepis</div></div>
<ul><li>Beseda izvira iz <span class="k">grščine</span>.</li>
<li>Sestavljena je iz dveh besed: <span class="k">ge</span> = Zemlja in <span class="k">grafein</span> = pisati, opisovati.</li>
<li>Po slovensko rečemo <span class="k">zemljepis</span>.</li>
<li>Geografijo zanima, kako sta <span class="k">narava</span> in <span class="k">družba</span> na Zemlji povezani.</li></ul>
<h2>Kaj je pokrajina?</h2>
<div class="fig">${POKRAJINA}</div>
<p><b style="color:#7fd07f">Zeleno = naravni elementi.</b> <b style="color:#e8955f">Oranžno = družbeni elementi.</b></p>
<ul><li><span class="k">Pokrajina</span> je zaključen del Zemlje.</li>
<li>Sestavljajo jo <span class="k">naravni</span> (fizični) in <span class="k">družbeni</span> elementi.</li>
<li>Elementom pravimo tudi <span class="k">dejavniki</span>.</li>
<li>Ko se elementi spreminjajo, temu pravimo <span class="k">procesi</span>.</li></ul>
<h3>Proces: polje postane naselje</h3>
${U.prejPotem(['prej',POLJE],['potem',NASELJE])}
<h2>Primeri pokrajin</h2>
${U.tiles([['Večje naravne pokrajine','Julijske Alpe, Karavanke (Slovenija), Skandinavsko gorstvo (Evropa)',GORE],['Večje enolične pokrajine','Ljubljanska kotlina, Bela krajina, Dravsko polje, Pomurje',RAVNINA]])}
<ul><li>Pokrajine so lahko velike ali majhne.</li>
<li>Vsaka pokrajina je za domačine <span class="k">domača pokrajina</span>.</li></ul>`,
sh:['Geografija = zemljepis.','Pokrajina = del Zemlje iz naravnih in družbenih elementov.','Elementi = dejavniki. Spreminjanje = procesi.'],
re:[['Kaj je geografija po slovensko?','Zemljepis.'],['Kaj je pokrajina?','Zaključen del Zemlje iz naravnih in družbenih elementov.'],['Kaj so procesi?','Spreminjanje elementov v pokrajini.']]},

{id:'razgledanost',t:'Geografija za splošno razgledanost',s:'Ovoji Zemlje, občna in regionalna geografija',body:`
<h2>Od kdaj poznamo geografijo?</h2>
<ul><li>Z geografijo so se ukvarjali že v <span class="k">antiki</span> (v starem veku).</li>
<li>Pomembna znanost je postala v <span class="k">19. stoletju</span>.</li></ul>
<h2>Kaj proučuje geografija?</h2>
<ul><li>Proučuje <span class="k">zemeljsko površje</span>. Drugo ime je <span class="k">geosfera</span>.</li>
<li>Tam se stikajo različni <span class="k">ovoji Zemlje</span>, npr. zemeljska skorja (kamnine).</li>
<li>Proučuje celo površje in tudi njegove dele – pokrajine.</li>
<li>Zanima jo, kako so <span class="k">pojavi in procesi</span> na Zemlji med seboj povezani.</li></ul>
<h2>Ovoji Zemlje</h2>
<p>Geosfero sestavlja šest ovojev. Ovoju rečemo tudi <span class="k">sfera</span>.</p>
${U.tiles(OVOJI.map(o => [o[0], o[1], o[2]]))}
<h3>Kako ovoji vplivajo drug na drugega?</h3>
<div class="fig">${SFERE}</div>
<ul><li><span class="k">Modra črta</span>: naravni ovoji vplivajo drug na drugega.</li>
<li><b style="color:#e8705f">Rdeča črta</b>: človek (antroposfera) vpliva na naravo.</li></ul>
<h2>Delitev geografije</h2>
${U.tiles([['Občna (splošna)','En pojav po vsem svetu, npr. vodovje.',OBCNA],['Regionalna','Ena pokrajina kot celota: narava + družba.',REGIONALNA]])}`,
sh:['Geografija proučuje zemeljsko površje = geosfero.','Občna geografija = en pojav.','Regionalna geografija = ena pokrajina.'],
re:[['Kdaj je geografija postala pomembna znanost?','V 19. stoletju.'],['Kaj je geosfera?','Zemeljsko površje.'],['Kaj je litosfera?','Zemljina skorja.'],['Kaj je hidrosfera?','Vodovje.'],['Kaj je atmosfera?','Ozračje.'],['Kaj je pedosfera?','Plast prsti.'],['Kaj je biosfera?','Živa bitja.'],['Kaj je antroposfera?','Človek in njegovo delo.'],['Kaj proučuje občna geografija?','En pojav po vsem svetu.'],['Kaj proučuje regionalna geografija?','Eno pokrajino kot celoto.']]},

{id:'clovek',t:'Človek in pokrajina',s:'Meje in sestavine pokrajine',body:`
<h2>Kakšna je pokrajina?</h2>
${U.tiles([['gore','',GORE],['griči','',s('0 0 160 100','<path d="M0 70q40-30 80 0t80-6V100H0z" fill="#8fbf6a"/>','#cfe6f5')],['ravnina','',RAVNINA]])}
<p>Kje se končajo gore? Kje se začne ravnina? Ostre meje ni.</p>
<ul><li>Pokrajina je oblikovan in zaokrožen prostor.</li>
<li>Je <span class="k">samostojna enota</span>.</li>
<li>Pokrajine <span class="k">neopazno prehajajo</span> druga v drugo.</li>
<li>Zato je <span class="k">mejo</span> med njimi težko določiti.</li></ul>
<h2>Sestavine pokrajine</h2>
<p>Pravimo jim <span class="k">geografski elementi</span>.</p>
${U.tiles([['Naravno-geografski','Brez vpliva človeka, npr. gora, reka.',GORE],['Družbeno-geografski','Ustvari jih človek, npr. cesta, naselje.',NASELJE],['Oboji skupaj','Naravni in družbeni.',s('0 0 160 100','<path d="M0 60q50-30 100 0V100H0z" fill="#8a9aaa"/><rect y="70" width="160" height="30" fill="#8fbf6a"/><path d="M40 100q20-16 60-12" stroke="#3f86c6" stroke-width="10" fill="none"/><rect x="60" y="76" width="60" height="6" fill="#7a4e2a"/><rect x="124" y="56" width="20" height="16" fill="#c78a4a"/><path d="M122 58l12-10 12 10z" fill="#8a3a2a"/>','#cfe6f5')]])}
<p>Elementi se spreminjajo. Zato se spreminja tudi cela pokrajina.</p>`,
sh:['Meje med pokrajinami niso ostre.','3 vrste elementov: naravni, družbeni, oboji skupaj.'],
re:[['Zakaj je mejo med pokrajinami težko določiti?','Ker pokrajine neopazno prehajajo druga v drugo.'],['Kaj so naravnogeografski elementi?','Elementi brez vpliva človeka, npr. gora, reka.'],['Kaj so družbenogeografski elementi?','Elementi, ki jih ustvari človek, npr. cesta, naselje.']]},

{id:'orientacija',t:'Orientacija',s:'Strani neba, kompas in azimut',body:`
<h2>Kaj je orientacija?</h2>
<p><span class="k">Orientacija</span> pomeni, da določimo, kje je točka ali v kateri smeri je nekaj v pokrajini.</p>
${U.tiles([['Geografska orientacija','S stranmi neba (S, J, V, Z).',s('0 0 160 100','<circle cx="80" cy="50" r="38" fill="#fff" stroke="#2f5a8a" stroke-width="6"/><path d="M80 18l8 32H72z" fill="#c8462e"/><path d="M80 82l8-32H72z" fill="#9aa8b8"/>')],['Topografska orientacija','Z objekti v pokrajini ali z reliefom.',s('0 0 160 100','<path d="M0 70q80-40 160 0V100H0z" fill="#7fb24a"/><rect x="74" y="36" width="20" height="22" fill="#fff"/><path d="M74 36l10-16 10 16z" fill="#8a3a2a"/><path d="M84 100q-10-20 0-40" stroke="#e8d8a8" stroke-width="6" fill="none"/><circle cx="44" cy="56" r="9" fill="#3e7a3a"/>','#cfe6f5')]])}
<h2>Azimut (smerni kot)</h2>
<p><span class="k">Azimut</span> je kot med smerjo proti severu in smerjo proti objektu.</p>
${U.steps(['1. Stojiš na stojišču.','2. Pogledaš proti severu.','3. Meriš v smeri urinega kazalca do objekta.','4. Azimut zapišeš v stopinjah (°).'])}
${KOMPAS}
<div class="short" style="background:#4a4214"><h3>Namig</h3><p>Sever = 0°, vzhod = 90°, jug = 180°, zahod = 270°.</p></div>`,
init: root => { const r = root.querySelector('#az'), sv = root.querySelector('#az-svg'), t = root.querySelector('#az-txt'); const d = () => { const a = +r.value; sv.innerHTML = drawAz(a); t.textContent = `Azimut: ${a}° (${smer(a)})`; }; r.addEventListener('input', d); d(); },
sh:['Orientacija: geografska (strani neba) ali topografska (objekti).','Azimut = kot od severa do objekta, v smeri urinega kazalca.','S = 0°, V = 90°, J = 180°, Z = 270°.'],
re:[['Kaj je orientacija?','Določanje, kje je točka ali v kateri smeri je nekaj v pokrajini.'],['Kaj je azimut?','Kot med smerjo proti severu in smerjo proti objektu.'],['V katero smer merimo azimut?','V smeri urinega kazalca.']]},

{id:'koordinate',t:'Koordinate',s:'Geografska širina in dolžina',body:`
${GLOBUS_W}
<h2>Geografska širina (GŠ)</h2>
<ul><li>Širina gre <b>gor in dol</b>.</li>
<li>Pove, kako daleč je kraj od <span class="k">ekvatorja</span>.</li>
<li>Merimo proti <span class="k">severu</span> ali proti <span class="k">jugu</span>.</li>
<li>Ekvator = 0°. Pol = 90°.</li></ul>
<h2>Geografska dolžina (GD)</h2>
<ul><li>Dolžina gre <b>levo in desno</b>.</li>
<li>Pove, kako daleč je kraj od <span class="k">začetnega poldnevnika</span>.</li>
<li>Merimo proti <span class="k">vzhodu</span> ali proti <span class="k">zahodu</span>.</li>
<li>Najmanj = 0°. Največ = 180°.</li></ul>
<h2>Okrajšave</h2>
${U.tiles([['s.g.š.','severna geografska širina: zgoraj'],['j.g.š.','južna geografska širina: spodaj'],['v.g.d.','vzhodna geografska dolžina: desno'],['z.g.d.','zahodna geografska dolžina: levo']])}
<div class="short" style="background:#4a4214"><h3>Namig</h3><p>ŠIRINA gre gor in dol (sever – jug). DOLŽINA gre levo in desno (zahod – vzhod).</p></div>
<h2>Tako prebereš točko</h2>
<ol><li>Poglej modro črto (širina). Če je 30° nad ekvatorjem, je to <span class="k">30° s.g.š.</span></li>
<li>Poglej rdečo črto (dolžina). Če je 60° desno od začetnega poldnevnika, je to <span class="k">60° v.g.d.</span></li></ol>`,
init: initGlobe,
sh:['Širina: od ekvatorja, sever ali jug, 0°–90°.','Dolžina: od začetnega poldnevnika, vzhod ali zahod, 0°–180°.','s.g.š., j.g.š., v.g.d., z.g.d.'],
re:[['Od kod merimo geografsko širino?','Od ekvatorja.'],['Od kod merimo geografsko dolžino?','Od začetnega poldnevnika.'],['Kaj pomeni j.g.š.?','Južna geografska širina.']]},

{id:'zemljevid',t:'Zemljevid',s:'Vrste zemljevidov, legenda in merilo',body:`
<h2>Kaj je zemljevid?</h2>
<p><span class="k">Zemljevid</span> je pomanjšana slika Zemljinega površja na ravni ploskvi.</p>
${U.prejPotem(['okrogla Zemlja',GLOBUS],['raven zemljevid',KARTA])}
<h2>Vrste zemljevidov</h2>
${U.tiles([['Splošni','Več stvari hkrati: površje, vodovje, naselja, meje, ceste.',KARTA],['Tematski','Ena tema pokrajine.',s('0 0 120 90','<path d="M20 40q6-26 40-26t40 24q4 30-36 38T20 40z" fill="#f5d27a" stroke="#222" stroke-width="3"/><path d="M50 30q20-8 40 6q4 20-20 26q-24-6-20-32z" fill="#e8955f"/><path d="M70 46q14-4 20 6q-6 12-18 8z" fill="#c8462e"/>','#fff')]])}
<h3>Tematski zemljevidi in njihove teme</h3>
${U.tiles([['Temperaturni'],['Podnebni'],['Politični'],['Gospodarski']])}
<h2>Kaj je na zemljevidu?</h2>
<ul><li><span class="k">Merilo</span> pove razmerje med razdaljo na zemljevidu in razdaljo v naravi.</li>
<li><span class="k">Topografski znaki</span> so risbe za stvari v naravi.</li>
<li><span class="k">Legenda</span> razloži, kaj pomenijo znaki.</li>
<li><span class="k">Projekcija</span> je način, kako okroglo Zemljo prenesemo na ravno ploskev.</li></ul>
<h2>Računanje z merilom</h2>
<p>Merilo 1 : 1.000.000 pomeni: 1 cm na zemljevidu je 1.000.000 cm v naravi. To je 10 km.</p>
${MERILO}
<ol><li>Pri merilu prečrtaj <span class="k">pet ničel</span>. Dobiš, koliko km je 1 cm.</li>
<li>Iz cm v km: <span class="k">množi</span>.</li>
<li>Iz km v cm: <span class="k">deli</span>.</li></ol>
<div class="short" style="background:#4a4214"><h3>Namig</h3><p>1 : 16.000.000 → prečrtaš pet ničel → 1 cm = 160 km.</p></div>
<h2>Kako izdelamo zemljevid?</h2>
${U.steps(['Sateliti zbirajo podatke','Podatke obdelajo','Nastane zemljevid'])}`,
init: root => { const m = root.querySelector('#me-m'), c = root.querySelector('#me-cm'), t = root.querySelector('#me-txt'); const d = () => { const k = +m.value / 100000; t.textContent = `${c.value} cm × ${km(k)} = ${km(k * c.value)} v naravi`; }; m.addEventListener('change', d); c.addEventListener('input', d); d(); },
sh:['Zemljevid = pomanjšana slika površja.','Splošni = veliko stvari. Tematski = ena tema.','Merilo: prečrtaj pet ničel in dobiš km na 1 cm.'],
re:[['Kaj je zemljevid?','Pomanjšana slika Zemljinega površja na ravni ploskvi.'],['Kaj pove legenda?','Kaj pomenijo znaki na zemljevidu.'],['Koliko km je 1 cm pri merilu 1 : 1.000.000?','10 km.']]}
],

// [vprašanje, PRAVILEN, napačen, napačen, napačen]
vprasanja:{
pokrajine:[
['Kaj je geografija po slovensko?','Zemljepis','Zgodovina','Naravoslovje','Zemljemerstvo'],
['Iz katerega jezika izvira beseda geografija?','Iz grščine','Iz latinščine','Iz nemščine','Iz angleščine'],
['Kaj pomeni »ge«?','Zemlja','Pisati','Voda','Nebo'],
['Kaj je pokrajina?','Zaključen del Zemlje','Samo gozd','Samo mesto','Cel planet'],
['Kateri element je družbeni?','Cesta','Reka','Gora','Gozd'],
['Kako rečemo spreminjanju elementov?','Procesi','Dejavniki','Meje','Ovoji'],
['Kaj so Julijske Alpe?','Večja naravna pokrajina','Večja enolična pokrajina','Mesto','Reka']],
razgledanost:[
['Kdaj je geografija postala pomembna znanost?','V 19. stoletju','V antiki','V 21. stoletju','V kameni dobi'],
['Kako se imenuje zemeljsko površje?','Geosfera','Atmosfera','Biosfera','Pedosfera'],
['Kaj je litosfera?','Zemljina skorja','Vodovje','Ozračje','Živa bitja'],
['Kaj je hidrosfera?','Vodovje','Plast prsti','Ozračje','Zemljina skorja'],
['Kaj je pedosfera?','Plast prsti','Živa bitja','Vodovje','Ozračje'],
['Kaj je antroposfera?','Človek in njegovo delo','Ozračje','Kamnine','Rastline'],
['Kaj proučuje regionalna geografija?','Eno pokrajino kot celoto','En pojav po vsem svetu','Samo vreme','Samo reke'],
['Koliko ovojev sestavlja geosfero?','Šest','Tri','Deset','Dva']],
clovek:[
['Kakšne so meje med pokrajinami?','Niso ostre','Vedno ravne','Narisane na tleh','Ograjene'],
['Kako pokrajine prehajajo druga v drugo?','Neopazno','Nenadoma','Sploh ne','Samo ob rekah'],
['Kaj je naravnogeografski element?','Reka','Cesta','Naselje','Tovarna'],
['Kaj je družbenogeografski element?','Naselje','Gora','Reka','Gozd'],
['Kako pravimo sestavinam pokrajine?','Geografski elementi','Ovoji','Koordinate','Azimuti'],
['Zakaj se pokrajina spreminja?','Ker se spreminjajo njeni elementi','Ker se Zemlja ustavi','Ker izginejo meje','Nikoli se ne spreminja']],
orientacija:[
['Kaj je orientacija?','Določanje smeri in položaja v pokrajini','Merjenje temperature','Risanje zemljevida','Štetje prebivalcev'],
['S čim se orientiramo pri geografski orientaciji?','S stranmi neba','Z drevesi','Z avtomobili','S hišami'],
['S čim se orientiramo pri topografski orientaciji?','Z objekti v pokrajini ali reliefom','S stranmi neba','Z uro','S koledarjem'],
['Kaj je azimut?','Kot med smerjo proti severu in proti objektu','Razdalja do objekta','Višina gore','Vrsta zemljevida'],
['V katero smer merimo azimut?','V smeri urinega kazalca','Proti urinemu kazalcu','Navzgor','Navzdol'],
['Koliko stopinj je vzhod?','90°','0°','180°','270°'],
['Koliko stopinj je jug?','180°','90°','270°','360°'],
['Koliko stopinj je zahod?','270°','90°','180°','0°']],
koordinate:[
['Od kod merimo geografsko širino?','Od ekvatorja','Od začetnega poldnevnika','Od severnega pola','Od Ljubljane'],
['Od kod merimo geografsko dolžino?','Od začetnega poldnevnika','Od ekvatorja','Od južnega pola','Od morja'],
['Koliko stopinj ima ekvator?','0°','90°','180°','45°'],
['Koliko stopinj ima pol?','90°','0°','180°','360°'],
['Kolikšna je največja geografska dolžina?','180°','90°','360°','100°'],
['Kaj pomeni s.g.š.?','Severna geografska širina','Severna geografska dolžina','Južna geografska širina','Stopinja geografske širine'],
['Kaj pomeni z.g.d.?','Zahodna geografska dolžina','Zahodna geografska širina','Začetna geografska dolžina','Zgornja geografska dolžina'],
['Kam gre geografska širina?','Gor in dol (sever – jug)','Levo in desno (zahod – vzhod)','Samo levo','V krogu']],
zemljevid:[
['Kaj je zemljevid?','Pomanjšana slika Zemljinega površja','Fotografija neba','Seznam krajev','Globus'],
['Kaj prikazuje tematski zemljevid?','Eno temo pokrajine','Vse stvari hkrati','Samo ceste','Samo nebo'],
['Kaj pove merilo?','Razmerje med razdaljo na zemljevidu in v naravi','Kaj pomenijo znaki','Kje je sever','Kako star je zemljevid'],
['Kaj razloži legenda?','Kaj pomenijo znaki','Koliko je km','Kje je ekvator','Kdo je narisal zemljevid'],
['Kaj je projekcija?','Prenos okrogle Zemlje na ravno ploskev','Vrsta merila','Znak za goro','Satelit'],
['Koliko km je 1 cm pri merilu 1 : 1.000.000?','10 km','1 km','100 km','1000 km'],
['Koliko km je 1 cm pri merilu 1 : 16.000.000?','160 km','16 km','1600 km','1,6 km'],
['Kako iz cm na zemljevidu dobiš km v naravi?','Množiš','Deliš','Seštevaš','Odštevaš']]}
});
}
