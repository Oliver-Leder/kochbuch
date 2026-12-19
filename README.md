# Kochbuch

Statische Website mit Rezepten aus dem Trello-Board „Foodporn“, den Reis- & Gemüserezepten von REWE und Rezepten aus einem Kochbuch (Kapitel Frühstück, Sattmacher, Kleine Gerichte, Süßes & Desserts).

- `index.html`: Kochbuch-Seite und Logik
- `rewe.js`: die REWE-Rezepte mit eingebetteten Bildern
- `kern.js`: gemeinsame Daten und Hilfsfunktionen (Rezepte zusammenführen, Mengen lesen und skalieren) für Kochbuch und Wochenplan
- `rezepte.js`: die Rezepte aus Trello als Daten (Region, Tags, Zutaten, Schritte, Varianten, Notizen, Links, Bildnachweis)
- `naehrwerte.js`: Eisen und Vitamin B12 pro Person (aus den Zutaten berechnet; Nährwerte aus dem Bundeslebensmittelschlüssel 4.0 des Max Rubner-Instituts, CC BY 4.0, ergänzend USDA FoodData Central). Ohne Portionsangabe sind 2 Personen angenommen.
- `makros.js`: kcal, Eiweiß, Fett, Kohlenhydrate und Zucker pro Portion, geschätzt aus den Zutaten mit `tools/makros.py` (nach Rezeptänderungen neu laufen lassen: `python3 tools/makros.py`)
- `wochenplan.html`, `plan.js`, `plan.css`: eigene Seite für Wochenplan und Einkaufsliste. Der Button „＋ Plan & Einkauf“ auf jeder Kachel legt das Rezept in die Spalte „Offen“ und die Zutaten auf die Einkaufsliste. Auf der Seite lassen sich auch Rezepte per Suche und eigene Einträge ohne Rezept eintragen (z. B. „Brot mit gekauften Belägen“, mit Einkaufsposten). Zuordnung zu Tag und Mahlzeit per Ziehen oder Auswahlfeld, pro Tag die Summe der Nährwerte pro Portion. „Automatisch anordnen“ verteilt offene Rezepte: Süßes früh, Fettreiches mittags, Eiweißreiches abends, abends eher leichter (Regeln und Quellen stehen auf der Seite). Gespeichert wird im Browser (localStorage).
- `b12.html`: Unterseite zu Vitamin B12 mit Bedarf (Mann/Frau, 30 J.), Lebensmitteltabelle mit Quelle je Wert, Rangliste der Gerichte und Ergänzungen
- `login.js`: einfacher Login vor der Seite (Benutzer + Passwort, nur als SHA-256-Hash hinterlegt, Anmeldung bleibt im Browser gespeichert, „Abmelden“ im Footer). Hält Zufallsbesucher fern, ist aber kein echter Schutz, da das Repo öffentlich ist. `robots.txt` und `noindex` halten die Seite aus Suchmaschinen.
- `img/`: Bilder zu den Trello- und Buchrezepten (Buchrezepte: Foto aus dem Buch abfotografiert und zugeschnitten; kcal und Makros laut Buch, in `tools/makros.py` unter `BOOK` hinterlegt)
- Live: https://oliver-leder.github.io/kochbuch/

Jedes Rezept hat das Feld `region` (die Trello-Liste) als Metadatum. Über die Filter „Viel Eisen“ (ab 3,7 mg pro Portion, etwa ⅓ des Tagesbedarfs) und „Viel B12“ (ab 1 µg, ¼ des Tagesbedarfs) sowie die Sortierung nach Eisen oder B12 lassen sich passende Gerichte finden. Die Sortierung „Neu hinzugefügt“ zeigt die zuletzt aufgenommenen Rezepte zuerst; dafür hat jedes Rezept in `rezepte.js` das Feld `added` (JJJJ-MM-TT), bei neuen Rezepten bitte mit eintragen.

Deployment läuft über GitHub Pages: Jeder Push auf `main` aktualisiert die Seite.
