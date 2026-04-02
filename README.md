# Buch Ankauf Finder

Diese Version ist absichtlich so gebaut, dass sie direkt auf GitHub Pages läuft.

## Dateien
- `index.html`
- `README.md`

## Upload zu GitHub
1. Neues Repository anlegen
2. `index.html` und `README.md` hochladen
3. In GitHub auf **Settings → Pages**
4. **Deploy from a branch**
5. `main` und `/ (root)` auswählen
6. speichern

## Was diese Version kann
- Suche per ISBN oder Titel
- echte Buchdaten über Google Books API
- direkte Anbieter-Links für:
  - momox
  - rebuy
  - Studibuch
  - Buchmaxe
  - Medifanten
  - Sellorado
  - Booklooker
  - Vinted
  - Bonavendi

## Was diese Version nicht kann
- keine echten Live-Preise direkt in der Seite
- kein serverseitiges Scraping
- keine Hintergrundabfragen gegen geschützte Anbieter-Endpunkte

Dafür bräuchtest du als nächsten Schritt ein Backend, z. B. mit Vercel Functions, Railway, Render oder einem kleinen Node-Server.
