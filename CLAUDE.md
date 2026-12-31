# Učilnica

Statična spletna stran (GitHub Pages) s šolskimi predmeti za branje, poslušanje in vaje. Poudarek je na lažjem branju: branje na glas (prednost ima Microsoftov glas Petra, ki je na voljo v Microsoft Edge), velika pisava, kratki stavki.

## Zgradba
- `index.html` – lupina strani, naloži `predmeti/seznam.js` in `app.js`.
- `app.js` – skupni pogon: začetna stran Učilnice, stran predmeta, poglavje, vaje, preizkus, branje na glas, zvezdice (localStorage `ucilnica-<id>`).
- `style.css` – skupni videz (temna tema, pisava Lexend).
- `predmeti/seznam.js` – seznam predmetov (`window.PREDMETI`).
- `predmeti/<id>.js` – vsebina enega predmeta, registrira se z `U.predmet({...})`.
- `orodja/streznik.js` – lokalni predogled na http://127.0.0.1:8765 (vrata 8080 so na tem računalniku zasedena).
- `orodja/izvleci-strani.ps1` – iz skeniranega PDF-ja izvleče strani kot JPG.
- `.claude/skills/nov-predmet/` – agent za dodajanje predmeta iz PDF-ja.

## Naslovi (hash)
`#` Učilnica · `#<predmet>` · `#<predmet>/<poglavje>` · `#<predmet>/<poglavje>/vaje` · `#<predmet>/preizkus`

## Pravila
- Brez gradnje (build): navaden HTML/CSS/JS, ki ga GitHub Pages servira neposredno.
- Ne spreminjaj `id` obstoječih predmetov in poglavij: na njih je shranjen napredek (zvezdice).
- Skenov in slik zvezka ne dodajaj v repozitorij (repozitorij je javen).
