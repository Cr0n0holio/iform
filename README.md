# iForm

En personlig träningsapp för hemmaträning. Tryck på en muskel på kroppskartan (eller sök) och få övningar som passar den utrustning du har hemma. Logga vad du gjort med en egen anteckning och se historiken.

- Fungerar som app på iPhone/Android: öppna sidan i Safari, tryck **Dela → Lägg till på hemskärmen**.
- Fungerar utan nät efter första besöket.
- All träningslogg sparas bara på din egen telefon.
- Svenska och engelska.

## Filer
- `index.html` – appen
- `data/ovningar.js` – övningsbanken (178 övningar)
- `img/` – övningsbilder
- `sw.js` – offline-stöd (skapas med `python3 build/make_sw.py .` efter varje ändring)
- `build/curate.py` – urval och svenska texter för övningarna

## Källor
Övningsbilder och engelska instruktioner kommer från [Free Exercise DB](https://github.com/yuhonas/free-exercise-db) (Unlicense / public domain).
