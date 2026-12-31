// Predmet: Nemščina (drugi tuji jezik), po zaporedju učbenika Panorama A1.1 (Cornelsen).
// Besedila in primeri so napisani na novo (ne prepisuj iz učbenika); teme in besede sledijo učbeniku.
// Nemško besedilo je označeno z lang="de" (v nizih z ⟦…⟧), zato ga prebere nemški glas.
// Vrstni red v poglavju: razlaga s poslušanjem → nove besede → povej po nemško → vaje.
// Id-jev poglavij ne spreminjaj (na njih je shranjen napredek).
{
const de = t => `<span lang="de">${t}</span>`;
const P_ = (crke, glas, primeri) => `<li><b lang="de">${crke}</b> se bere <b>${glas}</b>: ${de(primeri)}</li>`;
const ST = (st, beseda) => `<li><b>${st}</b> ${de(beseda)}</li>`;
const DS = (a, b) => `<li>${de(a)} – ${b}</li>`;                       // nemško – slovensko
const GL = (oseba, oblika, sl) => `<li>${de(oseba + ' <b>' + oblika + '</b>')} – ${sl}</li>`;
const TXT = (x, y, s, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-size="${s}" font-weight="700" fill="#2c4a1f">${t}</text>`;
const IK = {
nemscina:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e6f0dc"/><rect width="64" height="5" fill="#1d1d1d"/><rect y="5" width="64" height="5" fill="#c8302a"/><rect y="10" width="64" height="5" fill="#e8b923"/><path d="M14 18h36a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H28l-7 5v-5h-7a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5z" fill="#fff" stroke="#4a6a3a" stroke-width="1.5"/>${TXT(32, 31, 9, 'Hallo!')}</svg>`,
izgovorjava:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e6f0dc"/><path d="M10 8h44a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H26l-8 7v-7h-8a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z" fill="#fff" stroke="#4a6a3a" stroke-width="1.5"/>${TXT(32, 25, 12, 'ä ö ü')}</svg>`,
pozdravi:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><circle cx="22" cy="24" r="10" fill="#f2c27a"/><circle cx="19" cy="22" r="1.4" fill="#3a2a1a"/><circle cx="25" cy="22" r="1.4" fill="#3a2a1a"/><path d="M18 27q4 3 8 0" stroke="#3a2a1a" stroke-width="1.4" fill="none"/><path d="M38 8h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H46l-5 4v-4h-3a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#fff" stroke="#4a6a8a" stroke-width="1.5"/><text x="48" y="19" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-size="7" font-weight="700" fill="#24446b">Hallo</text></svg>`,
mogen:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f7dccb"/><path d="M32 36s-14-8-14-17a7 7 0 0 1 14-2a7 7 0 0 1 14 2c0 9-14 17-14 17z" fill="#c8302a"/></svg>`,
abeceda:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#fdf0d6"/>${TXT(32, 29, 17, 'A B C')}</svg>`,
poklici:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e3e8f2"/><rect x="16" y="15" width="32" height="22" rx="3" fill="#7a5230"/><path d="M26 15v-4h12v4" stroke="#7a5230" stroke-width="3" fill="none"/><rect x="16" y="23" width="32" height="3" fill="#5e3e22"/></svg>`,
stevila:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f6e7b8"/><g font-family="Lexend,Arial,sans-serif" font-weight="700" text-anchor="middle"><text x="16" y="30" font-size="18" fill="#2f63ad">1</text><text x="32" y="30" font-size="18" fill="#a24a28">2</text><text x="48" y="30" font-size="18" fill="#3f7d33">3</text></g></svg>`,
mnozina:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e6f0dc"/>${TXT(22, 31, 20, '?')}<circle cx="40" cy="18" r="5" fill="#2f63ad"/><circle cx="50" cy="18" r="5" fill="#a24a28"/><path d="M33 34a7 7 0 0 1 14 0M43 34a7 7 0 0 1 14 0" fill="#7a8a6a"/></svg>`
};

U.predmet({
id:'nemscina', naslov:'Nemščina', jezik:'de',
opis:'Po učbeniku Panorama A1.1: Deutsch global, 1. Willkommen!, 2. Name, Adresse, Beruf.',
ikona: IK.nemscina, ikone: IK, preizkus:14,
vrstni:{
abeceda:['črke po abecedi', ['C','F','J','P','V','Z']],
stevila:['števila od najmanjšega do največjega', ['zwei','zwölf','zwanzig','hundert','tausend']]
},
poglavja:[
/* ---------- Deutsch global (uvod) ---------- */
{id:'izgovorjava',t:'Deutsch global: kako se bere nemščina',s:'Uvod v učbenik · besede, ki jih že poznaš, pari črk, ä ö ü',body:`
<p>Nemščina se večinoma bere tako, kot se piše. Zapomniti si moraš le nekaj pravil. Vsak primer najprej poslušaj, potem ga ponovi na glas.</p>
<h2>Te besede že poznaš</h2>
<p>Veliko nemških besed je podobnih našim: ${de('Kindergarten, Supermarkt, Kaffee, Taxi, Cola, Restaurant, Polizei, Schokolade')}.</p>
<h2>Dve črki, en glas</h2>
<ul>
${P_('ei','aj','nein, drei, Polizei')}
${P_('ie','dolgi i','vier, Sie, spielen')}
${P_('eu','oj','neun, Deutsch, heute')}
${P_('äu','oj','Häuser, Bäume')}
${P_('sch','š','Schule, schön, Tschüss')}
${P_('st','št (na začetku besede)','Stuhl, Stadt, Stunde')}
${P_('sp','šp (na začetku besede)','Sport, spielen, sprechen')}
</ul>
<h2>${de('Ch')}: mehko ali trdo</h2>
<p>Za ${de('e')} in ${de('i')} je ${de('ch')} mehak, skoraj kot šepet: ${de('ich, nicht, sprechen')}.</p>
<p>Za ${de('a, o, u')} je ${de('ch')} trd, kot naš h: ${de('acht, Buch, auch')}.</p>
<h2>Ena črka, drug glas</h2>
<ul>
${P_('z','c','zehn, zwei, Pizza')}
${P_('s','z (pred samoglasnikom)','sieben, Sonne, sagen')}
${P_('v','f','Vater, vier, viel')}
${P_('w','v','wie, Wasser, wohnen')}
${P_('ß','s','heißen, Straße, groß')}
</ul>
<p>Črka ${de('h')} za samoglasnikom se ne sliši. Samoglasnik je le daljši: ${de('gehen, Jahr, Sohn')}.</p>
<p>Končnica ${de('-er')} se sliši skoraj kot a: ${de('Vater, Mutter, Lehrer')}.</p>
<h2>Preglasi ${de('ä, ö, ü')}</h2>
<ul>
<li><b lang="de">ä</b> se bere kot <b>e</b>: ${de('Mädchen, Käse')}</li>
<li><b lang="de">ö</b>: reci e in našobi ustnice: ${de('schön, hören')}</li>
<li><b lang="de">ü</b>: reci i in našobi ustnice: ${de('fünf, Tür, müde')}</li>
</ul>
<h2>Velika začetnica</h2>
<p>Vsi samostalniki se v nemščini pišejo z veliko začetnico: ${de('die Schule, das Buch, der Kaffee')}.</p>`,
besede:[['der Kindergarten','vrtec','die Kindergärten','🧸'],['der Supermarkt','trgovina','die Supermärkte','🛒'],['der Kaffee','kava','die Kaffees','☕'],['das Taxi','taksi','die Taxis','🚕'],['das Restaurant','restavracija','die Restaurants','🍽️'],['die Polizei','policija','','🚓'],['die Schokolade','čokolada','die Schokoladen','🍫'],
 ['die Schule','šola','die Schulen','🏫'],['das Wasser','voda','','💧'],['das Mädchen','deklica','die Mädchen','👧'],['das Buch','knjiga','die Bücher','📕'],['schön','lep, lepa'],['ich','jaz']],
sh:['Mnoge besede že poznaš: ⟦Taxi, Supermarkt, Schokolade⟧.','⟦ei⟧ se bere aj, ⟦ie⟧ se bere i, ⟦eu⟧ se bere oj, ⟦sch⟧ se bere š.','⟦z⟧ se bere c, ⟦v⟧ se bere f, ⟦w⟧ se bere v, ⟦ß⟧ se bere s.','Samostalniki se vedno pišejo z veliko začetnico.'],
re:[['Preberi na glas: ⟦drei⟧ (tri)','drei',['3']],['Preberi na glas: ⟦Polizei⟧ (policija)','Polizei'],['Preberi na glas: ⟦Schule⟧ (šola)','Schule'],['Preberi na glas: ⟦Schokolade⟧ (čokolada)','Schokolade']]},

/* ---------- 1 Willkommen! ---------- */
{id:'pozdravi',t:'1 Willkommen! Pozdravi in od kod si',s:'Kursbuch str. 10–11 · Guten Tag, Woher kommst du?, du in Sie',body:`
<p>Najprej poslušaj pozdrave in kratke pogovore. Vsak stavek ponovi na glas.</p>
<h2>Pozdravi čez dan</h2>
<ul>
${DS('Guten Morgen!','Dobro jutro!')}
${DS('Guten Tag!','Dober dan!')}
${DS('Hallo!','Živjo!')}
${DS('Guten Abend!','Dober večer!')}
${DS('Gute Nacht!','Lahko noč!')}
</ul>
<h2>Ob prihodu in slovesu</h2>
<ul>
${DS('Herzlich willkommen!','Prisrčno dobrodošli!')}
${DS('Angenehm.','Me veseli.')}
${DS('Vielen Dank!','Najlepša hvala!')}
${DS('Auf Wiedersehen!','Nasvidenje!')}
${DS('Tschüss!','Adijo!')}
${DS('Bis bald!','Se vidimo!')}
</ul>
<p>V Avstriji rečejo tudi ${de('Grüß Gott!')} in ${de('Servus!')}, v Švici pa ${de('Grüezi!')}.</p>
<h2>Predstavi se</h2>
<ul>
${DS('Guten Tag, mein Name ist Lena Berger.','Dober dan, moje ime je Lena Berger.')}
${DS('Hallo, ich heiße Max. Und wie heißt du?','Živjo, ime mi je Max. Kako je ime tebi?')}
${DS('Ich bin Anna.','Jaz sem Anna.')}
</ul>
<h2>Od kod si in kje živiš?</h2>
<ul>
${DS('Woher kommst du?','Od kod prihajaš?')}
${DS('Ich komme aus Slowenien.','Prihajam iz Slovenije.')}
${DS('Wo wohnst du?','Kje živiš?')}
${DS('Ich wohne in Ljubljana.','Živim v Ljubljani.')}
</ul>
<p>Od kod: ${de('aus')} + država ali mesto (${de('aus Deutschland, aus Österreich, aus Wien')}). Kje: ${de('in')} + mesto (${de('in Berlin, in Graz')}). Pazi: ${de('aus der Schweiz')}.</p>
<h2>Du ali Sie?</h2>
<p>${de('du')} rečeš prijateljem, sošolcem in družini. ${de('Sie')} rečeš odraslim, ki jih vikaš, na primer učiteljici.</p>
<ul>
<li>Ime: ${de('Wie heißt du?')} ali ${de('Wie heißen Sie?')}</li>
<li>Država: ${de('Woher kommst du?')} ali ${de('Woher kommen Sie?')}</li>
<li>Kraj: ${de('Wo wohnst du?')} ali ${de('Wo wohnen Sie?')}</li>
</ul>`,
besede:[['Guten Morgen','dobro jutro'],['Guten Tag','dober dan'],['Hallo','živjo'],['Guten Abend','dober večer'],['Gute Nacht','lahko noč'],['Herzlich willkommen','prisrčno dobrodošli'],['Angenehm','me veseli'],['Vielen Dank','najlepša hvala'],['Auf Wiedersehen','nasvidenje'],['Tschüss','adijo'],['Bis bald','se vidimo'],
 ['woher','od kod'],['wo','kje'],['kommen','priti, prihajati'],['wohnen','živeti, stanovati'],['heißen','imenovati se'],['auch','tudi'],['jetzt','zdaj'],
 ['der Herr','gospod','die Herren','🎩'],['die Frau','gospa, ženska','die Frauen','👩'],['der Name','ime','die Namen','🏷️'],['der Wohnort','kraj bivanja','die Wohnorte','🏠'],['die Stadt','mesto','die Städte','🏙️'],['das Land','država','die Länder','🗺️']],
stavki:[['Ich komme aus Slowenien.','Prihajam iz Slovenije.'],['Wie heißt du?','Kako ti je ime?'],['Wo wohnen Sie?','Kje živite?'],['Mein Name ist Lena Berger.','Moje ime je Lena Berger.'],['Woher kommst du?','Od kod prihajaš?']],
sh:['Pozdravi: ⟦Guten Morgen⟧, ⟦Guten Tag⟧, ⟦Guten Abend⟧, ⟦Gute Nacht⟧.','Predstavitev: ⟦Ich heiße …⟧, ⟦Ich komme aus …⟧, ⟦Ich wohne in …⟧','⟦du⟧ za prijatelje, ⟦Sie⟧ za odrasle, ki jih vikaš.'],
re:[['Kako pozdraviš zjutraj?','Guten Morgen'],['Kako pozdraviš zvečer?','Guten Abend'],['Vprašaj prijatelja: Od kod prihajaš?','Woher kommst du'],['Povej: Prihajam iz Slovenije.','Ich komme aus Slowenien'],['Vprašaj učiteljico: Kako vam je ime?','Wie heißen Sie'],['Kako se posloviš od prijatelja?','Tschüss',['tschüs']]]},

{id:'mogen',t:'1 Willkommen! Kaj imaš rad?',s:'Kursbuch str. 12–13 · mögen, sein, glagoli, vprašanja',body:`
<p>Najprej poslušaj, kako povemo, kaj imamo radi. Potem si oglej, kako se spreminjajo glagoli.</p>
<h2>Kaj imaš rad?</h2>
<ul>
${DS('Was magst du?','Kaj imaš rad?')}
${DS('Ich mag Pizza.','Rada imam pico.')}
${DS('Was mögen Sie?','Kaj imate radi?')}
${DS('Ich mag Musik und Sport.','Rada imam glasbo in šport.')}
${DS('Er mag Kaffee, aber sie mag Schokolade.','On ima rad kavo, ona pa čokolado.')}
${DS('Ich mag Fußball nicht.','Nogometa nimam rada.')}
</ul>
<h2>Učim se nemščino</h2>
<ul>
${DS('Ich lerne Deutsch.','Učim se nemščino.')}
${DS('Ich lerne jetzt Deutsch.','Zdaj se učim nemščino.')}
${DS('Sie studiert in Wien.','Ona študira na Dunaju.')}
</ul>
<h2>Glagoli: končnice</h2>
<p>Glagol dobi končnico glede na to, kdo nekaj dela. Pri ${de('kommen, wohnen, lernen')} je vedno enako:</p>
<ul>
${GL('ich','komme','jaz pridem (končnica -e)')}
${GL('du','kommst','ti prideš (končnica -st)')}
${GL('er, sie','kommt','on, ona pride (končnica -t)')}
${GL('Sie','kommen','vi pridete (končnica -en)')}
</ul>
<p>Pazi: ${de('du heißt')} (samo -t, ker se ${de('heißen')} že konča na ß).</p>
<h2>Posebna glagola sein in mögen</h2>
<p>${de('sein')} pomeni biti:</p>
<ul>${GL('ich','bin','jaz sem')}${GL('du','bist','ti si')}${GL('er, sie','ist','on, ona je')}${GL('Sie','sind','vi ste')}</ul>
<p>${de('mögen')} pomeni imeti rad:</p>
<ul>${GL('ich','mag','jaz imam rad')}${GL('du','magst','ti imaš rad')}${GL('er, sie','mag','on, ona ima rad')}${GL('Sie','mögen','vi imate radi')}</ul>
<h2>Vprašanja: glagol je na 2. mestu</h2>
<ul>
${DS('Wer?','Kdo?')}${DS('Was?','Kaj?')}${DS('Wie?','Kako?')}${DS('Wo?','Kje?')}${DS('Woher?','Od kod?')}
</ul>
<p>Na 1. mestu je vprašalnica, na 2. mestu glagol, potem oseba:</p>
<ul>
<li>${de('Was')} · ${de('<b>magst</b>')} · ${de('du?')}</li>
<li>${de('Woher')} · ${de('<b>kommen</b>')} · ${de('Sie?')}</li>
<li>${de('Wer')} · ${de('<b>ist</b>')} · ${de('das?')}</li>
</ul>`,
besede:[['mögen','imeti rad'],['lernen','učiti se'],['studieren','študirati'],['sein','biti'],['aber','ampak, toda'],['wer','kdo'],['was','kaj'],['wie','kako'],['nicht','ne'],['nichts','nič'],['ja','da'],['nein','ne'],
 ['der Fußball','nogomet','','⚽'],['der Sport','šport','','🏃'],['die Musik','glasba','','🎵'],['der Kaffee','kava','die Kaffees','☕'],['die Schokolade','čokolada','die Schokoladen','🍫'],['die Pizza','pica','die Pizzas','🍕'],['die Technik','tehnika','die Techniken','🔧'],['die Kunst','umetnost','die Künste','🎨'],['die Mode','moda','die Moden','👗']],
stavki:[['Was magst du?','Kaj imaš rad?'],['Ich mag Musik.','Rada imam glasbo.'],['Ich lerne Deutsch.','Učim se nemščino.'],['Woher kommen Sie?','Od kod prihajate?'],['Er mag Pizza.','On ima rad pico.']],
sh:['⟦mögen⟧: ⟦ich mag, du magst, er mag, Sie mögen⟧.','⟦sein⟧: ⟦ich bin, du bist, er ist, Sie sind⟧.','Končnice: ⟦ich⟧ -e, ⟦du⟧ -st, ⟦er, sie⟧ -t, ⟦Sie⟧ -en.','V vprašanju z ⟦wer, was, wie, wo, woher⟧ je glagol na 2. mestu.'],
re:[['Povej: Rada imam pico.','Ich mag Pizza'],['Vprašaj prijatelja: Kaj imaš rad?','Was magst du'],['Povej: Učim se nemščino.','Ich lerne Deutsch'],['Vprašaj gospoda: Od kod prihajate?','Woher kommen Sie'],['Povej: Rada imam glasbo.','Ich mag Musik']]},

{id:'abeceda',t:'1 Willkommen! Abeceda in črkovanje',s:'Kursbuch str. 14–15 · Wie schreibt man das?, ime in priimek',body:`
<p>Najprej poslušaj nemško abecedo. Večina črk se imenuje kot pri nas, nekaj pa drugače.</p>
<h2>Črke, ki se imenujejo drugače</h2>
<ul>
<li><b lang="de">J</b> – jot</li>
<li><b lang="de">V</b> – fau</li>
<li><b lang="de">W</b> – ve</li>
<li><b lang="de">Y</b> – ipsilon</li>
<li><b lang="de">Z</b> – cet</li>
<li><b lang="de">Q</b> – ku</li>
<li><b lang="de">X</b> – iks</li>
<li><b lang="de">ß</b> – es-cet (ostri s)</li>
<li><b lang="de">Ä, Ö, Ü</b> – a-umlavt, o-umlavt, u-umlavt</li>
</ul>
<h2>Vsa abeceda</h2>
<p>${de('A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z.')}</p>
<h2>Črkovanje</h2>
<ul>
${DS('Wie heißen Sie?','Kako vam je ime?')}
${DS('Berger.','Berger.')}
${DS('Wie schreibt man das?','Kako se to piše?')}
${DS('B, E, R, G, E, R.','B, E, R, G, E, R.')}
${DS('Und der Vorname?','In ime?')}
${DS('Lena. L, E, N, A.','Lena. L, E, N, A.')}
${DS('Entschuldigung, buchstabieren Sie bitte!','Oprostite, črkujte, prosim!')}
${DS('Moment, bitte.','Trenutek, prosim.')}
</ul>
<h2>Ime in priimek</h2>
<p>${de('der Vorname')} je osebno ime (Lena), ${de('der Familienname')} je priimek (Berger).</p>`,
besede:[['Entschuldigung','oprostite'],['bitte','prosim'],['schreiben','pisati'],['buchstabieren','črkovati'],['Moment','trenutek'],['das Alphabet','abeceda','','🔤'],['der Buchstabe','črka','die Buchstaben','🅰️'],['der Vorname','ime','die Vornamen','🏷️'],['der Familienname','priimek','die Familiennamen','👪']],
stavki:[['Wie schreibt man das?','Kako se to piše?'],['Mein Vorname ist Anna.','Moje ime je Anna.'],['Buchstabieren Sie bitte.','Črkujte, prosim.']],
sh:['Drugače se imenujejo: ⟦J⟧ jot, ⟦V⟧ fau, ⟦W⟧ ve, ⟦Z⟧ cet, ⟦Y⟧ ipsilon.','⟦Wie schreibt man das?⟧ pomeni: Kako se to piše?','⟦Vorname⟧ je ime, ⟦Familienname⟧ je priimek.'],
re:[['Vprašaj: Kako se to piše?','Wie schreibt man das'],['Prosi: Črkujte, prosim.','Buchstabieren Sie bitte'],['Povej: Oprostite!','Entschuldigung'],['Povej: Moj priimek je Berger.','Mein Familienname ist Berger']]},

/* ---------- 2 Name, Adresse, Beruf ---------- */
{id:'poklici',t:'2 Name, Adresse, Beruf: Kako si? Poklici',s:'Wie geht’s?, poklici, arbeiten',body:`
<p>Najprej poslušaj, kako vprašamo, kako je kdo. Nato spoznaš poklice.</p>
<h2>Kako si? Kako ste?</h2>
<ul>
${DS('Wie geht’s?','Kako gre?')}
${DS('Wie geht es dir?','Kako si? (prijatelju)')}
${DS('Wie geht es Ihnen?','Kako ste? (odraslemu)')}
${DS('Und dir?','Pa ti?')}
${DS('Und Ihnen?','Pa vi?')}
${DS('Auch gut, danke.','Tudi dobro, hvala.')}
</ul>
<p>Odgovori od slabega proti najboljšemu:</p>
<ul>
${DS('Es geht.','Gre.')}${DS('So lala.','Tako tako.')}${DS('Gut.','Dobro.')}${DS('Sehr gut.','Zelo dobro.')}${DS('Super!','Super!')}${DS('Fantastisch!','Fantastično!')}
</ul>
<h2>Poklici: moški in ženska</h2>
<p>Žensko obliko dobiš s končnico ${de('-in')}: ${de('der Lehrer')}, ${de('die Lehrerin')}.</p>
<ul>
${DS('der Lehrer, die Lehrerin','učitelj, učiteljica')}
${DS('der Arzt, die Ärztin','zdravnik, zdravnica')}
${DS('der Busfahrer, die Busfahrerin','voznik, voznica avtobusa')}
${DS('der Programmierer, die Programmiererin','programer, programerka')}
${DS('der Elektriker, die Elektrikerin','električar, električarka')}
${DS('der Ingenieur, die Ingenieurin','inženir, inženirka')}
${DS('der Schüler, die Schülerin','učenec, učenka')}
${DS('die Reinigungskraft','čistilka, čistilec')}
</ul>
<h2>Kaj si po poklicu?</h2>
<ul>
${DS('Was sind Sie von Beruf?','Kaj ste po poklicu?')}
${DS('Ich bin Lehrerin.','Sem učiteljica.')}
${DS('Ich bin Schülerin.','Sem učenka.')}
${DS('Er arbeitet als Busfahrer.','Dela kot voznik avtobusa.')}
</ul>
<p>Pazi: pred poklicem ni člena. ${de('Ich bin Lehrerin.')}, ne ${de('Ich bin die Lehrerin.')}</p>
<p>Glagol ${de('arbeiten')} ima pri ${de('du')} in ${de('er')} dodaten e: ${de('du arbeitest, er arbeitet')}.</p>`,
besede:[['der Beruf','poklic','die Berufe','💼'],['arbeiten','delati'],['der Lehrer','učitelj','die Lehrer','👨‍🏫'],['die Lehrerin','učiteljica','die Lehrerinnen','👩‍🏫'],['der Arzt','zdravnik','die Ärzte','🩺'],['die Ärztin','zdravnica','die Ärztinnen','👩‍⚕️'],['der Busfahrer','voznik avtobusa','die Busfahrer','🚌'],['der Schüler','učenec','die Schüler','🎒'],['die Schülerin','učenka','die Schülerinnen','📚'],['die Reinigungskraft','čistilka, čistilec','die Reinigungskräfte','🧹'],
 ['gut','dobro'],['sehr','zelo'],['danke','hvala'],['super','super']],
stavki:[['Ich bin Schülerin.','Sem učenka.'],['Was sind Sie von Beruf?','Kaj ste po poklicu?'],['Er arbeitet als Busfahrer.','Dela kot voznik avtobusa.'],['Wie geht es Ihnen?','Kako ste?'],['Auch gut, danke.','Tudi dobro, hvala.']],
sh:['⟦Wie geht’s?⟧ prijatelju, ⟦Wie geht es Ihnen?⟧ odraslemu.','Ženska oblika poklica: končnica ⟦-in⟧, na primer ⟦Lehrerin⟧.','⟦Ich bin Schülerin.⟧ Pred poklicem ni člena.'],
re:[['Vprašaj učiteljico: Kako ste?','Wie geht es Ihnen'],['Povej: Sem učenka.','Ich bin Schülerin'],['Vprašaj: Kaj ste po poklicu?','Was sind Sie von Beruf'],['Povej: Dobro, hvala. Pa ti?','Gut danke und dir']]},

{id:'stevila',t:'2 Name, Adresse, Beruf: Števila, telefon, naslov',s:'0–1000, Wie alt bist du?, telefonska številka, naslov',body:`
<p>Najprej poslušaj števila in jih ponovi. Nato si oglej, kako se sestavijo večja števila. Pomaga ti, ker so zelo podobna kot v slovenščini.</p>
<h2>Od 0 do 12</h2>
<ul class="stev">
${ST(0,'null')}${ST(1,'eins')}${ST(2,'zwei')}${ST(3,'drei')}${ST(4,'vier')}${ST(5,'fünf')}${ST(6,'sechs')}${ST(7,'sieben')}${ST(8,'acht')}${ST(9,'neun')}${ST(10,'zehn')}${ST(11,'elf')}${ST(12,'zwölf')}
</ul>
<p>Pazi: ${de('zwei')} (2) in ${de('drei')} (3) se slišita podobno. Po telefonu Nemci za 2 rečejo tudi ${de('zwo')}.</p>
<h2>Od 13 do 20</h2>
<p>Število in zraven ${de('zehn')}: ${de('drei')} in ${de('zehn')} je ${de('dreizehn')}, 13. Tako kot pri nas: tri-najst.</p>
<ul class="stev">
${ST(13,'dreizehn')}${ST(14,'vierzehn')}${ST(15,'fünfzehn')}${ST(16,'sechzehn')}${ST(17,'siebzehn')}${ST(18,'achtzehn')}${ST(19,'neunzehn')}${ST(20,'zwanzig')}
</ul>
<p>Pazi na dve izjemi: ${de('sechzehn')} je brez s, ${de('siebzehn')} je brez en.</p>
<h2>Desetice</h2>
<ul class="stev">
${ST(20,'zwanzig')}${ST(30,'dreißig')}${ST(40,'vierzig')}${ST(50,'fünfzig')}${ST(60,'sechzig')}${ST(70,'siebzig')}${ST(80,'achtzig')}${ST(90,'neunzig')}${ST(100,'hundert')}
</ul>
<p>Desetice se končajo na ${de('-zig')}. Samo ${de('dreißig')} se piše z ${de('ß')}.</p>
<h2>Od 21 naprej</h2>
<p>Najprej povemo enice, potem desetice. Tako kot v slovenščini!</p>
<ul>
<li><b>21</b> ${de('einundzwanzig')} – ena-in-dvajset</li>
<li><b>35</b> ${de('fünfunddreißig')} – pet-in-trideset</li>
<li><b>48</b> ${de('achtundvierzig')} – osem-in-štirideset</li>
</ul>
<h2>Do 1000</h2>
<ul>
<li><b>100</b> ${de('hundert')}</li>
<li><b>125</b> ${de('hundertfünfundzwanzig')}</li>
<li><b>300</b> ${de('dreihundert')}</li>
<li><b>1000</b> ${de('tausend')}</li>
</ul>
<h2>Koliko si star?</h2>
<ul>
${DS('Wie alt bist du?','Koliko si star?')}
${DS('Ich bin fünfzehn Jahre alt.','Stara sem petnajst let.')}
</ul>
<h2>Telefon in naslov</h2>
<ul>
${DS('Wie ist deine Telefonnummer?','Katera je tvoja telefonska številka?')}
${DS('Null, sechs, vier, eins, zwei, drei …','Nič, šest, štiri, ena, dve, tri …')}
${DS('Wie ist Ihre Adresse?','Kakšen je vaš naslov?')}
${DS('Gartenstraße zwölf, Graz.','Gartenstraße 12, Graz.')}
</ul>
<p>Telefonsko številko povemo po eno število naenkrat. V naslovu je najprej ulica, potem hišna številka.</p>`,
besede:[['null','nič (0)'],['eins','ena (1)'],['zwei','dve (2)'],['drei','tri (3)'],['vier','štiri (4)'],['fünf','pet (5)'],['sechs','šest (6)'],['sieben','sedem (7)'],['acht','osem (8)'],['neun','devet (9)'],['zehn','deset (10)'],['elf','enajst (11)'],['zwölf','dvanajst (12)'],['zwanzig','dvajset (20)'],['hundert','sto (100)'],['tausend','tisoč (1000)'],
 ['die Zahl','število','die Zahlen','🔢'],['das Jahr','leto','die Jahre','📅'],['die Telefonnummer','telefonska številka','die Telefonnummern','📞'],['die Adresse','naslov','die Adressen','✉️'],['die Straße','ulica, cesta','die Straßen','🛣️'],['die Hausnummer','hišna številka','die Hausnummern','🏠']],
stavki:[['Ich bin fünfzehn Jahre alt.','Stara sem petnajst let.'],['Wie alt bist du?','Koliko si star?'],['Wie ist Ihre Adresse?','Kakšen je vaš naslov?']],
sh:['0–12 se naučiš na pamet: ⟦null, eins, zwei, drei …⟧','13–19: število in ⟦zehn⟧, na primer ⟦dreizehn⟧.','Od 21 naprej: najprej enice, potem desetice: ⟦einundzwanzig⟧.','Telefonsko številko povemo po eno število naenkrat.'],
re:[['Povej po nemško: 7','sieben',['7']],['Povej po nemško: 12','zwölf',['12']],['Povej po nemško: 16','sechzehn',['16']],['Povej po nemško: 21','einundzwanzig',['21']],['Vprašaj: Koliko si star?','Wie alt bist du'],['Vprašaj: Kakšen je vaš naslov?','Wie ist Ihre Adresse']]},

{id:'mnozina',t:'2 Name, Adresse, Beruf: Mi, vi, oni in vprašanja da/ne',s:'wir, ihr, sie · Kommst du aus …?',body:`
<p>Najprej poslušaj, kako se glagol spremeni pri mi, vi in oni. Nato spoznaš vprašanja, na katera odgovorimo z da ali ne.</p>
<h2>Glagol v množini</h2>
<ul>
${GL('ich','komme','jaz pridem')}
${GL('du','kommst','ti prideš')}
${GL('er, sie','kommt','on, ona pride')}
${GL('wir','kommen','mi pridemo (končnica -en)')}
${GL('ihr','kommt','vi pridete (končnica -t)')}
${GL('sie, Sie','kommen','oni pridejo, vi pridete (končnica -en)')}
</ul>
<p>${de('sein')} v množini: ${de('wir sind, ihr seid, sie sind')}.</p>
<h2>Vprašanja da/ne: glagol je na 1. mestu</h2>
<ul>
${DS('Kommst du aus Slowenien?','Ali prihajaš iz Slovenije?')}
${DS('Ja, ich komme aus Slowenien.','Da, prihajam iz Slovenije.')}
${DS('Wohnen Sie in Wien?','Ali živite na Dunaju?')}
${DS('Nein, ich wohne in Graz.','Ne, živim v Gradcu.')}
${DS('Magst du Pizza?','Ali imaš rad pico?')}
${DS('Sprechen Sie Englisch?','Ali govorite angleško?')}
</ul>
<p>Pri vprašanju z ${de('wo, was, woher')} je glagol na 2. mestu: ${de('Woher <b>kommst</b> du?')} Pri vprašanju da/ne je glagol na 1. mestu: ${de('<b>Kommst</b> du aus Slowenien?')}</p>
<p>Pri vprašanju da/ne glas na koncu gre gor.</p>`,
besede:[['wir','mi'],['ihr','vi (več prijateljev)'],['sie','oni, one'],['sprechen','govoriti'],['oder','ali'],['Deutsch','nemščina'],['Englisch','angleščina'],['Slowenisch','slovenščina'],
 ['die Frage','vprašanje','die Fragen','❓'],['die Antwort','odgovor','die Antworten','💬'],['die Sprache','jezik','die Sprachen','🗣️']],
stavki:[['Kommst du aus Slowenien?','Ali prihajaš iz Slovenije?'],['Wir wohnen in Wien.','Živimo na Dunaju.'],['Sprechen Sie Englisch?','Ali govorite angleško?'],['Ihr seid Schüler.','Vi ste učenci.']],
sh:['Množina: ⟦wir kommen, ihr kommt, sie kommen⟧.','⟦sein⟧: ⟦wir sind, ihr seid, sie sind⟧.','Vprašanje da/ne: glagol na 1. mestu, na primer ⟦Kommst du aus Slowenien?⟧'],
re:[['Vprašaj: Ali prihajaš iz Slovenije?','Kommst du aus Slowenien'],['Povej: Živimo v Ljubljani.','Wir wohnen in Ljubljana'],['Vprašaj gospo: Ali govorite angleško?','Sprechen Sie Englisch'],['Odgovori: Da, rada imam pico.','Ja ich mag Pizza']]}
],
vprasanja:{
izgovorjava:[
['Kako se prebere ⟦ei⟧ v besedi ⟦drei⟧?','aj','ei','e','i'],
['Kako se prebere ⟦ie⟧ v besedi ⟦vier⟧?','dolgi i','ie','je','aj'],
['Kako se prebere ⟦sch⟧ v besedi ⟦Schule⟧?','š','sh','sč','s'],
['Kako se prebere ⟦z⟧ v besedi ⟦zehn⟧?','c','z','s','ž'],
['Kako se prebere ⟦w⟧ v besedi ⟦Wasser⟧?','v','u','f','dv'],
['Kako se prebere ⟦v⟧ v besedi ⟦Vater⟧?','f','v','u','b'],
['Kako se prebere ⟦eu⟧ v besedi ⟦neun⟧?','oj','eu','ej','u'],
['Katere besede se v nemščini pišejo z veliko začetnico?','samostalniki','glagoli','vse besede','nobene']],
pozdravi:[
['Kaj pomeni ⟦Guten Abend⟧?','Dober večer','Dobro jutro','Lahko noč','Dober dan'],
['Kako vprašaš učiteljico za ime?','⟦Wie heißen Sie?⟧','⟦Wie heißt du?⟧','⟦Wer bist du?⟧','⟦Wo wohnen Sie?⟧'],
['Dopolni: ⟦Ich komme … Slowenien.⟧','⟦aus⟧','⟦in⟧','⟦wo⟧','⟦woher⟧'],
['Dopolni: ⟦Ich wohne … Graz.⟧','⟦in⟧','⟦aus⟧','⟦wo⟧','⟦woher⟧'],
['Kaj pomeni ⟦Woher kommst du?⟧','Od kod prihajaš?','Kje živiš?','Kako si?','Kako ti je ime?'],
['Kdaj rečeš ⟦Gute Nacht⟧?','Pred spanjem','Zjutraj','Ob kosilu','Ko prideš v šolo'],
['Kaj pomeni ⟦Angenehm⟧?','Me veseli','Nasvidenje','Hvala','Dobrodošli']],
mogen:[
['Dopolni: ⟦Ich … Pizza.⟧','⟦mag⟧','⟦magst⟧','⟦mögen⟧','⟦bin⟧'],
['Dopolni: ⟦Was … du?⟧','⟦magst⟧','⟦mag⟧','⟦mögen⟧','⟦bist⟧'],
['Dopolni: ⟦Du … Schülerin.⟧','⟦bist⟧','⟦bin⟧','⟦ist⟧','⟦sind⟧'],
['Dopolni: ⟦Er … aus Österreich.⟧','⟦kommt⟧','⟦komme⟧','⟦kommst⟧','⟦kommen⟧'],
['Kateri stavek je pravilen?','⟦Woher kommst du?⟧','⟦Woher du kommst?⟧','⟦Du woher kommst?⟧','⟦Kommst woher du?⟧'],
['Kaj pomeni ⟦Ich lerne Deutsch⟧?','Učim se nemščino.','Govorim nemško.','Živim v Nemčiji.','Rada imam Nemčijo.'],
['Kaj pomeni ⟦aber⟧?','ampak','in','ali','tudi']],
abeceda:[
['Kako se imenuje črka ⟦J⟧?','jot','je','ji','ja'],
['Kako se imenuje črka ⟦V⟧?','fau','ve','vi','u'],
['Kako se imenuje črka ⟦Z⟧?','cet','ze','zi','set'],
['Kaj pomeni ⟦Wie schreibt man das?⟧','Kako se to piše?','Kako ti je ime?','Kaj je to?','Kako se to reče?'],
['Kaj je ⟦der Familienname⟧?','priimek','ime','družina','naslov'],
['Kaj rečeš, ko nekoga prosiš, naj črkuje?','⟦Buchstabieren Sie bitte.⟧','⟦Entschuldigung.⟧','⟦Moment, bitte.⟧','⟦Vielen Dank.⟧']],
poklici:[
['Kako vprašaš odraslega, kako je?','⟦Wie geht es Ihnen?⟧','⟦Wie geht’s?⟧','⟦Wie heißt du?⟧','⟦Wo wohnen Sie?⟧'],
['Kaj je najboljši odgovor?','⟦Fantastisch!⟧','⟦Es geht.⟧','⟦So lala.⟧','⟦Gut.⟧'],
['Ženska oblika od ⟦der Lehrer⟧ je:','⟦die Lehrerin⟧','⟦die Lehrer⟧','⟦die Lehrerine⟧','⟦das Lehrer⟧'],
['Kateri stavek je pravilen?','⟦Ich bin Schülerin.⟧','⟦Ich bin die Schülerin.⟧','⟦Ich Schülerin bin.⟧','⟦Bin ich Schülerin.⟧'],
['Kaj pomeni ⟦Was sind Sie von Beruf?⟧','Kaj ste po poklicu?','Kje delate?','Od kod ste?','Kako ste?'],
['Dopolni: ⟦Er … als Busfahrer.⟧','⟦arbeitet⟧','⟦arbeite⟧','⟦arbeitest⟧','⟦arbeiten⟧']],
stevila:[
['Kako se reče 13?','⟦dreizehn⟧','⟦dreißig⟧','⟦drei⟧','⟦zwölf⟧'],
['Kako se reče 30?','⟦dreißig⟧','⟦dreizehn⟧','⟦zwanzig⟧','⟦drei⟧'],
['Kaj pomeni ⟦siebzehn⟧?','17','70','7','16'],
['Kaj pomeni ⟦einundzwanzig⟧?','21','12','20','11'],
['Kateri zapis je pravilen za 16?','⟦sechzehn⟧','⟦sechszehn⟧','⟦sechzig⟧','⟦sechs⟧'],
['Kaj pomeni ⟦fünfundvierzig⟧?','45','54','40','15'],
['Kaj pomeni ⟦tausend⟧?','1000','100','10','10 000'],
['Kako vprašaš za naslov?','⟦Wie ist Ihre Adresse?⟧','⟦Wie alt sind Sie?⟧','⟦Wie heißen Sie?⟧','⟦Woher kommen Sie?⟧']],
mnozina:[
['Dopolni: ⟦Wir … aus Slowenien.⟧','⟦kommen⟧','⟦kommt⟧','⟦komme⟧','⟦kommst⟧'],
['Dopolni: ⟦Ihr … in Wien.⟧','⟦wohnt⟧','⟦wohnen⟧','⟦wohne⟧','⟦wohnst⟧'],
['Dopolni: ⟦Ihr … Schüler.⟧','⟦seid⟧','⟦sind⟧','⟦seit⟧','⟦ist⟧'],
['Katero je vprašanje da/ne?','⟦Kommst du aus Graz?⟧','⟦Woher kommst du?⟧','⟦Wo wohnst du?⟧','⟦Was magst du?⟧'],
['Kje je glagol v vprašanju da/ne?','na 1. mestu','na 2. mestu','na koncu','ga ni'],
['Kaj pomeni ⟦Sprechen Sie Englisch?⟧','Ali govorite angleško?','Ste iz Anglije?','Se učite angleško?','Imate radi Anglijo?']]
}
});
}
