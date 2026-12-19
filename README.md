# iForm

En personlig träningsapp för hemmaträning. Tryck på en muskel på kroppskartan (eller sök) och få övningar som passar den utrustning du har hemma. Bygg pass, kör med timer, logga vad du gjort och se historiken.

- Fungerar som app på iPhone/Android: öppna sidan i Safari, tryck **Dela → Lägg till på hemskärmen**.
- Fungerar utan nät efter första besöket.
- All träningslogg sparas bara på din egen telefon. Under Historik kan du spara en säkerhetskopia som fil.
- Svenska och engelska.

## Filer
- `index.html` – sidan som laddar allt annat
- `css/app.css` – utseendet
- `js/content.js` – texter (svenska och engelska), muskler, utrustning, färdiga pass, programmet och sökord
- `js/icons.js` – appens egna ikoner (samma linjestil överallt)
- `js/bodymap.js` – kroppskartan
- `js/app.js` – logiken: lagring, pass, timer, sök, säkerhetskopia och alla vyer
- `data/ovningar.js` – övningsbanken (186 övningar)
- `img/` – övningsbilder (foton från Free Exercise DB och egna ritade figurer)
- `sw.js` – offline-stöd, skapas av `build/make_sw.py`

## Ändra och publicera
1. Gör ändringen.
2. Kör `python3 build/make_sw.py .` så att telefoner hämtar den nya versionen.
3. Testa: `python3 -m http.server 8777 --bind 127.0.0.1` och sedan `python3 build/smoke_test.py` (klickar igenom alla knappar).
4. Skicka upp till `main`. GitHub Pages publicerar på ungefär en minut och appen laddar om sig själv.

## Byggskript
- `build/make_sw.py` – skapar `sw.js`
- `build/smoke_test.py` – snabbtest av alla knappar (kräver Playwright)
- `build/add_fem.py` – övningarna till programmet Feminin form och tydligare svenska namn
- `build/make_figs.py` – ritade figurer för övningar som saknar foto
- `build/curate.py` – det första urvalet och de svenska texterna (sparat som historik)

## Källor
Övningsbilder och engelska instruktioner kommer från [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) (Unlicense / public domain).
