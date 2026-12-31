---
name: nov-predmet
description: Iz PDF-ja (skena zapiskov iz zvezka) naredi nov predmet ali dopolni obstoječi predmet v Učilnici in ga objavi na GitHub Pages. Uporabi, ko uporabnik reče "/nov-predmet", "dodaj predmet", "dodaj poglavje" ali priloži zapiske za Učilnico.
---

# Nov predmet v Učilnici

Učilnica je statična spletna stran. Vsebina mora biti **lahko berljiva in primerna za branje na glas**. Struktura projekta je opisana v `CLAUDE.md`.

## Vhod
- Pot do PDF-ja (ali slik strani) in ime predmeta. Če ime manjka, ga razberi iz zapiskov in ga potrdi z uporabnikom.
- Če predmet že obstaja (`predmeti/<id>.js`), nove zapiske **dodaj kot nova poglavja**, obstoječih ne prepisuj.

## Koraki
1. **Strani v slike.** `powershell -File orodja/izvleci-strani.ps1 -pdf "<pdf>" -out "<scratchpad>/strani"`. Slike daj v začasno mapo, nikoli v repozitorij.
2. **Preberi vse strani** (orodje Read, po 3–4 naenkrat). Zapiši si vsebino po straneh.
3. **Pregled zapiskov.** Poišči podvojeno (združi), nedokončano (dopolni samo, kadar je jasno, kaj je mišljeno), napačne letnice ali dejstva (popravi). Vse popravke in dopolnitve zberi za `<p class="note">` na koncu zadnjega poglavja.
4. **Razdeli na 4–8 poglavij** po temah iz zvezka. Vsako poglavje dobi `id` (male črke, brez šumnikov, brez presledkov).
5. **Napiši `predmeti/<id>.js`** po zgledu `predmeti/zgodovina.js`:
   - `U.predmet({ id, naslov, opis, ikona, ikone, preizkus:14, casovniTrak?, poglavja:[...], vprasanja:{...} })`
   - `poglavja[]`: `{id, t, s, body, sh, re}`. `body` je HTML z `<h2>`, `<ul><li>`, `<span class="k">` za ključne besede, `<b>`.
   - Pomočniki: `U.bars`, `U.pyr`, `U.steps`, `U.tiles`, `U.prejPotem` (glej `app.js`). Vsaj ena slika ali shema na poglavje (preprost inline SVG ali pomočnik).
   - `ikone`: inline SVG `viewBox="0 0 64 44"` za vsako poglavje, ploskovne barve, prepoznaven motiv.
   - `sh`: 3 kratke točke »Na kratko«. `re`: 3 vprašanja »Se spomniš?« z odgovorom.
   - `vprasanja[poglavje]`: 6–8 vprašanj `[vprašanje, PRAVILEN, napačen, napačen, napačen]`. Napačni odgovori naj bodo verjetni, vsi približno enako dolgi.
   - `slovar`: za VSAKO ključno besedo `<span class="k">` v poglavjih en vnos `[začetek besede z malimi črkami, Pojem, kratka razlaga v enem ali dveh preprostih stavkih]`. Začetek besede (npr. `'demokrac'`) mora ujemati vse sklone v besedilu. Iz slovarja nastanejo klikljive razlage, slovarček poglavja in kartice.
   - `vrstni` (neobvezno, priporočeno): `{ idPoglavja: ['kaj razvrščamo', [pravilni vrstni red 3–6 kratkih postavk]] }` za poglavja z zaporedjem (obdobja, koraki, postopki). Iz tega nastane vaja »Razvrsti«.
   - Vaje »Drži / ne drži« in »Poveži pare« nastanejo same iz `vprasanja` in `slovar`. Cilji »Kaj se boš naučila« in način po korakih nastanejo iz `<h2>`; po želji `cilji: [...]` v poglavju.
   - Miselni vzorec nastane sam iz `<h2>` naslovov in ključnih besed, zato naj ima vsako poglavje 3–7 `<h2>` razdelkov.
   - `re` (Se spomniš?) naj ima kratke odgovore (1–5 besed), ker jih Nala lahko pove z glasom in jih stran primerja.
   - Okrajšave, ki jih glas ne zna prebrati, dodaj v `IZG` v `app.js`.
   - `casovniTrak` samo, kadar ima predmet časovni potek (npr. zgodovina): `[ime, čas, kratko dejstvo, id poglavja]`.
6. **Dodaj vnos v `predmeti/seznam.js`**: `{ id, naslov, opis, barva }` (svetla barva ozadja kartice).
7. **Preveri lokalno**: zaženi `node orodja/streznik.js` (http://127.0.0.1:8765) v ozadju, odpri predmet, eno poglavje, vaje in preizkus; preveri, da ni napak v konzoli.
8. **Objavi**: `git add -A && git commit -m "Dodan predmet <naslov>"` in `git push`. GitHub Pages stran posodobi v 1–2 minutah.
9. Uporabniku povej: kaj je dodano (poglavja), kaj je popravljeno ali dopolnjeno, in povezavo do predmeta (`https://mnaraks.github.io/ucilnica/#<id>`).

## Pravila pisanja (lažje branje)
- Kratki, enostavni stavki. En podatek na točko. Brez dolgih odstavkov.
- Ključne besede označi s `<span class="k">`, ne z velikimi črkami.
- Brez okrajšav, ki se slabo berejo na glas, kjer se jim da izogniti (raje »pred našim štetjem« v besedilu; »pr. n. št.« je dovoljeno pri letnicah).
- Vsebina mora biti točna. Nikoli si ne izmišljuj dejstev, ki jih ni v zapiskih, razen očitnih dopolnitev, ki jih označiš v opombi.
- Nikoli ne objavi imen, ocen ali osebnih podatkov iz zvezka (npr. podpisov, risbic, imen sošolcev).

## Tuji jezik (npr. nemščina)

Predmet dobi `jezik: 'de'`. Zgled: `predmeti/nemscina.js` (učbenik Panorama A1.1, Cornelsen).

- **Vrstni red v poglavju je vedno: razlaga s poslušanjem → nove besede → povej po nemško → vaje** (kot v učbeniku: najprej osnove, potem vaje).
- Nemško besedilo v `body` označi z `<span lang="de">…</span>` (v datoteki je pomočnik `de()`), v nizih (`sh`, `re`, `vprasanja`) pa z `⟦…⟧`. Takšno besedilo prebere nemški glas (Katja), ostalo slovenski.
- `besede`: `[[nemško s členom, slovensko, množina?, emoji?], ...]`. Člen `der/die/das` določi barvo spola (modra, rdeča, zelena). Iz besed nastanejo kartice in vaje (poslušaj in izberi, kako se reče po nemško, der/die/das).
- `stavki`: `[[nemški stavek, slovenski pomen], ...]` za vajo »Sestavi stavek«.
- `re` so naloge »Povej po nemško«: `[navodilo, nemški odgovor, [dovoljene različice, npr. '7']]`. Odgovor se preveri s prepoznavanjem govora v nemščini.
- `vprasanja` naj bodo kratka; v enem krogu vaj se jih izbere 5, ostalo so vaje iz besed.
- Ne prepisuj besedil iz učbenika (avtorske pravice): uporabi iste teme in besede, primere napiši sam.
