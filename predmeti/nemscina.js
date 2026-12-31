// Predmet: Nemščina (drugi tuji jezik, začetek, raven A1).
// Nemško besedilo je označeno z lang="de" (v nizih z ⟦…⟧), zato ga prebere nemški glas.
// Vrstni red v poglavju: razlaga s poslušanjem → nove besede → povej po nemško → vaje.
{
const de = t => `<span lang="de">${t}</span>`;
const P_ = (crke, glas, primeri) => `<li><b lang="de">${crke}</b> se bere <b>${glas}</b>: ${de(primeri)}</li>`;
const ST = (st, beseda) => `<li><b>${st}</b> ${de(beseda)}</li>`;
const IK = {
nemscina:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e6f0dc"/><rect y="0" width="64" height="5" fill="#1d1d1d"/><rect y="5" width="64" height="5" fill="#c8302a"/><rect y="10" width="64" height="5" fill="#e8b923"/><path d="M14 18h36a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H28l-7 5v-5h-7a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5z" fill="#fff" stroke="#4a6a3a" stroke-width="1.5"/><text x="32" y="31" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-size="9" font-weight="700" fill="#2c4a1f">Hallo!</text></svg>`,
izgovorjava:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#e6f0dc"/><path d="M10 8h44a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H26l-8 7v-7h-8a5 5 0 0 1-5-5V13a5 5 0 0 1 5-5z" fill="#fff" stroke="#4a6a3a" stroke-width="1.5"/><text x="32" y="25" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-size="12" font-weight="700" fill="#2c4a1f">ä ö ü</text></svg>`,
pozdravi:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#dfeefa"/><circle cx="22" cy="24" r="10" fill="#f2c27a"/><circle cx="19" cy="22" r="1.4" fill="#3a2a1a"/><circle cx="25" cy="22" r="1.4" fill="#3a2a1a"/><path d="M18 27q4 3 8 0" stroke="#3a2a1a" stroke-width="1.4" fill="none"/><path d="M38 8h20a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H46l-5 4v-4h-3a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#fff" stroke="#4a6a8a" stroke-width="1.5"/><text x="48" y="19" text-anchor="middle" font-family="Lexend,Arial,sans-serif" font-size="7" font-weight="700" fill="#24446b">Hallo</text></svg>`,
stevila:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f6e7b8"/><g font-family="Lexend,Arial,sans-serif" font-weight="700" text-anchor="middle"><text x="16" y="30" font-size="18" fill="#2f63ad">1</text><text x="32" y="30" font-size="18" fill="#a24a28">2</text><text x="48" y="30" font-size="18" fill="#3f7d33">3</text></g></svg>`
};

U.predmet({
id:'nemscina', naslov:'Nemščina', jezik:'de',
opis:'Prvi koraki v nemščini: izgovorjava, pozdravi in števila.',
ikona: IK.nemscina, ikone: IK, preizkus:12,
vrstni:{
stevila:['števila od najmanjšega do največjega', ['zwei','fünf','neun','zwölf','zwanzig']]
},
poglavja:[
{id:'izgovorjava',t:'Kako se bere nemščina',s:'Pari črk, preglasi ä ö ü, velika začetnica',body:`
<p>Nemščina se večinoma bere tako, kot se piše. Zapomniti si moraš le nekaj pravil. Vsak primer najprej poslušaj, potem ga ponovi na glas.</p>
<h2>Dve črki, en glas</h2>
<ul>
${P_('ei','aj','nein, drei, heißen')}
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
${P_('z','c','zehn, zwei, Zahl')}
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
<p>Vsi samostalniki se v nemščini pišejo z veliko začetnico: ${de('die Schule, das Buch, der Vater')}.</p>`,
besede:[['nein','ne'],['drei','tri'],['vier','štiri'],['neun','devet'],['zehn','deset'],['sieben','sedem'],['fünf','pet'],['schön','lep, lepa'],['ich','jaz'],
 ['die Schule','šola','die Schulen','🏫'],['der Sport','šport','','⚽'],['der Vater','oče','die Väter','👨'],['die Mutter','mama','die Mütter','👩'],['das Wasser','voda','','💧'],['das Mädchen','deklica','die Mädchen','👧'],['die Straße','cesta, ulica','die Straßen','🛣️'],['das Buch','knjiga','die Bücher','📕']],
sh:['⟦ei⟧ se bere aj, ⟦ie⟧ se bere i, ⟦eu⟧ se bere oj, ⟦sch⟧ se bere š.','⟦z⟧ se bere c, ⟦v⟧ se bere f, ⟦w⟧ se bere v, ⟦ß⟧ se bere s.','Samostalniki se vedno pišejo z veliko začetnico.'],
re:[['Preberi na glas: ⟦drei⟧ (tri)','drei',['3']],['Preberi na glas: ⟦vier⟧ (štiri)','vier',['4']],['Preberi na glas: ⟦Schule⟧ (šola)','Schule'],['Preberi na glas: ⟦Wasser⟧ (voda)','Wasser']]},

{id:'pozdravi',t:'Pozdravi in predstavitev',s:'Hallo, Wie heißt du?, Woher kommst du?, du in Sie',body:`
<p>Najprej poslušaj, kako se Nemci pozdravijo in predstavijo. Vsak stavek ponovi na glas.</p>
<h2>Pozdravi</h2>
<ul>
<li>${de('Hallo!')} – Živjo!</li>
<li>${de('Guten Morgen!')} – Dobro jutro!</li>
<li>${de('Guten Tag!')} – Dober dan!</li>
<li>${de('Guten Abend!')} – Dober večer!</li>
<li>${de('Gute Nacht!')} – Lahko noč!</li>
<li>${de('Tschüss!')} – Adijo!</li>
<li>${de('Auf Wiedersehen!')} – Nasvidenje!</li>
</ul>
<p>V Avstriji slišiš tudi ${de('Grüß Gott!')} (dober dan) in ${de('Servus!')} (živjo).</p>
<h2>Kako ti je ime?</h2>
<ul>
<li>${de('Wie heißt du?')} – Kako ti je ime?</li>
<li>${de('Ich heiße Anna.')} – Ime mi je Anna.</li>
<li>${de('Ich bin Max. Und du?')} – Jaz sem Max. Pa ti?</li>
</ul>
<h2>Kako si?</h2>
<ul>
<li>${de('Wie geht es dir?')} ali ${de('Wie geht’s?')} – Kako si?</li>
<li>${de('Gut, danke!')} – Dobro, hvala!</li>
<li>${de('Es geht.')} – Gre.</li>
<li>${de('Nicht so gut.')} – Ne preveč dobro.</li>
</ul>
<h2>Od kod si in koliko si star?</h2>
<ul>
<li>${de('Woher kommst du?')} – Od kod prihajaš?</li>
<li>${de('Ich komme aus Slowenien.')} – Prihajam iz Slovenije.</li>
<li>${de('Wo wohnst du?')} – Kje živiš?</li>
<li>${de('Ich wohne in Ljubljana.')} – Živim v Ljubljani.</li>
<li>${de('Wie alt bist du?')} – Koliko si star?</li>
<li>${de('Ich bin fünfzehn Jahre alt.')} – Stara sem petnajst let.</li>
</ul>
<h2>Du ali Sie?</h2>
<p>${de('du')} rečeš prijateljem, sošolcem in družini. ${de('Sie')} rečeš odraslim, ki jih vikaš, na primer učiteljici.</p>
<ul>
<li>${de('Wie heißt du?')} – Kako ti je ime?</li>
<li>${de('Wie heißen Sie?')} – Kako vam je ime?</li>
<li>${de('Guten Tag, Frau Müller!')} – Dober dan, gospa Müller!</li>
</ul>
<h2>Glagola heißen in sein</h2>
<p>${de('heißen')} pomeni imenovati se:</p>
<ul>
<li>${de('ich heiße')} – jaz se imenujem</li>
<li>${de('du heißt')} – ti se imenuješ</li>
<li>${de('er heißt, sie heißt')} – on, ona se imenuje</li>
<li>${de('Sie heißen')} – vi se imenujete</li>
</ul>
<p>${de('sein')} pomeni biti:</p>
<ul>
<li>${de('ich bin')} – jaz sem</li>
<li>${de('du bist')} – ti si</li>
<li>${de('er ist, sie ist')} – on, ona je</li>
<li>${de('Sie sind')} – vi ste</li>
</ul>`,
besede:[['Hallo','živjo'],['Guten Morgen','dobro jutro'],['Guten Tag','dober dan'],['Guten Abend','dober večer'],['Gute Nacht','lahko noč'],['Tschüss','adijo'],['Auf Wiedersehen','nasvidenje'],['danke','hvala'],['bitte','prosim'],['ja','da'],
 ['der Name','ime','die Namen','🏷️'],['die Frau','gospa, ženska','die Frauen','👩'],['der Herr','gospod','die Herren','🎩'],['der Freund','prijatelj','die Freunde','🧑'],['die Freundin','prijateljica','die Freundinnen','👧'],['das Land','država','die Länder','🗺️']],
stavki:[['Ich heiße Anna.','Ime mi je Anna.'],['Wie heißt du?','Kako ti je ime?'],['Ich komme aus Slowenien.','Prihajam iz Slovenije.'],['Ich bin fünfzehn Jahre alt.','Stara sem petnajst let.'],['Wie geht es dir?','Kako si?'],['Wo wohnst du?','Kje živiš?']],
sh:['Pozdravi: ⟦Hallo⟧, ⟦Guten Morgen⟧, ⟦Guten Tag⟧, ⟦Tschüss⟧.','Predstavitev: ⟦Ich heiße …⟧, ⟦Ich komme aus Slowenien⟧, ⟦Ich bin fünfzehn Jahre alt⟧.','⟦du⟧ za prijatelje, ⟦Sie⟧ za odrasle, ki jih vikaš.'],
re:[['Kako pozdraviš zjutraj?','Guten Morgen'],['Kako vprašaš: Kako ti je ime?','Wie heißt du'],['Povej: Ime mi je Anna.','Ich heiße Anna'],['Povej: Prihajam iz Slovenije.','Ich komme aus Slowenien'],['Kako se posloviš od prijatelja?','Tschüss'],['Povej: Stara sem petnajst let.','Ich bin fünfzehn Jahre alt',['ich bin 15 jahre alt']]]},

{id:'stevila',t:'Števila',s:'Od 0 do 100, Wie alt bist du?',body:`
<p>Najprej poslušaj števila in jih ponovi. Nato si oglej, kako se sestavijo večja števila. Pomaga ti, ker so zelo podobna kot v slovenščini.</p>
<h2>Od 0 do 12</h2>
<ul class="stev">
${ST(0,'null')}${ST(1,'eins')}${ST(2,'zwei')}${ST(3,'drei')}${ST(4,'vier')}${ST(5,'fünf')}${ST(6,'sechs')}${ST(7,'sieben')}${ST(8,'acht')}${ST(9,'neun')}${ST(10,'zehn')}${ST(11,'elf')}${ST(12,'zwölf')}
</ul>
<p>Pazi: ${de('zwei')} (2) in ${de('drei')} (3) se slišita podobno. Po telefonu Nemci za 2 rečejo tudi ${de('zwo')}.</p>
<h2>Od 13 do 19</h2>
<p>Število in zraven ${de('zehn')}: ${de('drei')} in ${de('zehn')} je ${de('dreizehn')}, 13. Tako kot pri nas: tri-najst.</p>
<ul class="stev">
${ST(13,'dreizehn')}${ST(14,'vierzehn')}${ST(15,'fünfzehn')}${ST(16,'sechzehn')}${ST(17,'siebzehn')}${ST(18,'achtzehn')}${ST(19,'neunzehn')}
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
<h2>Koliko si star?</h2>
<ul>
<li>${de('Wie alt bist du?')} – Koliko si star?</li>
<li>${de('Ich bin fünfzehn.')} – Petnajst let imam.</li>
<li>${de('Ich bin fünfzehn Jahre alt.')} – Stara sem petnajst let.</li>
</ul>`,
besede:[['null','nič (0)'],['eins','ena (1)'],['zwei','dve (2)'],['drei','tri (3)'],['vier','štiri (4)'],['fünf','pet (5)'],['sechs','šest (6)'],['sieben','sedem (7)'],['acht','osem (8)'],['neun','devet (9)'],['zehn','deset (10)'],['elf','enajst (11)'],['zwölf','dvanajst (12)'],['zwanzig','dvajset (20)'],['hundert','sto (100)'],
 ['die Zahl','število','die Zahlen','🔢'],['das Jahr','leto','die Jahre','📅']],
stavki:[['Ich bin fünfzehn Jahre alt.','Stara sem petnajst let.'],['Wie alt bist du?','Koliko si star?']],
sh:['0–12 se naučiš na pamet: ⟦null, eins, zwei, drei …⟧','13–19: število in ⟦zehn⟧, na primer ⟦dreizehn⟧.','Od 21 naprej: najprej enice, potem desetice: ⟦einundzwanzig⟧.'],
re:[['Povej po nemško: 7','sieben',['7']],['Povej po nemško: 12','zwölf',['12']],['Povej po nemško: 16','sechzehn',['16']],['Povej po nemško: 21','einundzwanzig',['21']],['Vprašaj: Koliko si star?','Wie alt bist du']]}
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
['Kako vprašaš učiteljico za ime?','⟦Wie heißen Sie?⟧','⟦Wie heißt du?⟧','⟦Wer bist du?⟧','⟦Wie alt bist du?⟧'],
['Dopolni: ⟦Ich … Max.⟧','⟦heiße⟧','⟦heißt⟧','⟦heißen⟧','⟦bist⟧'],
['Dopolni: ⟦Du … Anna.⟧','⟦bist⟧','⟦bin⟧','⟦ist⟧','⟦sind⟧'],
['Kaj odgovoriš na ⟦Wie geht’s?⟧','⟦Gut, danke!⟧','⟦Ich heiße Max.⟧','⟦Aus Slowenien.⟧','⟦Tschüss!⟧'],
['Kaj pomeni ⟦Woher kommst du?⟧','Od kod prihajaš?','Kje živiš?','Kako si?','Koliko si star?'],
['Kdaj rečeš ⟦Gute Nacht⟧?','Pred spanjem','Zjutraj','Ob kosilu','Ko prideš v šolo']],
stevila:[
['Kako se reče 13?','⟦dreizehn⟧','⟦dreißig⟧','⟦drei⟧','⟦zwölf⟧'],
['Kako se reče 30?','⟦dreißig⟧','⟦dreizehn⟧','⟦zwanzig⟧','⟦drei⟧'],
['Kaj pomeni ⟦siebzehn⟧?','17','70','7','16'],
['Kaj pomeni ⟦einundzwanzig⟧?','21','12','20','11'],
['Kateri zapis je pravilen za 16?','⟦sechzehn⟧','⟦sechszehn⟧','⟦sechzig⟧','⟦sechs⟧'],
['Kaj pomeni ⟦fünfundvierzig⟧?','45','54','40','15'],
['Kako vprašaš, koliko je kdo star?','⟦Wie alt bist du?⟧','⟦Wie heißt du?⟧','⟦Wo wohnst du?⟧','⟦Wie geht’s?⟧']]
}
});
}
