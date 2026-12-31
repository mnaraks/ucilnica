// Predmet: Zgodovina (iz zapiskov v zvezku, 17 strani).
{
const IK = {
zgodovina:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f6ecd2"/><rect x="14" y="8" width="36" height="28" fill="#fffaf0" stroke="#b88a4a"/><rect x="10" y="6" width="6" height="32" rx="3" fill="#b88a4a"/><rect x="48" y="6" width="6" height="32" rx="3" fill="#b88a4a"/><path d="M20 15h24M20 21h24M20 27h16" stroke="#7a6a50" stroke-width="2"/></svg>`,
prazgodovina:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#cfe6f5"/><path d="M0 44V22Q18 4 34 10T64 18v26z" fill="#8a7458"/><path d="M18 44Q20 26 32 26T46 44z" fill="#3a2c20"/><path d="M32 41q-6-4-2-10q1 4 3 2q-1-4 2-7q2 6 3 9q1 4-6 6z" fill="#f08a2c"/></svg>`,
civilizacije:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f4e3b2"/><circle cx="50" cy="11" r="6" fill="#f5b32b"/><path d="M8 38L26 12L44 38z" fill="#d9a85a"/><path d="M26 12L44 38H30z" fill="#bf8c43"/><path d="M0 38h64v6H0z" fill="#4a90c8"/></svg>`,
grcija:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#cfe6f5"/><path d="M12 15L32 6L52 15z" fill="#fff" stroke="#8aa0b8"/><rect x="12" y="15" width="40" height="3" fill="#e8eef5"/><g fill="#fff" stroke="#8aa0b8"><rect x="15" y="18" width="5" height="16"/><rect x="25" y="18" width="5" height="16"/><rect x="34" y="18" width="5" height="16"/><rect x="44" y="18" width="5" height="16"/></g><rect x="10" y="34" width="44" height="4" fill="#e8eef5" stroke="#8aa0b8"/></svg>`,
kultura:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f7dccb"/><path d="M26 6h12v4q8 4 8 14q0 10-8 14H26q-8-4-8-14q0-10 8-14z" fill="#c8562e"/><path d="M20 20h24v6H20z" fill="#1d1d1d"/><path d="M26 6h12v4H26z" fill="#1d1d1d"/></svg>`,
rim:`<svg viewBox="0 0 64 44"><rect width="64" height="44" fill="#f5e6d6"/><rect x="6" y="12" width="52" height="28" fill="#d9b48a"/><g fill="#7a4e2a"><path d="M10 40V26a4 4 0 0 1 8 0v14z"/><path d="M24 40V26a4 4 0 0 1 8 0v14z"/><path d="M38 40V26a4 4 0 0 1 8 0v14z"/><path d="M52 40V26a3 3 0 0 1 4 0v14z"/><rect x="10" y="15" width="6" height="6" rx="3"/><rect x="24" y="15" width="6" height="6" rx="3"/><rect x="38" y="15" width="6" height="6" rx="3"/></g></svg>`};

const VIRI = [
['Materialni','v muzejih',`<svg viewBox="0 0 120 90"><path d="M50 14h20v6q14 8 14 28q0 22-14 30H50q-14-8-14-30q0-20 14-28z" fill="#c8562e"/><path d="M38 44h44v8H38z" fill="#1d1d1d"/><path d="M50 14h20v5H50z" fill="#1d1d1d"/></svg>`],
['Pisni','v arhivih',`<svg viewBox="0 0 120 90"><rect x="30" y="18" width="60" height="54" fill="#fffaf0" stroke="#b88a4a" stroke-width="2"/><rect x="24" y="14" width="10" height="62" rx="5" fill="#b88a4a"/><rect x="86" y="14" width="10" height="62" rx="5" fill="#b88a4a"/><path d="M40 32h40M40 42h40M40 52h28" stroke="#7a6a50" stroke-width="3"/></svg>`],
['Ustni','miti, legende',`<svg viewBox="0 0 120 90"><path d="M22 18h76a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H52l-16 14v-14H22a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff" stroke="#4a6a8a" stroke-width="2"/><circle cx="44" cy="41" r="5" fill="#4a6a8a"/><circle cx="60" cy="41" r="5" fill="#4a6a8a"/><circle cx="76" cy="41" r="5" fill="#4a6a8a"/></svg>`],
['Avdio-vizualni','od 20. stoletja',`<svg viewBox="0 0 120 90"><rect x="18" y="20" width="84" height="52" rx="6" fill="#2f3d4f"/><rect x="28" y="28" width="64" height="24" rx="4" fill="#e8eef5"/><circle cx="44" cy="40" r="7" fill="#2f3d4f"/><circle cx="76" cy="40" r="7" fill="#2f3d4f"/><path d="M36 72l6-12h36l6 12" fill="#4a5a6e"/></svg>`]];

const PREJ = `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#cfe6f5"/><rect y="70" width="160" height="30" fill="#8fbf6a"/><path d="M30 72L50 36L70 72z" fill="#b08a5a"/><path d="M44 72L50 58L56 72z" fill="#5a3e22"/><path d="M100 72q-6-6-2-14q2 6 4 3q-1-6 3-10q3 9 4 13q1 6-9 8z" fill="#f08a2c"/><circle cx="130" cy="58" r="10" fill="#3e7a3a"/><rect x="128" y="64" width="4" height="10" fill="#6a4a2a"/></svg>`;
const POTEM = `<svg viewBox="0 0 160 100"><rect width="160" height="100" fill="#cfe6f5"/><rect y="62" width="160" height="38" fill="#d9c65a"/><path d="M0 100L60 62H80L40 100zM60 100L90 62h14L90 100z" fill="#a9b84a"/><g fill="#c78a4a"><rect x="98" y="44" width="22" height="18"/><rect x="126" y="48" width="18" height="14"/></g><g fill="#8a4a2a"><path d="M95 46l14-12 14 12z"/><path d="M123 50l12-10 12 10z"/></g><g fill="#fff"><circle cx="20" cy="74" r="4"/><circle cx="30" cy="78" r="4"/></g></svg>`;

const NIL = `<svg viewBox="0 0 400 190"><rect width="400" height="190" fill="#f6e7b8"/><circle cx="345" cy="38" r="20" fill="#f5b32b"/><path d="M40 120L110 30L180 120z" fill="#d9a85a"/><path d="M110 30L180 120H128z" fill="#bf8c43"/><path d="M160 120L200 70L240 120z" fill="#d9a85a"/><path d="M0 132h400v58H0z" fill="#7fb24a"/><path d="M0 150Q100 138 200 152T400 148v20Q300 172 200 168T0 170z" fill="#3f86c6"/><g stroke="#6a4a2a" stroke-width="4"><path d="M300 150V100"/><path d="M276 92L340 118"/></g><path d="M338 118v14" stroke="#6a4a2a" stroke-width="2"/><rect x="332" y="130" width="12" height="8" fill="#8a5a2a"/><rect x="270" y="88" width="14" height="10" fill="#555"/><text x="300" y="186" fill="#1d3a5a" font-size="14" font-weight="700" text-anchor="middle" font-family="Lexend">šaduf</text><text x="120" y="184" fill="#fff" font-size="14" font-weight="700" text-anchor="middle" font-family="Lexend">reka Nil</text></svg>`;

U.predmet({
id:'zgodovina', naslov:'Zgodovina',
opis:'Od zgodovinskih virov in prazgodovine do antične Grčije in Rima.',
ikona: IK.civilizacije, ikone: IK, preizkus:14,
vrstni:{
// [kaj razvrščamo, [pravilni vrstni red]]
prazgodovina:['dobe, od najstarejše', ['Starejša kamena doba','Srednja kamena doba','Mlajša kamena doba','Bakrena doba','Bronasta doba','Železna doba']],
civilizacije:['razvoj pisave', ['Slikovna pisava (hieroglifi)','Zlogovna klinopisna pisava','Abeceda (črkopis)']],
grcija:['bitke grško-perzijskih vojn', ['Maraton','Termopile','Salamina']],
kultura:['dogodke po času', ['Prve olimpijske igre','Filip II. si podredi Grčijo','Aleksander pride do reke Ind','Helenizem']],
rim:['oblike vladanja v Rimu', ['Kraljevina','Republika','Cesarstvo']]
},

slovar:[
// [začetek besede za prepoznavo, pojem, kratka razlaga]
['zgodovina','Zgodovina','Veda o preteklosti ljudi.'],
['zgodba','Zgodba','Pripoved, ki ni nujno resnična.'],
['humanistič','Humanistična veda','Veda, ki proučuje človeka, njegovo mišljenje in ustvarjanje.'],
['družboslov','Družboslovna veda','Veda, ki proučuje družbo, torej ljudi, ki živijo skupaj.'],
['materialni','Materialni viri','Predmeti iz preteklosti, na primer orodje, posoda ali nakit.'],
['pisni','Pisni viri','Vse, kar je bilo zapisano, na primer listine, pisma in kronike.'],
['ustni','Ustni viri','Zgodbe, ki so si jih ljudje pripovedovali iz roda v rod.'],
['avdio','Avdio-vizualni viri','Zvočni posnetki, fotografije in filmi.'],
['primarni','Primarni vir','Vir iz časa dogodka, na primer pričevanje očividca.'],
['sekundarni','Sekundarni vir','Vir, ki je napisan kasneje, na podlagi drugih virov.'],
['kritična','Kritična presoja virov','Preverjanje, ali je vir resničen in natančen.'],
['ponaredek','Ponaredek','Kopija, ki se izdaja za original.'],
['kamen','Kamena doba','Obdobje, ko so ljudje orodje delali iz kamna.'],
['kovinsk','Kovinske dobe','Obdobja, ko so ljudje začeli uporabljati baker, bron in železo.'],
['nomad','Nomadi','Ljudje brez stalnega doma, ki se selijo za hrano.'],
['bližnj','Bližnji vzhod','Območje v zahodni Aziji, na primer današnji Irak, Sirija in Izrael.'],
['divje bab','Divje babe','Jama v Sloveniji, kjer so našli zelo staro piščal.'],
['kolišč','Koliščarji','Ljudje, ki so živeli v hišah na kolih na Ljubljanskem barju.'],
['gradišč','Gradišče','Naselje na griču, obdano z obzidjem.'],
['kelt','Kelti – Noriki','Ljudstvo, ki je pri nas ustanovilo Noriško kraljestvo.'],
['uradnik','Uradnik','Človek, ki za vladarja vodi in zapisuje delo.'],
['držav','Država','Ozemlje z ljudmi, ki jim vlada ista oblast.'],
['šaduf','Šaduf','Drog z vedrom za zajemanje vode iz reke.'],
['plemstv','Plemstvo','Najbolj ugledni in bogati ljudje v družbi.'],
['meščan','Meščanstvo','Obrtniki in trgovci, ki živijo v mestih.'],
['suž','Suženj','Človek, ki ni svoboden in je last gospodarja.'],
['zigurat','Zigurat','Stopničasta stavba, tempelj v Mezopotamiji.'],
['kolo','Kolo','Ena najpomembnejših iznajdb. Olajša prevoz in delo.'],
['ep o gilgam','Ep o Gilgamešu','Ena najstarejših zgodb na svetu, o kralju Gilgamešu.'],
['hamurabi','Hamurabijev zakonik','Zbirka zakonov babilonskega kralja Hamurabija.'],
['politeiz','Politeizem','Vera v več bogov.'],
['monoteiz','Monoteizem','Vera v enega boga.'],
['atene','Atene','Glavno mesto antične in današnje Grčije.'],
['monarh','Monarhija','Država, ki ji vlada kralj ali kraljica.'],
['aristokrac','Aristokracija','Oblast plemičev.'],
['oligarh','Oligarhija','Oblast majhne skupine bogatih ljudi.'],
['tiran','Tiranija','Oblast enega človeka, ki vlada s silo.'],
['demokrac','Demokracija','Oblast ljudstva. Ljudje sami odločajo.'],
['svet petstotih','Svet petstotih','500 Atencev, ki so pripravljali zakone.'],
['ljudska skup','Ljudska skupščina','Zbor vseh državljanov Aten, ki je sprejemal zakone.'],
['črepinj','Črepinjska sodba','Glasovanje s črepinjami za izgon politika iz Aten.'],
['zevs','Zevs','Najvišji grški bog.'],
['dioniz','Dioniz','Grški bog vina in veselja.'],
['sapfo','Sapfo','Grška pesnica z otoka Lezbos.'],
['filip','Filip II.','Makedonski kralj, oče Aleksandra Velikega.'],
['ind','Ind','Velika reka v današnjem Pakistanu.'],
['aleksandrij','Aleksandrija','Mesto v Egiptu, ki ga je ustanovil Aleksander Veliki.'],
['heleniz','Helenizem','Čas, ko se je grška kultura razširila po vsem takrat znanem svetu.'],
['volkulj','Volkulja','Samica volka.'],
['vsaka štiri','Vsaka štiri leta','Olimpijske igre so bile na vsaka štiri leta. Temu obdobju rečemo olimpijada.'],
['prvi kralj','Prvi kralj','Po legendi je bil prvi rimski kralj Romul.']
],

casovniTrak:[
['Prazgodovina','2,4 milijona let pr. n. št.','Ljudje so nomadi in izdelujejo kamnita orodja.','prazgodovina'],
['Neolitska revolucija','okoli 8000 pr. n. št.','Ljudje začnejo obdelovati polja in živijo v naseljih.','prazgodovina'],
['Prve civilizacije','okoli 3000 pr. n. št.','Ob Nilu zrastejo piramide, nastane pisava.','civilizacije'],
['Antična Grčija','490–480 pr. n. št.','Grki pri Maratonu in Salamini premagajo Perzijce.','grcija'],
['Aleksander Veliki','336 pr. n. št.','Aleksander osvaja vse do reke Ind.','kultura'],
['Rim','753 pr. n. št. – 476 n. št.','Od Romula do konca cesarstva.','rim']],

poglavja:[
{id:'zgodovina',t:'Kaj je zgodovina?',s:'Viri, mit in zgodovina, raziskovanje',body:`
<h2>Zakaj je pomembna zgodovina?</h2>
<ul><li>Zgodovina preučuje <span class="k">človeka</span>: njegovo življenje, ustvarjanje, delovanje in mišljenje.</li>
<li>Je <span class="k">humanistična</span> in <span class="k">družboslovna</span> veda.</li></ul>
<h2>Med mitom in zgodovino</h2>
<ul><li><span class="k">Zgodovina</span> je stroga znanost. Opira se na dokaze.</li>
<li><span class="k">Zgodba</span> so bajke, pripovedke in miti. Prenaša se ustno in se zato popači. Zgodba je lahko tudi film.</li></ul>
<h2>Zgodovinski viri</h2>
<p>Viri so vse sledi človekovega delovanja in življenja v preteklosti.</p>
${U.tiles(VIRI.map(v=>[v[0],v[1],v[2]]))}
<ul><li><span class="k">Materialni (tvarni)</span> viri: raziskuje jih <b>arheolog</b>, hranijo jih v <b>muzejih</b>.</li>
<li><span class="k">Pisni</span> viri: nastanejo s pisavo (listine, matične knjige, spomini, kronike). Hranijo jih v <b>arhivih</b>.</li>
<li><span class="k">Ustni</span> viri: izročilo s kančkom resnice (miti, bajke, pripovedke, legende, anekdote).</li>
<li><span class="k">Avdio-vizualni</span> viri: od 20. stoletja (trakovi, kasete, filmi, videoposnetki, zgoščenke).</li>
<li><span class="k">Primarni</span> viri so pričevanja očividcev. <span class="k">Sekundarni</span> so napisani na podlagi ohranjenih poročil.</li></ul>
<h2>Raziskovanje zgodovine</h2>
<ul><li><span class="k">Kritična presoja virov</span>: zgodovinar preveri, ali je avtor zapisal resnična dejstva.</li>
<li>Pri razlagi upošteva, v kakšnih razmerah je zgodovinar živel.</li>
<li>Vsaka generacija zgodovino razlaga na novo.</li>
<li><span class="k">Ponaredek</span> je kopija originala.</li></ul>`,
sh:['Zgodovina preučuje človeka v preteklosti.','Viri: materialni (muzej), pisni (arhiv), ustni, avdio-vizualni.','Primarni = očividci, sekundarni = iz poročil.'],
re:[['Kje hranijo materialne vire?','V muzejih.'],['Kdo raziskuje materialne vire?','Arheolog.'],['Kaj je primarni vir?','Pričevanje očividca dogodka.']]},

{id:'prazgodovina',t:'Prazgodovina',s:'Kamene in kovinske dobe, prazgodovina pri nas',body:`
<h2>Pojav in razvoj človeka</h2>
<p>Prazgodovino delimo na <span class="k">kamene</span> in <span class="k">kovinske dobe</span>.</p>
${U.bars([['Starejša kamena','2,4 mio – 10.000 let pr. n. št.','#7c8a5a'],['Srednja kamena','10.000 – 8000 pr. n. št.','#6f9b4e',80],['Mlajša kamena','9./8. – 6. tis. pr. n. št.','#5bb04a',66],['Bakrena','6. – 4. tis. pr. n. št.','#c0603a',55],['Bronasta','4. – 2. tis. pr. n. št.','#a8761a',46],['Železna','od 2. tis. pr. n. št.','#5d6378',38]])}
<h2>Življenje v prazgodovini</h2>
<ul><li><span class="k">Nomadi</span>: ljudje se stalno selijo.</li>
<li>Bivališča: jame, drevesne krošnje, šotori, skalni previsi.</li>
<li>Hrana: lov, ribolov, nabiralništvo.</li>
<li>Orodje in orožje iz <b>kamna</b>.</li>
<li>Ogenj daje svetlobo, toploto in kuha hrano.</li></ul>
<h2>Neolitska revolucija</h2>
<p>Okoli <b>8000 pr. n. št.</b> na <span class="k">Bližnjem vzhodu</span>.</p>
${U.prejPotem(['prej: nomadi',PREJ],['potem: stalna naselja, polja, živali',POTEM])}
<ul><li>poljedelstvo in živinoreja</li><li>stalna naselja</li><li>obrtništvo</li><li>zasebna lastnina</li></ul>
<h2>Prazgodovina pri nas</h2>
<ul><li>Kamene dobe: pokrajina je pokrita s <b>snegom in ledom</b>, ljudi je malo. Zatočišča v jamah, kjer so našli kamnita in koščena orodja.</li>
<li><span class="k">Divje babe</span>: tu so odkrili <b>piščal</b>.</li>
<li>Bakrena doba: <span class="k">koliščarji</span> na Ljubljanskem barju. <b>Drevaki</b> so čolni iz enega debla. Našli so 5000 let staro <b>kolo z osjo</b>.</li>
<li>Starejša železna doba: razcvet. <span class="k">Gradišča</span> so z obzidjem obdana naselja na gričih. Talijo železovo rudo, izdelujejo nakit in <b>situle</b>.</li>
<li><span class="k">Kelti – Noriki</span> ustanovijo <b>Noriško kraljestvo</b> v 2. st. pr. n. št. V Celju je že denarno gospodarstvo.</li></ul>`,
sh:['Kamene dobe → kovinske dobe (baker, bron, železo).','Neolitska revolucija: polja, živali, stalna naselja.','Pri nas: Divje babe (piščal), koliščarji, gradišča, Noriki.'],
re:[['Kaj so odkrili v Divjih babah?','Piščal.'],['Kdo so bili koliščarji?','Ljudje bakrene dobe na Ljubljanskem barju.'],['Kaj prinese neolitska revolucija?','Poljedelstvo, živinorejo in stalna naselja.']]},

{id:'civilizacije',t:'Prve visoke civilizacije',s:'Egipt, Mezopotamija, pisava, Hamurabi',body:`
<h2>Zakaj ob rekah?</h2>
<div class="fig">${NIL}</div>
<ul><li>Ob rekah so <b>ugodne razmere za kmetijstvo</b>.</li>
<li>Vodo lahko speljejo tudi na manj rodovitna polja (namakanje).</li>
<li>Kanali, nasipi in jezovi zahtevajo načrtno delo in dobro vodenje.</li>
<li>To delo vodijo <span class="k">uradniki</span> za vladarja in plemstvo. Tako nastane <span class="k">država</span>.</li>
<li><span class="k">Šaduf</span> je naprava za črpanje vode.</li>
<li>Hieroglif za Nil je bil tudi <b>simbol življenja</b>.</li></ul>
<h2>Družba v Egiptu</h2>
${U.pyr(['Faraon','Uradniki, svečeniki','Vojaki','Pisarji','Trgovci','Obrtniki','Kmetje','Sužnji'])}
<ul><li><span class="k">Plemstvo</span>: faraon, uradniki, svečeniki, vojaški častniki.</li>
<li><span class="k">Meščanstvo</span>: obrtniki in trgovci.</li>
<li><span class="k">Sužnji</span>: vojni ujetniki in nesvobodni.</li></ul>
<h2>Pisava</h2>
<p>S pisavo so popisovali ljudi, premoženje, davke, mite in poezijo.</p>
${U.steps(['slikovna (hieroglifi)','zlogovna klinopisna','abeceda (črkopis)'])}
<h2>Arhitektura, literatura in pravo</h2>
<ul><li>Egipt: <b>piramide</b>, templji, palače. Babilon: <span class="k">zigurati</span> (terasaste palače).</li>
<li><span class="k">Kolo</span> je najpomembnejša tehnična iznajdba.</li>
<li><span class="k">Ep o Gilgamešu</span>: kralj Gilgameš išče <b>nesmrtnost</b>. Ep opisuje tudi vesoljni potop.</li>
<li><span class="k">Hamurabijev zakonik</span>: 282 členov, <b>talionsko načelo</b> »oko za oko, zob za zob«. Danes je v muzeju Louvre v Parizu.</li></ul>
<h2>Astronomija in vera</h2>
<ul><li>Z opazovanjem neba so določili dolžino dneva in leta. Nastali so <b>prvi koledarji</b>.</li>
<li>Nilove poplave so napovedovali po zvezdi Sirij. Poznali so 5 planetov.</li>
<li><span class="k">Politeizem</span>: vera v več bogov. Hebrejci verujejo v enega boga: <span class="k">monoteizem</span>.</li>
<li>Egipčani verjamejo v posmrtno življenje.</li>
<li>Vsakdan v Egiptu: snažnost, parfumi, hrana je kruh, pivo in čebula. Poroke že pri 12 ali 13 letih.</li></ul>`,
sh:['Civilizacije nastanejo ob rekah, ker je tam rodovitna zemlja.','Egipt: faraon na vrhu, piramide, hieroglifi.','Mezopotamija: klinopis, zigurati, Gilgameš, Hamurabi.'],
re:[['Kaj je šaduf?','Naprava za črpanje vode.'],['Kako se je razvijala pisava?','Slikovna → klinopisna → abeceda.'],['Kaj je talionsko načelo?','Oko za oko, zob za zob.']]},

{id:'grcija',t:'Antična Grčija',s:'Šparta, Atene, grško-perzijske vojne',body:`
<h2>Grčija</h2>
<ul><li>Glavno mesto: <span class="k">Atene</span>. Jezik: grški. Pisava: grška.</li>
<li>Gore: živinoreja. Nižine: poljedelstvo. Obala: pomorstvo.</li></ul>
<h2>Kolonizacija</h2>
<p>Od 8. do 6. st. pr. n. št. Grki ustanavljajo kolonije, ker jim primanjkuje <b>zemlje</b>, zaradi <b>trgovine</b> in želje po <b>dobičku</b>.</p>
<h2>Kdo vlada?</h2>
<ul><li><span class="k">Monarhija</span> (kraljevina): vlada kralj.</li>
<li><span class="k">Aristokracija</span>: vlada plemstvo.</li>
<li><span class="k">Oligarhija</span>: vlada nekaj bogatašev.</li>
<li><span class="k">Tiranija</span>: vlada en človek s silo.</li>
<li><span class="k">Demokracija</span>: vlada ljudstvo.</li></ul>
<h2>Šparta</h2>
${U.tiles([['Spartiati','plemiči, potomci Dorcev'],['Perioiki','svobodni prebivalci'],['Heloti','sužnji, prvotni prebivalci']])}
<h2>Atene</h2>
<ul><li>Svobodni Atenci z <b>volitvami</b> in <b>žrebanjem</b> izberejo <span class="k">svet petstotih</span>.</li>
<li><span class="k">Ljudska skupščina</span>: vsi državljani lahko predlagajo zakone.</li>
<li>Ne sodelujejo: <b>ženske, tujci, sužnji</b>.</li>
<li><span class="k">Črepinjska sodba</span>: ime politika napraskajo na črepinjo in glasujejo za njegov izgon.</li></ul>
<h2>Grško-perzijske vojne</h2>
<p>Perzijci zavladajo Joniji. Grki se uprejo, Atenci jim pošljejo ladje. Perzijski kralj <b>Darej I.</b> upor zaduši in se hoče Atenam maščevati.</p>
${U.bars([['490 pr. n. št.','Maraton – Grki zmagajo','#3d7bd0'],['480 pr. n. št.','Termopile – Perzijci zmagajo in požgejo Atene','#c0603a'],['480 pr. n. št.','Salamina – Grki potopijo perzijsko ladjevje','#3d7bd0']])}
<p>Grki zmagajo, ker se borijo za <b>svobodo</b>, so bolje oboroženi, imajo dobre poveljnike in poznajo svoj teren.</p>
<h2>Vsakdanje življenje</h2>
<ul><li>Ženske so večinoma doma.</li>
<li>V javne šole hodijo samo fantje. Za deklice starši najamejo <b>zasebnega učitelja</b>.</li>
<li>Nezaželene otroke v Šparti izpostavijo. Kdor otroka najde, ga lahko vzgoji ali proda.</li>
<li><span class="k">Suženj</span> ni svoboden, odvisen je od gospodarja. Najhuje je delo v rudnikih in pri mlinskih kamnih.</li></ul>`,
sh:['Šparta: spartiati, perioiki, heloti.','Atene: demokracija, ljudska skupščina, črepinjska sodba.','Maraton 490, Salamina 480 – Grki premagajo Perzijce.'],
re:[['Kdo so bili heloti?','Sužnji v Šparti.'],['Kdo ni smel odločati v Atenah?','Ženske, tujci in sužnji.'],['Kje so Grki potopili perzijsko ladjevje?','Pri Salamini.']]},

{id:'kultura',t:'Grška kultura in Aleksander',s:'Olimpijske igre, gledališče, znanost, helenizem',body:`
<h2>Olimpijske igre</h2>
<ul><li>Od <b>776 pr. n. št.</b> do 393 n. št., <span class="k">vsaka štiri leta</span> v Olimpiji na Peloponezu.</li>
<li>Posvečene so <span class="k">Zevsu</span>. So šport in romanje hkrati.</li>
<li>Tekmujejo Grki s celine in iz kolonij. Med igrami je premirje.</li>
<li>Discipline: tek, skok v daljino, met diska, met kopja, rokoborba, boks, pankration, dirka z vozovi.</li></ul>
<h2>Pesništvo in gledališče</h2>
<ul><li>Pesnica <span class="k">Sapfo</span> z otoka Lezbos je poučevala dekleta. Njene pesmi so nežne.</li>
<li>Tragedija nastane iz petja v čast boga <span class="k">Dioniza</span>.</li>
<li>Igrajo samo moški, z <b>maskami</b>. Vrsti iger: <b>tragedija</b> in <b>komedija</b>.</li></ul>
<h2>Znanost</h2>
${U.tiles([['Hipokrat','medicina'],['Herodot','»oče zgodovine«'],['Pitagora','Pitagorov izrek'],['Sokrat, Platon, Aristotel','filozofija']])}
<h2>Makedonija in Filip II.</h2>
<ul><li>Makedonija je zaostala pokrajina, z drugimi Grki ima malo stikov.</li>
<li>Kralj <span class="k">Filip II.</span> si podredi vso Grčijo.</li>
<li>Leta <b>336 pr. n. št.</b> ga umorijo na poroki hčere Kleopatre. Oblast prevzame <b>20-letni Aleksander</b>.</li></ul>
<h2>Aleksander Veliki</h2>
<ul><li>Sin Filipa II. in Olimpije Epirske.</li>
<li>Osvaja proti vzhodu in jugu, vse do reke <span class="k">Ind</span>.</li>
<li>Ustvari enega največjih imperijev. Razcvetita trgovina in promet.</li>
<li>Združi grško in vzhodno kulturo.</li></ul>
<h2>Helenizem</h2>
<ul><li>Skoraj <b>300 let</b> grška kultura prevladuje v takrat znanem svetu.</li>
<li>Grščina postane svetovni jezik.</li>
<li>Središče je <span class="k">Aleksandrija</span> v Egiptu, s knjižnico z več kot pol milijona papirusnih zvitkov.</li></ul>`,
sh:['Olimpijske igre: vsaka 4 leta, v čast Zevsu.','Hipokrat, Herodot, Pitagora, Sokrat, Platon, Aristotel.','Aleksander Veliki pride do Inda; helenizem, Aleksandrija.'],
re:[['Komu so bile posvečene olimpijske igre?','Zevsu.'],['Kdo je »oče zgodovine«?','Herodot.'],['Kaj je helenizem?','Obdobje, ko grška kultura prevladuje v svetu.']]},

{id:'rim',t:'Rim',s:'Romul in Rem, kraljevina, republika, cesarstvo',body:`
<h2>Nastanek Rima</h2>
<p>Po izročilu je bil Rim ustanovljen <span class="k">21. 4. 753 pr. n. št.</span></p>
<h2>Oblike vladanja v Rimu</h2>
${U.bars([['Kraljevina','753 – 509 pr. n. št.','#7a3b8f',32,0],['Republika','509 – 27 pr. n. št.','#c0603a',40,20],['Cesarstvo','27 pr. n. št. – 476 n. št.','#d6475e',40,60]])}
<h2>Legenda o Romulu in Remu</h2>
<ul><li>Brata dvojčka so zavrgli že kot dojenčka.</li>
<li>Našla ju je <span class="k">volkulja</span> in ju dojila.</li>
<li>Potem ju je našel pastir in ju z ženo vzgojil.</li>
<li>Ko odrasteta, ustanovita mesto Rim.</li>
<li>Romul ubije brata, ker je ta videl več ptic. Romul postane <span class="k">prvi kralj</span>.</li></ul>
<h2>Legenda o ugrabitvi Sabink</h2>
<ul><li>V Rimu je premalo žensk.</li>
<li>Romul povabi sosednje Sabince na slavje, Rimljani pa med slavjem ugrabijo njihove hčere.</li></ul>
<p class="note">Opomba: v zvezku sta bili dve letnici napačni (olimpijske igre 1776 → 776, konec cesarstva 456 → 476). Dopolnjena sta nedokončana zapisa: konec legende o Sabinkah in stavek »vsaka generacija zgodovino razlaga na novo«. Helenizem, ki je bil v zvezku zapisan dvakrat, je združen.</p>`,
sh:['Rim: ustanovljen 753 pr. n. št.','Kraljevina → republika → cesarstvo.','Romul in Rem: volkulja, Romul prvi kralj.'],
re:[['Kdaj je bil ustanovljen Rim?','21. 4. 753 pr. n. št.'],['Kdo je bil prvi rimski kralj?','Romul.'],['Katere so tri oblike vladanja v Rimu?','Kraljevina, republika, cesarstvo.']]}
],

// Vprašanja: [vprašanje, PRAVILEN odgovor, napačen, napačen, napačen]
vprasanja:{
zgodovina:[
['Kaj preučuje zgodovina?','Človeka in njegovo življenje v preteklosti','Samo vojne','Rastline in živali','Vreme'],
['Kje hranijo materialne vire?','V muzejih','V arhivih','V gledališčih','V jamah'],
['Kje hranijo pisne vire?','V arhivih','V muzejih','V jamah','V templjih'],
['Kdo raziskuje materialne vire?','Arheolog','Astronom','Pisar','Geograf'],
['Kateri vir je ustni?','Legenda','Kovanec','Listina','Videoposnetek'],
['Primarni vir je …','pričevanje očividca','današnji učbenik','ponaredek','film o dogodku'],
['Od kdaj imamo avdio-vizualne vire?','Od 20. stoletja','Od kamene dobe','Od antične Grčije','Od nastanka Rima'],
['Ponaredek je …','kopija originala','najstarejši vir','ustni vir','vrsta muzeja']],
prazgodovina:[
['Kako imenujemo ljudi, ki se stalno selijo?','Nomadi','Koliščarji','Heloti','Spartiati'],
['Kje se je začela neolitska revolucija?','Na Bližnjem vzhodu','V Grčiji','Na Ljubljanskem barju','V Rimu'],
['Kaj prinese neolitska revolucija?','Poljedelstvo in živinorejo','Pisavo','Olimpijske igre','Kovance'],
['Kaj so odkrili v Divjih babah?','Piščal','Kolo z osjo','Situlo','Zakonik'],
['Kje so živeli koliščarji?','Na Ljubljanskem barju','V Celju','V Divjih babah','V Egiptu'],
['Kaj je drevak?','Čoln iz enega debla','Hiša na drevesu','Koščeno orodje','Lesen ščit'],
['Kaj so gradišča?','Z obzidjem obdana naselja na gričih','Jame','Grobnice','Templji'],
['Katero kraljestvo so pri nas ustanovili Kelti?','Noriško','Makedonsko','Rimsko','Babilonsko']],
civilizacije:[
['Zakaj so prve civilizacije nastale ob rekah?','Ob rekah je rodovitna zemlja','Ob rekah so visoke gore','Tam ni bilo poplav','Tam je bilo veliko snega'],
['Kaj je šaduf?','Naprava za črpanje vode','Vrsta pisave','Egipčanski bog','Tempelj'],
['Kdo je na vrhu egipčanske družbe?','Faraon','Svečeniki','Pisarji','Trgovci'],
['Kateri je pravilni razvoj pisave?','Slikovna → klinopisna → abeceda','Abeceda → klinopisna → slikovna','Klinopisna → abeceda → slikovna','Abeceda → slikovna → klinopisna'],
['Kaj je zigurat?','Terasasta palača v Babilonu','Egipčanska grobnica','Grška ladja','Rimski zakon'],
['Kaj je iskal kralj Gilgameš?','Nesmrtnost','Zlato','Novo deželo','Izgubljenega brata'],
['Talionsko načelo pravi …','oko za oko, zob za zob','vsi ljudje so enaki','en bog za vse','kralj ima vedno prav'],
['Politeizem pomeni …','vero v več bogov','vero v enega boga','vladanje kralja','vrsto pisave']],
grcija:[
['Katero je bilo glavno mesto antične Grčije?','Atene','Šparta','Rim','Aleksandrija'],
['Zakaj so Grki ustanavljali kolonije?','Primanjkovalo jim je zemlje','Bežali so pred ledom','Zaradi olimpijskih iger','Ker jim je tako ukazal Rim'],
['Kdo so bili heloti?','Sužnji v Šparti','Plemiči v Šparti','Svobodni Atenci','Perzijski vojaki'],
['Demokracija pomeni …','vladanje ljudstva','vladanje kralja','vladanje bogatašev','vladanje enega s silo'],
['Kdo ni smel odločati v atenski demokraciji?','Ženske, tujci in sužnji','Vsi moški','Samo kmetje','Svečeniki'],
['Kaj je črepinjska sodba?','Glasovanje za izgon politika','Sojenje sužnjem','Igra s črepinjami','Vrsta davka'],
['Kako se je končala bitka pri Maratonu (490 pr. n. št.)?','Perzijci so bili poraženi','Grki so bili poraženi','Sklenili so mir','Atene so pogorele'],
['Kje so Grki potopili perzijsko ladjevje?','Pri Salamini','Pri Termopilah','Pri Maratonu','V Olimpiji']],
kultura:[
['Komu so bile posvečene olimpijske igre?','Zevsu','Dionizu','Faraonu','Romulu'],
['Kako pogosto so bile olimpijske igre?','Vsaka štiri leta','Vsako leto','Vsakih deset let','Samo enkrat'],
['Iz česa se je razvila grška tragedija?','Iz petja v čast boga Dioniza','Iz olimpijskih iger','Iz rimskih legend','Iz egipčanskih molitev'],
['Kdo je »oče zgodovine«?','Herodot','Hipokrat','Pitagora','Platon'],
['Kdo je bil Hipokrat?','Zdravnik','Matematik','Kralj','Pesnica'],
['Čigav sin je bil Aleksander Veliki?','Filipa II.','Dareja I.','Romula','Hamurabija'],
['Do katere reke je prišel Aleksander Veliki?','Ind','Nil','Tibera','Donava'],
['Katero mesto je bilo središče helenizma?','Aleksandrija v Egiptu','Šparta','Rim','Babilon']],
rim:[
['Kdaj je bil po izročilu ustanovljen Rim?','753 pr. n. št.','490 pr. n. št.','476 n. št.','27 pr. n. št.'],
['Kdo je bil prvi rimski kralj?','Romul','Rem','Aleksander','Filip II.'],
['Kdo je dojil Romula in Rema?','Volkulja','Medvedka','Koza','Pastirjeva žena'],
['Kakšen je pravilni vrstni red vladanja v Rimu?','Kraljevina → republika → cesarstvo','Cesarstvo → republika → kraljevina','Republika → kraljevina → cesarstvo','Kraljevina → cesarstvo → republika'],
['Kdaj se je začelo rimsko cesarstvo?','27 pr. n. št.','509 pr. n. št.','753 pr. n. št.','476 n. št.'],
['Zakaj so Rimljani ugrabili Sabinke?','V Rimu je bilo premalo žensk','Potrebovali so sužnje','Sabinke so bile kraljice','Zaradi zlata']]}
});
}
