# Učilnica

Statična spletna stran (GitHub Pages) s šolskimi predmeti za branje, poslušanje in vaje. Poudarek je na lažjem branju: branje na glas (prednost ima Microsoftov glas Petra, ki je na voljo v Microsoft Edge), velika pisava, kratki stavki.

## Zgradba
- `index.html` – lupina strani, naloži `predmeti/seznam.js` in `app.js`.
- `app.js` – skupni pogon: začetna stran Učilnice, stran predmeta, poglavje, vaje, preizkus, branje na glas, zvezdice (localStorage `ucilnica-<id>`).
- `style.css` – skupni videz (temna tema, pisava Lexend).
- `predmeti/seznam.js` – seznam predmetov (`window.PREDMETI`).
- `predmeti/<id>.js` – vsebina enega predmeta, registrira se z `U.predmet({...})`.
- `nastavitve.js` – Supabase URL in javni ključ anon (nikoli service_role).
- `racun.js` – prijava (Supabase Auth), čakalna vrsta dogodkov, usklajevanje zvezdic med napravami.
- `starsi.js` – pregled napredka za starše (`#starsi`).
- `supabase/shema.sql`, `supabase/uporabniki.sql` – baza (tabeli `profili`, `dogodki`) in varnostna pravila (RLS).
- `zagon.js` – nalaganje skript (SRI za Supabase), nastavitve branja; v `index.html` ni vrinjenih skript zaradi CSP.
- `orodja/streznik.js` – lokalni predogled na http://127.0.0.1:8765 (vrata 8080 so na tem računalniku zasedena); brez prijave: `?brezprijave`.
- `orodja/izvleci-strani.ps1` – iz skeniranega PDF-ja izvleče strani kot JPG.
- `.claude/skills/nov-predmet/` – agent za dodajanje predmeta iz PDF-ja.

## Naslovi (hash)
`#` Učilnica · `#<predmet>` · `#<predmet>/<poglavje>` · `#<predmet>/<poglavje>/vaje` · `#<predmet>/<poglavje>/kartice` · `#<predmet>/preizkus`

## Učne funkcije (smernice BDA)
Slovarček (`slovar` v predmetu → klik na ključno besedo), miselni vzorec (samodejno iz `<h2>`), kartice, ponavljanje v presledkih 1/2/4/7/14 dni (`_rep` v localStorage in iz baze), odgovarjanje z glasom (SpeechRecognition, sl-SI), »Povej s svojimi besedami« (šteje omenjene pojme iz slovarja), bralni trak z označeno besedo (onboundary), cilji poglavja, način po korakih s hitrim preverjanjem in odmorom (`ucilnica-koraki`), vaje: izbirne, drži/ne drži, poveži pare, razvrsti (`vrstni`). »Nadaljuj, kjer si ostala«: predmet, poglavje, del (po korakih) in stavek branja se shranijo v `ucilnica-zadnje` in v `profili.nastavitve.zadnje` (pavza si zapomni stavek, »Ustavi« začne znova). Nastavitve branja se shranijo v račun (`profili.nastavitve`).

## Prijava in napredek
- Supabase projekt `ehpgvmwrhxebcffdkyxj` (EU). Samostojna registracija je izklopljena; uporabnike doda starš v Supabase → Authentication → Users, nato jih poveže v tabeli `profili` (vloga `ucenec`/`stars`) in `starsi_otroci` (otrok ima lahko več staršev; predloga v `supabase/uporabniki.sql`).
- Beležijo se dogodki `odprto`, `poslusanje` (sekunde), `vaje`, `preizkus` (pravilni, vseh, napačni odgovori). Starš jih bere v `#starsi`.
- Nov predmet ne potrebuje sprememb v bazi: dogodki uporabljajo `id` predmeta in poglavja.

## Pravila
- Brez gradnje (build): navaden HTML/CSS/JS, ki ga GitHub Pages servira neposredno.
- Ne spreminjaj `id` obstoječih predmetov in poglavij: na njih je shranjen napredek (zvezdice).
- Skenov in slik zvezka ne dodajaj v repozitorij (repozitorij je javen).
- V repozitorij ne zapisuj e-naslovov ali imen uporabnikov.
- Varnost: CSP v `index.html` (ob novem zunanjem viru ga dopolni), SRI za knjižnico Supabase (ob novi različici izračunaj nov hash), brez `innerHTML` s podatki iz baze brez `esc()`.
- Branje na glas: okrajšave, ki jih glas ne zna prebrati, dodaj v `IZG` v `app.js`.
- Tuji jezik: predmet z `jezik: 'de'`, nemško besedilo z `lang="de"` ali `⟦…⟧`, besede s spolom v `besede`, stavki v `stavki` (podrobno v `.claude/skills/nov-predmet/SKILL.md`).
- Barve: v `style.css` samo prek spremenljivk barvne sheme (`:root`, `[data-svetlo]`, `[data-tema=…]`), nikoli zapečene barve za besedilo ali podlage. Po spremembi zaženi `node orodja/kontrast.js style.css` (vsi pari ≥ 4,5 : 1). Barvni trakovi z belim besedilom naj imajo kontrast ≥ 4,5.
