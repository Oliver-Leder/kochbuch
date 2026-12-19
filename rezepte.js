// Rezepte aus dem Trello-Board, übertragen am 25.11.2026; dazu Rezepte aus Kochbüchern (origin "Buch", source = Buch/Kapitel/Seite), ab 19.12.2026.
// Felder: slug, name, region (Trello-Liste), also (weitere Regionen), tags, yld/yunit (Portionen; mit ystep/ymax freie Mengeneingabe, z. B. Liter),
// min (Minuten), kcal, ing (Zeilen mit '# ' = Zwischenüberschrift), steps, variants, notes, links [[Text, URL]],
// img, credit {text,url}, kind ('recipe' | 'note'), added (Datum der Aufnahme JJJJ-MM-TT, für „Neu hinzugefügt“; bei neuen Rezepten immer setzen). Platz für spätere Nährstoffe: nutr {eisen_mg: …}.
window.REZEPTE_TRELLO = [
 {
  "slug": "blumenkohlbratlinge",
  "added": "2026-11-25",
  "name": "Blumenkohlbratlinge",
  "region": "Mitteleuropa",
  "yld": 6,
  "yunit": "Bratlinge",
  "min": 13,
  "tags": [
   "Glutenfrei",
   "Schnell"
  ],
  "ing": [
   "300 g gekochter Blumenkohl",
   "50 g Kichererbsenmehl",
   "30 g Haferkleie (oder Kichererbsenmehl für eine glutenfreie Version)",
   "1 Ei",
   "65 g Reblochon (oder anderer Käse)",
   "Olivenöl zum Braten"
  ],
  "steps": [
   "Alle Zutaten außer dem Käse im Standmixer pürieren. Reblochon klein schneiden und unterheben.",
   "Je 1 gehäuften EL der Masse in eine Pfanne mit Öl geben und zu einem Bratling formen. Bei mittlerer Hitze 5–8 Minuten braten, vorsichtig wenden und die Rückseite braten. Wiederholen, bis die Masse aufgebraucht ist.",
   "Mit Salat oder einer Beilage nach Wahl servieren."
  ],
  "img": "img/blumenkohlbratlinge.jpg",
  "credit": {
   "text": "Wikimedia Commons · HarshLight · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Carrot_%26_Chickpea_Fritters.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "bohneneintopf-mit-feta",
  "added": "2026-11-25",
  "name": "Bohneneintopf mit Feta",
  "region": "Mitteleuropa",
  "yld": null,
  "min": null,
  "ing": [
   "2 rote Zwiebeln",
   "2 Knoblauchzehen",
   "100 g Petersilienwurzel",
   "150 g Karotten",
   "2 EL Olivenöl",
   "Salz",
   "600 g stückige Tomaten",
   "300 g gekochte Kidneybohnen",
   "300 g gekochte weiße Bohnen",
   "Paprikapulver edelsüß",
   "Salz und Pfeffer",
   "10 Stiele Thymian",
   "400 g Feta"
  ],
  "steps": [
   "Zwiebeln und Knoblauch würfeln. Petersilienwurzel und Karotten schälen und in kleine Würfel schneiden.",
   "Alles im Olivenöl andünsten und mit Salz würzen.",
   "Stückige Tomaten zugeben und das Gemüse weich dünsten.",
   "Kidney- und weiße Bohnen abspülen, zugeben und mit Paprikapulver, Salz und Pfeffer abschmecken.",
   "Thymianblättchen abstreifen, Feta würfeln. Eintopf mit Thymian und Feta servieren."
  ],
  "img": "img/bohneneintopf-mit-feta.jpg",
  "credit": {
   "text": "Flickr · ultrakml · CC BY 2.0",
   "url": "https://www.flickr.com/photos/34948727@N00/7445578120"
  },
  "tags": [],
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "flammkuchen",
  "added": "2026-11-25",
  "name": "Flammkuchen",
  "region": "Mitteleuropa",
  "yld": 2,
  "yunit": "Bleche",
  "min": 35,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "# Teig (Thermomix)",
   "500 g Mehl",
   "300 ml Wasser",
   "1 TL Salz",
   "40 g Olivenöl",
   "# Grundbelag",
   "600 g Crème fraîche oder Crème légère",
   "200 g Schmand",
   "Salz, Pfeffer, 1 Messerspitze Muskat",
   "4 große Zwiebeln (oder Frühlingszwiebeln)",
   "Schnittlauch"
  ],
  "steps": [
   "Backofen auf 220 °C Ober-/Unterhitze vorheizen.",
   "Mehl, Wasser, Salz und Öl in den Mixtopf geben und 2 Min. im Modus „Teig kneten“ verarbeiten. Der Teig reicht für zwei große Bleche.",
   "Teig ganz dünn ausrollen und aufs Blech legen.",
   "Crème fraîche und Schmand verrühren, mit Salz, Pfeffer und Muskat würzen und auf den Teig streichen.",
   "Belag nach Variante verteilen (Grundrezept: Zwiebelringe).",
   "Auf unterster Schiene ca. 20 Minuten backen, nach Geschmack mit Schnittlauch bestreuen."
  ],
  "variants": [
   "Süßkartoffel, Kürbis(-Püree)",
   "Kartoffel, Gorgonzola, Walnuss",
   "Walnuss, Birne, Honig, Ziegenfrischkäse",
   "„Erste Liebe“: Cocktailtomaten, Rucola, Pflücksalat, Burrata, grünes Pesto, Parmesan"
  ],
  "notes": [
   "Original-Belag auf rezeptwelt.de mit 300 g Schinkenwürfeln – hier vegetarisch weggelassen."
  ],
  "links": [
   [
    "Teig-Rezept (rezeptwelt.de, Thermomix)",
    "https://www.rezeptwelt.de/backen-herzhaft-rezepte/schneller-flammkuchen-knusprig-duenn-lecker/fh9xsze0-5000d-043628-cfcd2-nqby5sem"
   ]
  ],
  "img": "img/flammkuchen.jpg",
  "credit": {
   "text": "Wikimedia Commons · Lulu Durand · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Tarte_flamb%C3%A9e_alsacienne_514471722.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "gemuese-pasteten",
  "added": "2026-11-25",
  "name": "Gemüsestrudel / Blätterteigtaschen („Pasteten“)",
  "region": "Mitteleuropa",
  "yld": null,
  "min": 40,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "1 Rolle Blätterteig",
   "Schmand oder saure Sahne",
   "Paprika",
   "Zucchini",
   "Brokkoli",
   "Pilze",
   "Mais",
   "Streukäse"
  ],
  "steps": [
   "Ofen auf ca. 200 °C vorheizen. Gemüse klein schneiden und kurz anbraten.",
   "Blätterteig in Rechtecke schneiden, mit Schmand bestreichen, Gemüse daraufgeben und mit Käse bestreuen.",
   "Zu Taschen oder einem Strudel zusammenklappen, Ränder andrücken und goldbraun backen (ca. 20–25 Minuten)."
  ],
  "notes": [
   "In Trello steht nur die Zutatenliste; die Schritte sind ergänzt."
  ],
  "img": "img/gemuese-pasteten.jpg",
  "credit": {
   "text": "Wikimedia Commons · Burkhard Mücke · CC BY 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Strudel_bei_Strudel-Caf%C3%A9_Kr%C3%B6ll_in_Innsbruck_1.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kartoffelpuffer",
  "added": "2026-11-25",
  "name": "Kartoffelpuffer (Thermomix)",
  "region": "Mitteleuropa",
  "yld": 3,
  "min": 30,
  "tags": [
   "Pfanne",
   "Vegetarisch"
  ],
  "ing": [
   "700 g Kartoffeln, festkochend",
   "2 kleine Zwiebeln",
   "5 EL Mehl",
   "3–4 Eier",
   "1½ TL Salz",
   "Pfeffer nach Geschmack",
   "Öl zum Braten"
  ],
  "steps": [
   "Kartoffeln und Zwiebeln schälen, halbieren und in den Mixtopf geben.",
   "5 Sek./Stufe 5 zerkleinern.",
   "Masse mit dem Spatel nach unten schieben.",
   "Mehl, Eier, Salz und Pfeffer zugeben, ca. 30 Sek./Stufe 3 verrühren. Bei Bedarf länger, dann im Linkslauf.",
   "Öl in einer Pfanne erhitzen und die Puffer darin goldbraun braten.",
   "Dazu passen Apfelmus, Zucker, Lachs oder Salat – der Fantasie sind keine Grenzen gesetzt!"
  ],
  "img": "img/kartoffelpuffer.jpg",
  "credit": {
   "text": "Wikimedia Commons · Xocolatl (talk) 14:34, 16 June 2017 (UTC) · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Kartoffelpuffer_mit_Apfelmus.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "hokkaido-kuerbissuppe",
  "added": "2026-11-25",
  "name": "Kürbissuppe (Hokkaido)",
  "region": "Mitteleuropa",
  "yld": 6,
  "min": 55,
  "kcal": "195 kcal",
  "tags": [
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "1 kg Hokkaidokürbis",
   "2 mittelgroße Zwiebeln",
   "4 mittelgroße Kartoffeln",
   "2 Karotten",
   "30 g Butter",
   "1,25 l Wasser",
   "Salz und Pfeffer",
   "Zucker",
   "Muskat",
   "100 ml Sahne",
   "2 EL gehackte Petersilie"
  ],
  "steps": [
   "Kürbis entkernen und mit Schale grob raspeln (am besten im Zerkleinerer). Zwiebeln, Kartoffeln und Karotten schälen und würfeln.",
   "Zwiebeln in Butter anbraten, übriges Gemüse kurz mitbraten.",
   "Wasser zugeben und ca. 20 Minuten garen.",
   "Pürieren, mit Salz, Pfeffer, Zucker und Muskat abschmecken. Sahne unterrühren und mit Petersilie bestreuen."
  ],
  "notes": [
   "Gut zur Resteverwertung: Zucchini oder Paprika passen auch hinein."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/955491201155012/Hokkaido-Kuerbissuppe.html"
   ]
  ],
  "img": "img/hokkaido-kuerbissuppe.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/955491201155012/Hokkaido-Kuerbissuppe.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "maronensuppe",
  "added": "2026-11-25",
  "name": "Maronensuppe",
  "region": "Mitteleuropa",
  "also": [
   "Weihnachtsessen"
  ],
  "yld": 8,
  "min": 30,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "400 g Maronen, geschält",
   "1 Stange Lauch (bei uns weggelassen)",
   "1 Möhre + 1 Karotte extra",
   "1 Petersilienwurzel (bei uns weggelassen)",
   "¼ Knolle Sellerie (bei uns weggelassen)",
   "1 EL Butter",
   "1 EL Gemüsebrühe, instant, oder Gemüsefond",
   "700 ml Wasser",
   "150 ml Weißwein, trocken",
   "1 Becher Schlagsahne",
   "½ TL Zimtpulver",
   "1 Prise Muskat",
   "1 Prise Zucker",
   "Salz und Pfeffer"
  ],
  "steps": [
   "Wurzelgemüse (und ggf. Lauch) putzen und klein würfeln. In einem großen Topf in Butter kurz anbraten, mit Wasser ablöschen und die Maronen zugeben.",
   "Wein, Gemüsebrühe, Muskat und Zimt zugeben und zugedeckt ca. 15 Minuten köcheln lassen.",
   "Suppe pürieren, Sahne zugeben und mit Salz, Pfeffer und etwas Zucker abschmecken. Wer mag, schlägt einen Teil der Sahne und gibt einen Klecks auf jeden Teller."
  ],
  "notes": [
   "Handschriftlich angepasst: für 8 statt 5 Portionen, ergibt ca. 1,8 l.",
   "Statt Kartoffeln gehen auch Kichererbsen.",
   "Gerne zusammen mit Rotkraut und Maronen – war die Vorspeise beim Weihnachtsessen."
  ],
  "img": "img/maronensuppe.jpg",
  "credit": {
   "text": "Wikimedia Commons · Achromatic · CC BY 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Chestnuts_roasted.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "ofenkaese-baguette",
  "added": "2026-11-25",
  "name": "Ofenkäse mit Baguette",
  "region": "Mitteleuropa",
  "yld": 2,
  "min": 25,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Schnell"
  ],
  "ing": [
   "1 Camembert (oder Ofenkäse in der Holzschachtel)",
   "1 Knoblauchzehe",
   "1 Zweig Rosmarin",
   "1 EL Honig",
   "1 Handvoll Walnüsse",
   "1 Baguette"
  ],
  "steps": [
   "Ofen auf 200 °C vorheizen. Käse aus der Folie nehmen und zurück in die Holzschachtel legen.",
   "Oberfläche kreuzweise einritzen, Knoblauchscheiben und Rosmarin hineinstecken, mit Honig beträufeln und Walnüsse daraufgeben.",
   "15–20 Minuten backen, bis der Käse innen flüssig ist. Mit Baguette zum Dippen servieren."
  ],
  "notes": [
   "Die Trello-Karte war leer – Rezept ergänzt."
  ],
  "img": "img/ofenkaese-baguette.jpg",
  "credit": {
   "text": "Wikimedia Commons · Coyau · CC BY-SA 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Camembert_de_Normandie_(AOP)_11.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pasteten-gemuese-sahne",
  "added": "2026-11-25",
  "name": "Pasteten mit Gemüse-Sahne-Füllung",
  "region": "Mitteleuropa",
  "yld": 4,
  "min": 35,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "4 Blätterteig-Pastetchen (fertig gekauft)",
   "1 Zwiebel",
   "1 Karotte",
   "150 g Champignons",
   "100 g TK-Erbsen",
   "1 EL Butter",
   "1 EL Mehl",
   "200 ml Gemüsebrühe",
   "100 ml Sahne",
   "Salz, Pfeffer, Muskat",
   "Petersilie"
  ],
  "steps": [
   "Pastetchen nach Packungsangabe im Ofen aufbacken.",
   "Zwiebel, Karotte und Champignons klein würfeln und in Butter andünsten, Erbsen zugeben.",
   "Mehl darüberstäuben, kurz anschwitzen, mit Brühe und Sahne ablöschen und sämig einkochen.",
   "Mit Salz, Pfeffer und Muskat abschmecken, in die Pastetchen füllen und mit Petersilie bestreuen."
  ],
  "notes": [
   "Die Trello-Karte war leer – Rezept ergänzt."
  ],
  "img": "img/pasteten-gemuese-sahne.jpg",
  "credit": {
   "text": "Wikimedia Commons · Hautbois · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Vol-au-vent_20_cm.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pilzbratlinge",
  "added": "2026-11-25",
  "name": "Pilzbratlinge",
  "region": "Mitteleuropa",
  "yld": 8,
  "yunit": "Bratlinge",
  "min": 20,
  "tags": [
   "Schnell"
  ],
  "ing": [
   "250 g Champignons",
   "½ Zwiebel",
   "1 Schalotte",
   "Olivenöl zum Braten",
   "2 Eier",
   "40 g Buchweizenmehl",
   "1 TL Kreuzkümmel",
   "Ziegenfrischkäse",
   "gekeimte Sprossen (wahlweise)"
  ],
  "steps": [
   "Champignons fein hacken. Zwiebel und Schalotte abziehen, klein schneiden und mit Öl 3 Minuten anbraten. Champignons zugeben und 2 Minuten weiterbraten.",
   "Eier aufschlagen, Mehl und Kreuzkümmel unterrühren, Champignonmischung unterheben.",
   "Je 1 gehäuften EL der Masse in eine Pfanne mit Öl geben und bei mittlerer Hitze beidseitig braten. Wiederholen, bis die Masse aufgebraucht ist.",
   "Bratlinge mit etwas Ziegenfrischkäse bestreichen, nach Wunsch mit Sprossen garnieren und zu Salat oder Gemüse servieren."
  ],
  "img": "img/pilzbratlinge.jpg",
  "credit": {
   "text": "Wikimedia Commons · Roee Shpernik · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:%D7%94%D7%9E%D7%91%D7%95%D7%A8%D7%92%D7%A8_%D7%98%D7%91%D7%A2%D7%95%D7%A0%D7%99.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "ratatouille",
  "added": "2026-11-25",
  "name": "Ratatouille",
  "region": "Mitteleuropa",
  "yld": 4,
  "min": 60,
  "tags": [
   "Vegan",
   "Glutenfrei"
  ],
  "ing": [
   "1 Aubergine",
   "2 Zucchini",
   "2 Paprika (rot und gelb)",
   "1 Zwiebel",
   "2 Knoblauchzehen",
   "4 Tomaten oder 400 g stückige Tomaten",
   "4 EL Olivenöl",
   "1 TL Kräuter der Provence",
   "Salz und Pfeffer",
   "Basilikum"
  ],
  "steps": [
   "Gemüse in ca. 2 cm große Würfel schneiden, Zwiebel und Knoblauch fein hacken.",
   "Aubergine in Olivenöl anbraten, dann Zwiebel, Knoblauch, Paprika und Zucchini zugeben und mitbraten.",
   "Tomaten und Kräuter zugeben und zugedeckt ca. 30 Minuten schmoren.",
   "Mit Salz und Pfeffer abschmecken und mit Basilikum servieren."
  ],
  "notes": [
   "Die Trello-Karte war leer – klassisches Rezept ergänzt."
  ],
  "img": "img/ratatouille.jpg",
  "credit": {
   "text": "Wikimedia Commons · Jack145945 · CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Ratatouille_home_cooked.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "spargel-pfannkuchen",
  "added": "2026-11-25",
  "name": "Spargel-Pfannkuchen mit Béchamel",
  "region": "Mitteleuropa",
  "yld": 4,
  "min": 50,
  "kcal": "590 kcal",
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "# Pfannkuchen",
   "3 Eier",
   "300 g Mehl (Tipp: Spezialmehl „fluid“ für flüssigen Teig)",
   "400 ml Milch",
   "200 ml Mineralwasser mit Kohlensäure",
   "1 Prise Salz",
   "4 EL Öl",
   "# Spargel",
   "500 g Spargel (reicht für 2 Personen)",
   "2 l Wasser",
   "½ Zitrone",
   "# Soße (Béchamel)",
   "2 EL Butter",
   "2 EL Mehl",
   "100 ml Milch",
   "2–3 Kellen Spargelwasser",
   "TK-Kräuter (Schnittlauch)",
   "Salz, Pfeffer, Muskat"
  ],
  "steps": [
   "Für den Teig Eier verquirlen, Mehl, Milch, Mineralwasser und Salz zu einem schaumigen Teig schlagen und ca. 30 Minuten ruhen lassen.",
   "Spargel gut schälen, Schalen und Enden aufheben.",
   "Wasser mit Schalen, Enden und der ausgepressten halben Zitrone aufkochen. Spargel ca. 10 Minuten darin garen (oder im Varoma-Aufsatz dämpfen).",
   "Pfannkuchen nacheinander in Öl ausbacken und warmhalten.",
   "Für die Soße Butter bei schwacher Hitze schmelzen, Mehl mit dem Schneebesen einrühren, mit Milch aufgießen und aufkochen. Nach Bedarf 2–3 Kellen Spargelwasser zugeben, Schnittlauch unterrühren und mit Salz, Pfeffer, Muskat und etwas Zitronensaft abschmecken.",
   "Je 3 Stangen Spargel mit Soße auf einen Pfannkuchen legen und einrollen."
  ],
  "links": [
   [
    "sevencooks.com",
    "https://www.sevencooks.com/de/rezept/pfannkuchen-mit-spargel-14213"
   ]
  ],
  "img": "img/spargel-pfannkuchen.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "ueberbackene-suesskartoffel",
  "added": "2026-11-25",
  "name": "Überbackene Süßkartoffel",
  "region": "Mitteleuropa",
  "yld": 2,
  "min": 50,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "2 Süßkartoffeln",
   "Spinat",
   "Gorgonzola"
  ],
  "steps": [
   "Süßkartoffeln halbieren, die Schnittfläche einschneiden und ca. 45 Minuten backen.",
   "Spinat kurz andünsten und auf die Süßkartoffeln geben.",
   "Gorgonzola erst später darauflegen und kurz überbacken."
  ],
  "img": "img/ueberbackene-suesskartoffel.jpg",
  "credit": {
   "text": "Wikimedia Commons · FitTasteTic · CC BY-SA 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Baked_Sweet_Potato_on_Salad.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "bruschetta",
  "added": "2026-11-25",
  "name": "Bruschetta (3 Varianten)",
  "region": "Mediterran",
  "yld": 4,
  "yunit": "Bruschette",
  "min": 15,
  "tags": [
   "Schnell",
   "Vegetarisch"
  ],
  "ing": [
   "# Bruschetta popolare (Tomate)",
   "400–500 g aromatische Tomaten",
   "1 Handvoll frische Basilikumblätter",
   "3 frische Knoblauchzehen",
   "4 Scheiben helles Landbrot",
   "4–6 EL Olivenöl",
   "Salz und frischer Pfeffer",
   "# Bruschetta primitiva (Ur-Bruschetta)",
   "4 große Scheiben helles Landbrot",
   "3–4 ganz frische Knoblauchzehen",
   "5–6 EL fruchtiges, trübes, kalt gepresstes Olivenöl",
   "Salz, eventuell frisch gemahlener Pfeffer",
   "# Crostini con crema di rucola (12 Stück)",
   "1 Bund Rucola (ca. 60 g)",
   "120 g Ricotta",
   "80 g Mascarpone",
   "Salz",
   "1 EL Trüffelöl",
   "2 EL zerlassene Butter",
   "12 kleine Scheiben Weißbrot (Baguette oder Ciabatta)"
  ],
  "steps": [
   "# Bruschetta popolare",
   "Tomaten halbieren, Stielansatz entfernen und in mundgerechte Stücke schneiden. Basilikum grob zerkleinern und untermischen.",
   "Brot unter dem Backofengrill von beiden Seiten leicht rösten, mit Knoblauch abreiben und mit Olivenöl beträufeln.",
   "Tomaten darauf verteilen, salzen, pfeffern und servieren.",
   "# Bruschetta primitiva",
   "Brot unter dem Grill beidseitig rösten, nicht zu braun, sonst wird es hart.",
   "Mit geschältem Knoblauch abreiben (je nach Vorliebe leicht oder kräftig), mit Olivenöl beträufeln, salzen und nach Wunsch pfeffern. Ganz frisch essen.",
   "# Crostini con crema di rucola",
   "Rucola waschen, trocknen, lange Stiele entfernen und sehr fein hacken. Mit Ricotta und Mascarpone vermengen und salzen.",
   "Brotscheiben rösten. Trüffelöl mit der Butter verrühren und darüberträufeln.",
   "Rucola-Ricotta-Creme darauf verteilen und servieren."
  ],
  "notes": [
   "Notiz im Buch zu den Crostini: „buonissimo, fatale, grande! Trüffelöl teuer, aber unerlässlich.“"
  ],
  "img": "img/bruschetta.jpg",
  "credit": {
   "text": "Wikimedia Commons · Takeaway · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:2014_Bruschetta_The_Larder_Chiang_Mai.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kuerbis-zucchini-suppe",
  "added": "2026-11-25",
  "name": "Kürbis-Zucchini-Suppe",
  "region": "Mediterran",
  "yld": 6,
  "min": 40,
  "tags": [
   "Vegan",
   "Glutenfrei"
  ],
  "ing": [
   "1 Zwiebel",
   "1 EL Olivenöl",
   "750 g Hokkaidokürbis (mit Schale)",
   "3 Zucchini",
   "Kurkuma",
   "Salz",
   "frisch gemahlener schwarzer Pfeffer",
   "150 ml pflanzliche Sahne (Cashew, Hafer oder Soja)",
   "Haselnusskerne",
   "Basilikum",
   "Ziegenfrischkäse (wahlweise, ohne für vegan)"
  ],
  "steps": [
   "Zwiebel würfeln und in Öl in einem Topf anbraten. Kürbis und Zucchini in Stücke schneiden, zugeben und mit Kurkuma, Salz und Pfeffer würzen.",
   "Gemüse zur Hälfte mit Wasser bedecken und 25 Minuten kochen.",
   "Pflanzliche Sahne zugeben und pürieren. Bei Bedarf mit Wasser verdünnen.",
   "Mit gehackten Haselnüssen, Basilikum und nach Wunsch Ziegenfrischkäse servieren."
  ],
  "notes": [
   "Gut zu wissen: Zucchini senken den glykämischen Index der Suppe, ohne den Kürbisgeschmack zu verlieren."
  ],
  "img": "img/kuerbis-zucchini-suppe.jpg",
  "credit": {
   "text": "Kochbuchseite (Foto aus Trello)",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "mediterranes-ofengemuese-kichererbsen-minzjoghurt",
  "added": "2026-11-25",
  "name": "Mediterranes Ofengemüse mit Kichererbsen und Minzjoghurt",
  "region": "Mediterran",
  "yld": null,
  "min": 45,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "1 Blumenkohl",
   "2 Süßkartoffeln",
   "3 Karotten",
   "1 Aubergine",
   "4 Knoblauchzehen",
   "1 Chilischote",
   "6 EL Olivenöl",
   "1 EL gemahlener Koriander",
   "3 TL Paprikapulver edelsüß",
   "Salz und Pfeffer",
   "400 g gekochte Kichererbsen",
   "200 g Feta",
   "150 g Oliven (ohne Stein)",
   "3 EL Sesam",
   "1 Granatapfel",
   "½ Bund Petersilie",
   "# Minzjoghurt",
   "2 Stiele Minze",
   "½ Limette",
   "250 g Sahnejoghurt"
  ],
  "steps": [
   "Blumenkohl in Röschen teilen. Süßkartoffeln schälen und in ca. 2 cm große Würfel schneiden, Karotten schälen und in Scheiben schneiden, Aubergine würfeln. Knoblauch schälen, Chili entkernen und zerkleinern.",
   "Gemüse in einer ofenfesten Form oder auf dem Blech mit Olivenöl, Koriander, Paprikapulver, Salz und Pfeffer mischen und bei 200 °C Ober-/Unterhitze ca. 25 Minuten backen.",
   "Kichererbsen abspülen, Feta zerbröseln. Mit Oliven und Sesam über das Gemüse geben und weitere 10 Minuten garen.",
   "Granatapfelkerne auslösen, Petersilie grob hacken.",
   "Für den Minzjoghurt Minzblätter fein hacken, Limettensaft auspressen und beides unter den Joghurt rühren.",
   "Ofengemüse mit Granatapfel und Petersilie bestreuen und mit Minzjoghurt servieren."
  ],
  "notes": [
   "Einkaufsliste aus Trello: 1 Blumenkohl, 2 Süßkartoffeln, 1 Aubergine, Koriander, Minze, Kichererbsen, Joghurt, 200 g Feta, ½ Limette, Sesam, 1 Granatapfel"
  ],
  "img": "img/mediterranes-ofengemuese-kichererbsen-minzjoghurt.jpg",
  "credit": {
   "text": "Wikimedia Commons · Katrin Gilger · CC BY-SA 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Ofengem%C3%BCse_(5532194991).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "ofengemuese-ziegenkaese-zimt-tomatendip",
  "added": "2026-11-25",
  "name": "Ofengemüse mit gratiniertem Ziegenkäse und Zimt-Tomatendip",
  "region": "Mediterran",
  "yld": null,
  "min": 50,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "400 g Zucchini",
   "400 g Auberginen",
   "300 g Paprika",
   "4 EL Olivenöl",
   "4 Zweige Rosmarin",
   "4 Scheiben Ziegenkäse",
   "# Zimt-Tomatendip",
   "1 Zwiebel",
   "250 g Tomaten",
   "1 EL Olivenöl",
   "50 g rote Linsen",
   "100 ml Gemüsefond",
   "5 Stiele Minze",
   "1 Messerspitze Zimtpulver",
   "Salz",
   "Chilipulver"
  ],
  "steps": [
   "Zucchini, Auberginen und Paprika waschen, putzen und in ca. 1 cm große Stücke schneiden. Mit Olivenöl und Rosmarin auf ein Backblech geben und bei 200 °C Ober-/Unterhitze ca. 40 Minuten backen, bis das Gemüse weich ist.",
   "Ziegenkäse auf das Gemüse legen und kurz übergrillen.",
   "Für den Dip die Zwiebel fein würfeln, Tomaten klein schneiden. Zwiebel in Olivenöl andünsten, Tomaten, Linsen und Gemüsefond zugeben und ca. 15 Minuten weich kochen.",
   "Minzblätter fein hacken und mit dem Zimt zu den Tomaten geben. Mit Salz und Chilipulver abschmecken."
  ],
  "img": "img/ofengemuese-ziegenkaese-zimt-tomatendip.jpg",
  "credit": {
   "text": "Wikimedia Commons · Katrin Gilger · CC BY-SA 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Ofengem%C3%BCse_(5532194769).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pasta-al-limone",
  "added": "2026-11-25",
  "name": "Pasta al Limone (One Pot)",
  "region": "Mediterran",
  "yld": 2,
  "min": 15,
  "tags": [
   "Schnell",
   "Vegan"
  ],
  "ing": [
   "250 g Cappellini (oder dünne Spaghettini)",
   "1 Bio-Zitrone",
   "1 Knoblauchzehe",
   "50 g (vegane) Butter",
   "1 TL Chiliflocken (oder Pfeffer)",
   "1 TL Salz",
   "Basilikum"
  ],
  "steps": [
   "Knoblauch in dünne Scheiben schneiden, Zitronenschale abreiben. Beides mit Butter und Chili in einer großen Pfanne kurz erhitzen.",
   "Salz und Nudeln zugeben und nach und nach heißes Wasser auffüllen, nur so viel, dass der Boden bedeckt ist. So entsteht durch die Stärke eine cremige Soße.",
   "Wenn die Nudeln al dente sind, Zitronensaft und eine Handvoll Basilikum zugeben.",
   "Gut durchrühren, abschmecken und sofort servieren."
  ],
  "links": [
   [
    "cheapandcheerfulcooking.com",
    "https://cheapandcheerfulcooking.com/one-pot-zitronen-pasta-al-limone/"
   ]
  ],
  "img": "img/pasta-al-limone.jpg",
  "credit": {
   "text": "cheapandcheerfulcooking.com",
   "url": "https://cheapandcheerfulcooking.com/one-pot-zitronen-pasta-al-limone/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pasta-mit-burrata",
  "added": "2026-11-25",
  "name": "Pasta mit Burrata",
  "region": "Mediterran",
  "yld": 4,
  "min": 15,
  "kcal": "834 kcal",
  "tags": [
   "Schnell",
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "500 g Pasta (z. B. Spaghetti oder Tagliatelle)",
   "500 g Kirschtomaten",
   "4 EL Basilikum-Pesto (Pesto Genovese)",
   "4 Kugeln Burrata",
   "2 EL Olivenöl",
   "Basilikumblätter",
   "Meersalz",
   "Pfeffer"
  ],
  "steps": [
   "Pasta nach Packungsangabe in Salzwasser kochen.",
   "Kirschtomaten halbieren und in Olivenöl in einer großen Pfanne ca. 5 Minuten bei mittlerer bis hoher Hitze braten.",
   "Pesto und eine Kelle Nudelwasser einrühren, kurz köcheln lassen, salzen und pfeffern.",
   "Nudeln tropfnass in die Pfanne geben und vermengen.",
   "Auf Teller verteilen, je eine Burrata daraufsetzen und mit Basilikum servieren."
  ],
  "links": [
   [
    "emmikochteinfach.de",
    "https://emmikochteinfach.de/burrata-in-pasta-mit-tomaten/"
   ]
  ],
  "img": "img/pasta-mit-burrata.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pizza-belag",
  "added": "2026-11-25",
  "name": "Pizza (Belag)",
  "region": "Mediterran",
  "yld": null,
  "min": 20,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "# Immer",
   "Streukäse",
   "Mozzarella",
   "Tomatensoße",
   "# Pizzasoße",
   "frische Tomaten",
   "Salz",
   "Tomatenmark",
   "passierte Tomaten (falls zu dünn)"
  ],
  "steps": [
   "Für die Soße frische Tomaten mit Salz und Tomatenmark einkochen, bei Bedarf mit passierten Tomaten andicken.",
   "Pizzateig ausformen, mit Soße bestreichen, Mozzarella und Streukäse verteilen und nach Variante belegen.",
   "Im sehr heißen Ofen backen."
  ],
  "variants": [
   "Funghi: Basilikum, Pilze",
   "Formaggi: Gorgonzola, Mozzarella + 2 weitere Käse nach Wahl",
   "Veggie: Basilikum, Champignons, Zwiebeln, Rucola, Paprika",
   "Diavolo: Jalapeños, Champignons",
   "Vegetariana: Paprika, Aubergine, Zucchini",
   "Aubergine (eher trocken), Rucola, Parmesan",
   "Spinat, Gorgonzola",
   "Burrata, Rucola (Balsamico)",
   "Kirschtomaten + Käse",
   "Pesto",
   "Margherita del Re: Büffelmozzarella, rote Kirschtomaten, Parmesan, Pecorino, Basilikum",
   "Parma: Rucola, Grana Padano, Räucherschinken",
   "Prosciutto e Funghi"
  ],
  "img": "img/pizza-belag.jpg",
  "credit": {
   "text": "Wikimedia Commons · Bex Walton from London, England · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Neapolitan_pizza_at_Trappica_(48701940197).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pizzateig",
  "added": "2026-11-25",
  "name": "Pizzateig",
  "region": "Mediterran",
  "yld": 6,
  "yunit": "Pizzen",
  "min": 30,
  "tags": [
   "Vegan"
  ],
  "ing": [
   "# Version für 6 Pizzen",
   "1 kg Mehl Typ 00 (alternativ 405, am besten ab 12 g Eiweiß)",
   "650 ml Wasser",
   "5 g Frischhefe oder 2,5 g Trockenhefe",
   "15 g Meersalz (original 20 g)",
   "Semola (Hartweizengrieß) zum Ausformen",
   "optional 10–20 g Olivenöl"
  ],
  "steps": [
   "Mehl, Wasser und Hefe ca. 5 Minuten kneten. Salz erst später zugeben – nie direkt zur Hefe!",
   "Nach dem maschinellen Kneten nochmals von Hand kneten, bis der Teig glatt ist.",
   "30 Minuten unter einem feuchten Tuch ruhen lassen.",
   "Portionieren (ca. 300 g pro Teigling) und 6–8 Stunden gehen lassen. Mit weniger Hefe gern 12 Stunden oder bis zu 3 Tage luftdicht im Kühlschrank reifen lassen, dabei leicht mit Olivenöl bestreichen.",
   "Mit Semola bestreut ausformen, damit nichts klebt.",
   "Backofen auf höchster Stufe vorheizen, am besten mit Pizzastein (sonst umgedrehtes Blech). Backzeit ca. 6–10 Minuten."
  ],
  "variants": [
   "4 Pizzen: 433 ml Wasser, 667 g Mehl, 3,3 g Frischhefe oder 1,7 g Trockenhefe, 10 g Meersalz (original 13 g)",
   "Grundformel auf 1 kg Mehl: 60–70 % Wasser (65 % war bisher am besten), 2,5–3 % Salz, 1–3 g Hefe. Je mehr Wasser, desto besser geht die Pizza auf, desto klebriger aber der Teig."
  ],
  "notes": [
   "Kein Backpapier verwenden – kann am Teig kleben.",
   "600 g Teig reichen für zwei Personen.",
   "Mehl-Tipp: italienisches Mehl Typ „00“, z. B. Caputo."
  ],
  "img": "img/pizzateig.jpg",
  "credit": {
   "text": "Wikimedia Commons · terri_bateman · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Pizza_night-_dough_is_ready_(33502053445).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "risotto",
  "added": "2026-11-25",
  "name": "Risotto",
  "region": "Mediterran",
  "yld": 4,
  "min": 35,
  "tags": [
   "Risotto",
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "400–440 g Risottoreis (100–110 g pro Person)",
   "1 Zwiebel",
   "2 EL Olivenöl",
   "100 ml Weißwein",
   "ca. 1 l heiße Gemüsebrühe",
   "40 g Parmesan",
   "1 EL Butter",
   "Salz und Pfeffer"
  ],
  "steps": [
   "Zwiebel fein würfeln und in Olivenöl glasig dünsten. Reis zugeben und kurz anschwitzen.",
   "Mit Weißwein ablöschen. Nach und nach heiße Brühe zugießen und unter Rühren einköcheln lassen, bis der Reis nach ca. 18–20 Minuten cremig und bissfest ist.",
   "Variante unterheben, Parmesan und Butter einrühren, abschmecken."
  ],
  "variants": [
   "Gorgonzola und Spinat",
   "Pilze"
  ],
  "notes": [
   "Trello-Notiz: 100–110 g Reis pro Person. Schritte ergänzt."
  ],
  "img": "img/risotto.jpg",
  "credit": {
   "text": "Wikimedia Commons · Luca Nebuloni from Milan, Italy · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Risotto_with_speck_and_goat_cheese_(6101067436).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "spaghetti-varianten",
  "added": "2026-11-25",
  "name": "Spaghetti (verschiedene Varianten)",
  "region": "Mediterran",
  "yld": 2,
  "min": 25,
  "tags": [
   "Schnell",
   "Vegetarisch"
  ],
  "ing": [
   "# Spaghetti mit Zitrone und Rucola",
   "200 g Vollkornspaghetti",
   "100 g Rucola",
   "3 EL Olivenöl",
   "ein paar Tropfen Tabasco",
   "10 g Parmesan",
   "Zitrone nach Geschmack"
  ],
  "steps": [
   "Nudeln in mindestens 2 l kochendem Salzwasser nach Packungsangabe garen.",
   "Parmesan reiben. Nudeln abgießen und etwas Kochwasser aufheben.",
   "Nudeln zurück in den Topf geben, Tabasco, Kochwasser, Öl und drei Viertel des Parmesans untermischen.",
   "Restlichen Käse mit dem Rucola mischen und darüberstreuen."
  ],
  "variants": [
   "Champignon + Sahne: Rezept bei eatsmarter (Link unten)"
  ],
  "notes": [
   "Welche Nudel zu welcher Soße: Farfalle für glatte Tomatensoßen, Bolognese und Nudelsalat · Penne rigate für cremige Käse- oder Gemüsesoßen · Spaghetti für glatte Soßen und Pesto · Tagliatelle für kräftige und Sahnesoßen · Cannelloni zum Füllen (Bolognese, Spinat)."
  ],
  "links": [
   [
    "Pasta mit Champignon-Sahne-Soße (eatsmarter.de)",
    "https://eatsmarter.de/rezepte/pasta-mit-champignon-sahne-sosse"
   ]
  ],
  "img": "img/spaghetti-varianten.jpg",
  "credit": {
   "text": "Kochbuchseite (Foto aus Trello)",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "couscoussalat",
  "added": "2026-11-25",
  "name": "Couscoussalat",
  "region": "Orientalisch",
  "yld": null,
  "min": 20,
  "tags": [
   "Schnell",
   "Vegetarisch"
  ],
  "ing": [
   "Couscous",
   "Ajvar",
   "Zucchini",
   "Pinienkerne",
   "Tomaten",
   "(evtl. Feta)",
   "Kräuter, Zitrone, Gewürze"
  ],
  "steps": [
   "Couscous mit heißem Wasser oder Brühe übergießen und quellen lassen.",
   "Zucchini würfeln und kurz anbraten, Pinienkerne ohne Fett rösten, Tomaten würfeln.",
   "Couscous mit Ajvar, Gemüse, Pinienkernen und Kräutern mischen, mit Zitrone und Gewürzen abschmecken, nach Wunsch Feta darüberbröseln."
  ],
  "notes": [
   "In Trello steht nur die Zutatenliste; die Schritte sind ergänzt."
  ],
  "img": "img/couscoussalat.jpg",
  "credit": {
   "text": "Wikimedia Commons · Miansari66 · CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Tabouleh_1.JPG"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "gewuerz-couscous-petersilie-zitrone",
  "added": "2026-11-25",
  "name": "Gewürz-Couscous mit Gemüse in Petersilien-Zitronen-Marinade",
  "region": "Orientalisch",
  "yld": null,
  "min": 40,
  "tags": [
   "Vegan"
  ],
  "ing": [
   "3 Karotten",
   "500 g Zucchini",
   "350 g Kürbis",
   "1 TL Zimtpulver",
   "2 TL gemahlener Kreuzkümmel",
   "1 TL gemahlener Koriander",
   "½ TL Salz",
   "1 Messerspitze Chilipulver",
   "1 Messerspitze Safran",
   "2 EL Olivenöl",
   "1 l Wasser",
   "250 g Vollkorn-Couscous",
   "200 g gekochte Kichererbsen",
   "# Petersilien-Zitronen-Marinade",
   "1 Zitrone",
   "8 Stiele Petersilie",
   "3 EL Olivenöl",
   "Salz",
   "Chilipulver"
  ],
  "steps": [
   "Karotten, Zucchini und Kürbis putzen und in mundgerechte Stücke schneiden.",
   "Gewürze und Olivenöl in 1 l Wasser geben und aufkochen. Karotten darin bissfest kochen, dann Zucchini und Kürbis zugeben und köcheln, bis das Gemüse fast weich ist.",
   "Die Gewürzbrühe in einen Topf abgießen, das Gemüse im Ofen warm halten. Brühe nochmals aufkochen, vom Herd nehmen und den Couscous darin ca. 10 Minuten quellen lassen.",
   "Kichererbsen abspülen und unter den Couscous mischen.",
   "Für die Marinade Zitronenschale abreiben und Saft auspressen. Petersilie hacken, mit Zitronenschale, 1 EL Zitronensaft und Olivenöl mischen, mit Salz und Chili abschmecken.",
   "Gemüse mit der Marinade mischen und zum Couscous servieren."
  ],
  "notes": [
   "Im Trello-Board vermerkt: Kochbuch S. 80"
  ],
  "img": "img/gewuerz-couscous-petersilie-zitrone.jpg",
  "credit": {
   "text": "Wikimedia Commons · Lmmima · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Moroccan_cuscus,_from_Casablanca,_September_2018.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kichererbsen-bulgur-puffer",
  "added": "2026-11-25",
  "name": "Kichererbsen-Bulgur-Puffer",
  "region": "Orientalisch",
  "yld": null,
  "min": 35,
  "tags": [
   "Pfanne",
   "Vegetarisch"
  ],
  "ing": [
   "200 ml Wasser",
   "2 TL Instant-Gemüsebrühe",
   "100 g Bulgur",
   "340 g gekochte Kichererbsen",
   "½ Bund Petersilie",
   "1 Zwiebel",
   "2 Knoblauchzehen",
   "1 TL gemahlener Kreuzkümmel",
   "Salz und Pfeffer",
   "60 g Vollkornsemmelbrösel",
   "2 Eier",
   "2 EL Olivenöl"
  ],
  "steps": [
   "Wasser mit der Gemüsebrühe aufkochen, Bulgur zugeben und bei mittlerer Hitze 7–10 Minuten ziehen lassen.",
   "Kichererbsen abspülen. Petersilie waschen und grob hacken. Zwiebel und Knoblauch zerkleinern.",
   "Alles pürieren und mit Kreuzkümmel, Salz und Pfeffer würzen.",
   "Semmelbrösel und Eier zur Masse geben, kneten und zu Puffern formen.",
   "In Olivenöl von jeder Seite ca. 5–8 Minuten goldbraun braten. Passt gut zu gemischtem Blattsalat oder Gemüse."
  ],
  "img": "img/kichererbsen-bulgur-puffer.jpg",
  "credit": {
   "text": "Wikimedia Commons · Popo le Chien · CC BY-SA 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Falafels_2.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "shakshuka",
  "added": "2026-11-25",
  "name": "Shakshuka mit Kidneybohnen und Paprika",
  "region": "Orientalisch",
  "yld": 4,
  "min": 28,
  "tags": [
   "Pfanne",
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "1 große Paprikaschote (oder TK-Paprikamix)",
   "2 EL Olivenöl",
   "400 g Kidneybohnen (Dose)",
   "400 g stückige Tomaten (Dose)",
   "2 TL gemahlener Kreuzkümmel",
   "Salz",
   "frisch gemahlener schwarzer Pfeffer",
   "4 Eier",
   "geriebener Comté (oder Reibekäse)"
  ],
  "steps": [
   "Paprika entkernen, in Streifen schneiden und in Olivenöl in einer Pfanne weich schmoren.",
   "Kidneybohnen, Tomaten und Kreuzkümmel zugeben, salzen, pfeffern und 5 Minuten erhitzen.",
   "In einer zweiten Pfanne Spiegeleier braten und mit Comté bestreuen. Wenn der Käse geschmolzen ist, die Eier auf die Bohnen-Paprika-Mischung legen."
  ],
  "notes": [
   "Tipp: Für Abwechslung Zwiebeln und grüne Bohnen ergänzen."
  ],
  "img": "img/shakshuka.jpg",
  "credit": {
   "text": "Kochbuchseite (Foto aus Trello)",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "beluga-linsen-curry",
  "added": "2026-11-25",
  "name": "Belugalinsen-Curry (Dal Makhani)",
  "region": "Indisch",
  "yld": 6,
  "min": 50,
  "tags": [
   "Vegan",
   "Glutenfrei"
  ],
  "ing": [
   "1 EL Kokosöl",
   "1 Zwiebel, gewürfelt",
   "2 Knoblauchzehen, gehackt",
   "1 TL Ingwer, gehackt",
   "2 kleine Karotten",
   "1½ EL Currypaste (oder Currypulver)",
   "300 g Belugalinsen",
   "400 ml passierte Tomaten",
   "400 ml Kokosmilch",
   "560 ml Gemüsebrühe",
   "1 Süßkartoffel, gewürfelt",
   "2 Handvoll Babyspinat",
   "Salz und Pfeffer",
   "2 EL Zitronen- oder Limettensaft",
   "2–3 EL pflanzlicher Joghurt",
   "Petersilie oder Koriander",
   "Sesam",
   "Reis zum Servieren"
  ],
  "steps": [
   "Kokosöl erhitzen, Zwiebel, Knoblauch, Ingwer und Karotten 1–2 Minuten anbraten.",
   "Currypaste und Linsen zugeben und kurz anschwitzen. Passierte Tomaten, Kokosmilch und 1 Tasse Brühe zugeben, aufkochen und abgedeckt 20–25 Minuten köcheln, dabei nach und nach die restliche Brühe zugeben.",
   "Süßkartoffel zugeben und ca. 15 Minuten weiterköcheln, bis sie weich und das Curry cremig ist.",
   "Mit Salz, Pfeffer und Limettensaft abschmecken, Spinat unterrühren und zusammenfallen lassen.",
   "Mit Joghurt, Kräutern und Sesam garnieren und mit Reis oder Naan servieren."
  ],
  "links": [
   [
    "biancazapatka.com",
    "https://biancazapatka.com/de/beluga-linsen-curry-indisches-dal-makhani/"
   ]
  ],
  "img": "img/beluga-linsen-curry.jpg",
  "credit": {
   "text": "biancazapatka.com",
   "url": "https://biancazapatka.com/de/beluga-linsen-curry-indisches-dal-makhani/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "linsen-dal-mit-spinat",
  "added": "2026-11-25",
  "name": "Linsen-Dal mit Spinat",
  "region": "Indisch",
  "yld": 4,
  "min": 37,
  "tags": [
   "Vegan",
   "Glutenfrei"
  ],
  "ing": [
   "270 g grüne Linsen",
   "200 g gehackter Tiefkühl-Spinat",
   "400 g stückige Tomaten (Dose)",
   "1 Knoblauchzehe",
   "3 TL Kreuzkümmel + 2 TL gemahlener Koriander (oder 4 TL indische Gewürzmischung)",
   "Salz",
   "frisch gemahlener schwarzer Pfeffer",
   "100 ml fettreduzierte Kokoscreme",
   "frischer Koriander"
  ],
  "steps": [
   "Linsen in einem Topf mit Wasser in ca. 25 Minuten weich kochen. Spinat auftauen.",
   "Linsen, Spinat und Tomaten mit fein gehacktem Knoblauch und den Gewürzen (nach Geschmack dosieren) mischen, mit Salz und Pfeffer würzen.",
   "Kokoscreme zugeben und alles im Topf oder in der Mikrowelle erhitzen.",
   "Mit Koriander garnieren und servieren."
  ],
  "notes": [
   "Tipp: Linsen am Vortag kochen spart Zeit. Statt Spinat geht auch Kürbispüree."
  ],
  "img": "img/linsen-dal-mit-spinat.jpg",
  "credit": {
   "text": "Kochbuchseite (Foto aus Trello)",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "rote-linsen-dal",
  "added": "2026-11-25",
  "name": "Rote Linsen Dal (mit Kichererbsen und Erdnüssen)",
  "region": "Indisch",
  "yld": null,
  "min": 30,
  "tags": [
   "Vegan",
   "Schnell"
  ],
  "ing": [
   "1 Zwiebel",
   "1 Knoblauchzehe",
   "2 cm Ingwer",
   "1 TL Kreuzkümmel",
   "1 TL Kurkumapulver",
   "1 TL gemahlener Koriander",
   "1 TL Paprikapulver edelsüß",
   "1 Messerspitze Chilipulver",
   "1 EL Kokosöl",
   "200 g rote Linsen",
   "300 g stückige Tomaten",
   "200 ml Gemüsefond",
   "200 g gekochte Kichererbsen",
   "Zitronensaft",
   "Salz",
   "2 EL gesalzene Erdnüsse"
  ],
  "steps": [
   "Zwiebel und Knoblauch klein schneiden, Ingwer schälen und fein würfeln.",
   "Alles mit Kreuzkümmel, Kurkuma, Koriander, Paprika und Chili im Kokosöl andünsten.",
   "Linsen, Tomaten und Gemüsefond zugeben und ca. 15 Minuten weich köcheln.",
   "Kichererbsen abspülen, zugeben und mit Zitronensaft und Salz abschmecken.",
   "Mit gesalzenen Erdnüssen servieren."
  ],
  "notes": [
   "Online-Variante aus der Trello-Karte: Rotes Linsen-Dal von Bianca Zapatka"
  ],
  "links": [
   [
    "Rotes Linsen-Dal (biancazapatka.com)",
    "https://biancazapatka.com/de/rotes-linsen-dal/"
   ]
  ],
  "img": "img/rote-linsen-dal.jpg",
  "credit": {
   "text": "biancazapatka.com",
   "url": "https://biancazapatka.com/de/rotes-linsen-dal/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "chili-sin-carne",
  "added": "2026-11-25",
  "name": "Chili sin Carne",
  "region": "Mexikanisch",
  "yld": 6,
  "min": 55,
  "kcal": "286 kcal",
  "tags": [
   "Vegan"
  ],
  "ing": [
   "90 g Sojagranulat",
   "0,5 l Gemüsebrühe",
   "Öl zum Braten (evtl. Chiliöl)",
   "1 rote Paprika",
   "1 mittelgroße Zucchini",
   "1 große Zwiebel",
   "1 kleine Dose geschälte Tomaten",
   "2 kleine Dosen Kidneybohnen",
   "1 kleine Dose Mais",
   "5 kleine rote Chilischoten",
   "1 Pck. passierte Tomaten",
   "2 EL feines Meersalz",
   "1 EL Pfeffer",
   "je 1 Prise Cayennepfeffer, Paprika rosenscharf, Zucker",
   "etwas Tomatenmark",
   "2 EL getrocknetes Basilikum",
   "Chilipulver nach Belieben"
  ],
  "steps": [
   "Sojagranulat in aufgekochter Gemüsebrühe ca. 20 Minuten quellen lassen.",
   "Zwiebel würfeln, Paprika und Zucchini in Streifen schneiden, Chilis fein hacken, geschälte Tomaten zerkleinern.",
   "Zwiebel in Öl glasig dünsten, Zucchini und Paprika ca. 5 Minuten mitdünsten. Abgetropftes Sojagranulat zugeben und 5–6 Minuten unter Rühren mitbraten.",
   "Tomaten samt Saft, passierte Tomaten und Chilis zugeben, Bohnen und Mais abtropfen lassen und unterrühren.",
   "Aufkochen, mit Gewürzen, Kräutern, Zucker und Tomatenmark abschmecken, nochmals aufkochen und abschmecken. Dazu passt geröstetes Brot."
  ],
  "notes": [
   "Trello-Notiz: ohne Grünkernschrot (das Original verwendet zusätzlich 100 g)."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/2030591329165659/"
   ]
  ],
  "img": "img/chili-sin-carne.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/2030591329165659/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "fajitas",
  "added": "2026-11-25",
  "name": "Fajitas",
  "region": "Mexikanisch",
  "yld": 4,
  "min": 30,
  "tags": [
   "Pfanne",
   "Vegetarisch"
  ],
  "ing": [
   "8 Vollkorn-Tortillafladen",
   "1 Gemüsezwiebel",
   "1 Zucchino",
   "1 gelbe Paprika",
   "1 EL Rapsöl",
   "100 g gekochte Kidneybohnen",
   "½ Eisbergsalat oder Romanasalat",
   "100 g geriebener Käse",
   "100 g Sauerrahm",
   "# Pikante Tomatensalsa",
   "2 Tomaten",
   "Salz",
   "Chilipulver",
   "# Avocadocreme",
   "2 reife Avocados",
   "1 Zitrone",
   "2 EL Olivenöl",
   "3 EL Joghurt",
   "Salz und Pfeffer"
  ],
  "steps": [
   "Gemüsezwiebel halbieren und in Scheiben schneiden. Zucchino halbieren und in Scheiben, Paprika in Streifen schneiden.",
   "Gemüse im Rapsöl in einer Pfanne weich dünsten. Kidneybohnen abspülen und dazugeben.",
   "Salat in Streifen schneiden, Käse und Sauerrahm bereitstellen.",
   "Für die Salsa Tomaten entkernen, fein würfeln und mit Salz und Chili würzen.",
   "Für die Avocadocreme Avocados auslöffeln und mit der Gabel zerdrücken. Zitronensaft, Olivenöl und Joghurt unterrühren, mit Salz und Pfeffer würzen.",
   "Alles in Schälchen anrichten und mit den Tortillas servieren, jeder füllt nach Geschmack."
  ],
  "variants": [
   "Fajita wie im Restaurant: große Pilze, Aubergine, Kaktus, Zucchini, Tomate, grobe Zwiebeln – reichlich Gewürzöl verwenden"
  ],
  "notes": [
   "Einkaufsliste aus Trello: 8 Tortillas (Vollkorn), 1 Gemüsezwiebel, 1 Zucchino, 1 Paprika, 100 g Kidneybohnen, ½ Eisbergsalat, 100 g Reibekäse, 100 g Sauerrahm, 2 Tomaten, 2 Avocados, 1 Zitrone oder Zitronensaft, 2 EL Joghurt"
  ],
  "img": "img/fajitas.jpg",
  "credit": {
   "text": "Wikimedia Commons · Jennifer from Vancouver, Canada · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Vegetable_Fajitas_(4188499456).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "asia-nudelpfanne-tofu",
  "added": "2026-11-25",
  "name": "Asia-Nudelpfanne mit Tofu",
  "region": "Asiatisch",
  "yld": 4,
  "min": 30,
  "tags": [
   "Pfanne",
   "Vegetarisch"
  ],
  "ing": [
   "Mie-Nudeln (ca. 300 g)",
   "Tofu (gerne geräuchert)",
   "150 g Champignons",
   "1 rote Paprikaschote",
   "1 große Möhre",
   "1 Zwiebel",
   "½ Kopf Brokkoli",
   "2 Eier",
   "1 EL Sojasoße (+ mehr zum Abschmecken)",
   "etwas Salz",
   "1 Prise Pfeffer",
   "etwas Chilipulver",
   "Öl zum Braten",
   "(Kichererbsen)",
   "(Sesamöl)"
  ],
  "steps": [
   "Nudeln nach Packungsangabe kochen, kalt abschrecken und mit etwas Öl mischen.",
   "Brokkoli 3 Minuten blanchieren und kalt abschrecken. Paprika in Streifen, Möhre in Stifte, Zwiebel in Streifen schneiden, Champignons vierteln. Tofu würfeln.",
   "In einer sehr heißen Pfanne mit 2–3 EL Öl erst die Möhren 2–3 Minuten anbraten, dann Paprika, Zwiebel und Champignons nacheinander zugeben. Mit Sojasoße, Salz, Pfeffer und Chili würzen, herausnehmen.",
   "Tofu in der Pfanne knusprig anbraten und herausnehmen.",
   "Eier verquirlen, würzen, in 1 EL Öl stocken lassen und verrühren. An den Rand schieben, Nudeln mit 1 EL Sojasoße und 1 EL Öl zugeben und anbraten.",
   "Gemüse, Tofu und Brokkoli untermischen, nach Wunsch Kichererbsen und Sesamöl ergänzen und abschmecken."
  ],
  "notes": [
   "Die Zutaten stammen aus der Trello-Liste; Ablauf nach dem verlinkten Rezept, mit Tofu statt Hähnchen."
  ],
  "links": [
   [
    "Asia-Nudelpfanne (lydiasfoodblog.de)",
    "https://lydiasfoodblog.de/asia-nudelpfanne-mit-gemuese-und-haehnchen/"
   ],
   [
    "Tofu marinieren (smarticular.net)",
    "https://www.smarticular.net/tofu-marinieren-kostliche-rezepte-fur-grill-pfanne-und-backofen/"
   ]
  ],
  "img": "img/asia-nudelpfanne-tofu.jpg",
  "credit": {
   "text": "Wikimedia Commons · Peachyeung316 · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Homemade_Chow_mein_with_shrimps_and_meat_with_a_choy_and_Choung.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "glasnudelsalat",
  "added": "2026-11-25",
  "name": "Glasnudelsalat",
  "region": "Asiatisch",
  "yld": null,
  "min": 20,
  "tags": [
   "Vegan",
   "Schnell"
  ],
  "ing": [
   "(Räucher-)Tofu",
   "Glasnudeln",
   "Gurke",
   "Paprika",
   "Karotte",
   "Frühlingszwiebeln",
   "Erdnussmus",
   "Sojasoße"
  ],
  "steps": [
   "Glasnudeln nach Packungsangabe einweichen bzw. garen, abschrecken und etwas kürzen.",
   "Gurke, Paprika und Karotte in feine Streifen schneiden, Frühlingszwiebeln in Ringe, Tofu würfeln und anbraten.",
   "Erdnussmus mit Sojasoße und etwas warmem Wasser zu einem Dressing verrühren und alles vermengen."
  ],
  "notes": [
   "In Trello steht nur die Zutatenliste; die Schritte sind ergänzt."
  ],
  "img": "img/glasnudelsalat.jpg",
  "credit": {
   "text": "Wikimedia Commons · Takeaway · CC BY-SA 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Yam_wun_sen.JPG"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "sommerrollen",
  "added": "2026-11-25",
  "name": "Sommerrollen mit Erdnusssoße",
  "region": "Asiatisch",
  "yld": 6,
  "yunit": "Rollen",
  "min": 20,
  "tags": [
   "Vegan",
   "Schnell"
  ],
  "ing": [
   "6 Reispapierblätter",
   "1 Avocado",
   "1 Gurke",
   "3 kleine Karotten",
   "1 Mango",
   "3 Frühlingszwiebeln",
   "1 Handvoll Rotkohl (roh)",
   "6 Radieschen",
   "250 g fester Tofu",
   "1 TL Sesamöl",
   "1 EL Sojasoße",
   "1 TL Sesam",
   "# Erdnusssoße",
   "4 EL ungesüßtes Erdnussmus",
   "2 TL Sojasoße",
   "1 Knoblauchzehe, gepresst",
   "3–4 EL warmes Wasser",
   "½ TL Sriracha"
  ],
  "steps": [
   "Gemüse und Mango in dünne Streifen, Radieschen in Scheiben, Frühlingszwiebeln in Ringe schneiden.",
   "Tofu in Streifen schneiden, in Sesamöl anbraten, mit Sojasoße ablöschen, knusprig braten und mit Sesam bestreuen.",
   "Reispapier kurz in Wasser einweichen (nicht zu lange), füllen und fest einrollen.",
   "Für die Soße alle Zutaten glatt rühren und zu den Rollen servieren."
  ],
  "links": [
   [
    "veganheaven.de",
    "https://veganheaven.de/Rezepte/sommerrollen-mit-erdnusssauce/"
   ]
  ],
  "img": "img/sommerrollen.jpg",
  "credit": {
   "text": "veganheaven.de",
   "url": "https://veganheaven.de/Rezepte/sommerrollen-mit-erdnusssauce/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "syrniki",
  "added": "2026-11-25",
  "name": "Syrniki (Quarkpfannkuchen)",
  "region": "Osteuropäisch",
  "yld": 10,
  "yunit": "Stück",
  "min": 30,
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "400 g Tworog (oder trockener Quark)",
   "2 Eier",
   "40 g Zucker",
   "Vanille",
   "1 Prise Salz",
   "ca. 80 g Mehl",
   "Mehl zum Wälzen",
   "Pflanzenöl zum Braten"
  ],
  "steps": [
   "Tworog mit einer Gabel zerdrücken.",
   "Eier, Zucker, Vanille und Salz unterrühren.",
   "Nach und nach Mehl einarbeiten, bis eine klebrige, nicht zu trockene Masse entsteht (Menge hängt von der Feuchtigkeit des Quarks ab).",
   "Ca. 10 Kugeln formen, etwas flach drücken und in Mehl wälzen.",
   "In Öl bei schwacher bis mittlerer Hitze von beiden Seiten goldbraun braten."
  ],
  "links": [
   [
    "inspirationforall.de",
    "https://www.inspirationforall.de/syrniki-quarkpfannkuchen-sirniki-rezept/"
   ]
  ],
  "img": "img/syrniki.jpg",
  "credit": {
   "text": "inspirationforall.de",
   "url": "https://www.inspirationforall.de/syrniki-quarkpfannkuchen-sirniki-rezept/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "apfel-spekulatius-creme",
  "added": "2026-11-25",
  "name": "Apfel-Spekulatius-Creme (Weihnachtsdessert)",
  "region": "Weihnachtsessen",
  "yld": 8,
  "min": 15,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "1 Pck. Apfelkompott mit Apfelstückchen",
   "1 Tasse Rosinen",
   "2 cl Rum",
   "1 TL Zimt",
   "400 g Frischkäse",
   "400 g Sahne",
   "100 g Zucker",
   "1 Pck. Vanillezucker",
   "10 Gewürzspekulatius",
   "1 Pck. Sahnesteif"
  ],
  "steps": [
   "Rosinen am Vortag in Rum einlegen.",
   "Rosinen, Zimt und Apfelkompott vermengen.",
   "Sahne mit Sahnesteif leicht anschlagen (nicht zu fest). Mit Frischkäse, Vanillezucker und Zucker vermengen.",
   "In eine Schüssel schichten: unten die Apfelmasse, darauf die Creme. Mindestens 2 Stunden kühlen.",
   "Kurz vor dem Servieren die Spekulatius sehr fein darüberbröseln."
  ],
  "variants": [
   "Joghurt-Zimt-Creme (4 Personen): 250 g Joghurt, 100 g Mascarpone, 1 Pck. echter Vanillezucker, ¼ TL Zimt, 1 EL Honig"
  ],
  "notes": [
   "Große Menge laut Notiz: 2 kg Apfelmus ohne Stückchen, 2 kg Äpfel, Zitrone, 2 l Sahne, 2 kg Frischkäse – Apfelmus war zu wenig!",
   "Salat-Notiz auf dem Blatt: 1 l Crème fraîche, 2 l Joghurt.",
   "Einkaufsliste aus Trello: Äpfel, Apfelmus, Sahne, Frischkäse, Spekulatiusbrösel."
  ],
  "img": "img/apfel-spekulatius-creme.jpg",
  "credit": {
   "text": "Wikimedia Commons · Turku Gingerbread from Finland · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Saint_Nicholas_Speculaas_(6465422349).jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pilzgulasch",
  "added": "2026-11-25",
  "name": "Pilzgulasch",
  "region": "Weihnachtsessen",
  "yld": 2,
  "min": 35,
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "15 g getrocknete Pilze",
   "250 g frische Pilze, gemischt",
   "1 Zwiebel",
   "1 Knoblauchzehe",
   "Butter",
   "1 EL Tomatenmark",
   "1 TL Paprikapulver edelsüß",
   "1 TL Paprikapulver rosenscharf",
   "75 ml Weißwein",
   "150 ml Gemüsebrühe",
   "½ TL Sojasoße",
   "100 g Crème fraîche",
   "½ TL Speisestärke",
   "Salz",
   "Pfeffer",
   "½ Bund Petersilie",
   "2 Stiele Schnittlauch"
  ],
  "steps": [
   "Pilze putzen und grob zerkleinern. Zwiebel und Knoblauch fein hacken.",
   "Butter in einer tiefen Pfanne erhitzen, Zwiebel und Knoblauch glasig schwitzen. Pilze portionsweise zugeben und anbraten.",
   "Tomatenmark zugeben und anrösten, dann Paprikapulver einrühren.",
   "Mit Weißwein ablöschen und etwas einkochen lassen. Gemüsebrühe und Sojasoße zugießen und 10–15 Minuten köcheln.",
   "Crème fraîche einrühren. Speisestärke mit etwas kaltem Wasser anrühren, zufügen und aufkochen lassen.",
   "Mit Salz und Pfeffer abschmecken und mit gehackten Kräutern servieren."
  ],
  "notes": [
   "Passt zu Semmelknödeln und Rotkraut mit Maronen."
  ],
  "img": "img/pilzgulasch.jpg",
  "credit": {
   "text": "Wikimedia Commons · MartinThoma · CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Pilzragout-mit-Reis.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "rotkraut-maronen",
  "added": "2026-11-25",
  "name": "Rotkraut mit Maronen",
  "region": "Weihnachtsessen",
  "yld": null,
  "min": 10,
  "tags": [
   "Schnell",
   "Vegan"
  ],
  "ing": [
   "1 Packung Rotkraut (fertig)",
   "1 Packung Maronen (vorgegart)"
  ],
  "steps": [
   "Packung auf, anbraten – fertig."
  ],
  "img": "img/rotkraut-maronen.jpg",
  "credit": {
   "text": "Wikimedia Commons · MOs810 · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Modra_kapusta_po_poznansku.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "semmelknoedel",
  "added": "2026-11-25",
  "name": "Semmelknödel",
  "region": "Weihnachtsessen",
  "yld": 15,
  "yunit": "kleine Knödel",
  "min": 60,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "500 g Semmelwürfel / trockenes Brot (ca. 9 Semmeln)",
   "500 ml Milch",
   "50 g Butter",
   "1 große Zwiebel",
   "2 TL Knoblauchpaste oder 1–2 Knoblauchzehen",
   "4 Eier",
   "2 EL gehackte Kräuter (Petersilie, Schnittlauch u. a.)",
   "Salz, Pfeffer"
  ],
  "steps": [
   "Milch erwärmen und über die Semmelwürfel gießen.",
   "Zwiebel fein würfeln und mit Knoblauch in Butter andünsten.",
   "Zwiebeln, Eier und Kräuter zu den Semmeln geben, salzen, pfeffern und gut verkneten.",
   "Masse 30–60 Minuten in den Kühlschrank stellen.",
   "15 kleine oder 8–10 große Knödel formen und in siedendem Salzwasser 10–15 Minuten gar ziehen lassen."
  ],
  "img": "img/semmelknoedel.jpg",
  "credit": {
   "text": "Wikimedia Commons · Kobako · CC BY-SA 2.5",
   "url": "https://commons.wikimedia.org/wiki/File:Semmelkn%C3%B6del.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "alternative-hauptgerichte",
  "added": "2026-11-25",
  "name": "Alternative Hauptgerichte (Weihnachten)",
  "region": "Weihnachtsessen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Gefüllter Kürbisbraten mit Maronen, Spinat und Reis (erledigt)",
   "Knödel? Nein! Kaufen? Vielleicht (erledigt)",
   "Rotkraut mit Maronen?",
   "Ofen-Raclette auf Süßkartoffeln",
   "Wurzelgemüse-Tatin mit kandierten Nüssen und Blauschimmelkäse"
  ],
  "links": [
   [
    "Gefüllter Kürbisbraten (lecker.de)",
    "https://www.lecker.de/gefuellter-kuerbisbraten-mit-maronen-spinat-reis-71121.html"
   ],
   [
    "Ofen-Raclette auf Süßkartoffeln (lecker.de)",
    "https://www.lecker.de/ofen-raclette-auf-suesskartoffeln-80853.html"
   ],
   [
    "Root vegetable tatin (bbcgoodfood.com)",
    "https://www.bbcgoodfood.com/recipes/root-vegetable-tatin-candied-nuts-blue-cheese"
   ]
  ],
  "img": "img/alternative-hauptgerichte.jpg",
  "credit": {
   "text": "bbcgoodfood.com",
   "url": "https://www.bbcgoodfood.com/recipes/root-vegetable-tatin-candied-nuts-blue-cheese"
  },
  "origin": "Trello"
 },
 {
  "slug": "blaetterteig-dreiecke-spinat-feta",
  "added": "2026-11-25",
  "name": "Blätterteig-Dreiecke mit Spinat und Feta",
  "region": "Backen & Süßes",
  "yld": null,
  "min": 50,
  "tags": [
   "Ofengericht",
   "Vegetarisch"
  ],
  "ing": [
   "1 Pck. Blätterteig",
   "300 g gehackter TK-Spinat",
   "4 EL geriebener Cheddar",
   "150 g zerkrümelter Feta",
   "1 kleine Zwiebel, gehackt",
   "2 Eier",
   "Öl"
  ],
  "steps": [
   "Zwiebel in Öl glasig braten, aufgetauten Spinat zugeben und kurz dünsten. Überschüssige Flüssigkeit abgießen, Käse und 1 verquirltes Ei untermischen.",
   "Blätterteig in ca. 10 × 10 cm große Quadrate schneiden, mit Spinat füllen und zu Dreiecken klappen.",
   "Mit dem zweiten verquirlten Ei bestreichen und bei 175 °C Umluft ca. 20 Minuten goldgelb backen."
  ],
  "notes": [
   "Füllung lässt sich gut vorbereiten und kalt stellen. Die Spinatmenge reicht auch für mehr als eine Packung Teig."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/1044791209447686/Blaetterteig-Dreiecke-mit-Spinat-und-Feta.html"
   ]
  ],
  "img": "img/blaetterteig-dreiecke-spinat-feta.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/1044791209447686/Blaetterteig-Dreiecke-mit-Spinat-und-Feta.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kanelbullar",
  "added": "2026-11-25",
  "name": "Kanelbullar",
  "region": "Backen & Süßes",
  "yld": null,
  "min": 210,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "# Zimtfüllung",
   "150 g Butter (zimmerwarm)",
   "100 ml brauner Zucker (Farinsocker)",
   "100 g Zucker",
   "5 TL gemahlener Zimt",
   "2 TL Maisstärke",
   "1 EL Wasser",
   "# Hefeteig",
   "50 g frische Hefe",
   "500 ml Milch (zimmerwarm)",
   "1 EL gemahlener Zimt",
   "250 g Butter",
   "200 ml Zucker",
   "1000 g Weizenmehl",
   "1 TL Salz",
   "# Zum Bestreichen",
   "1 Ei",
   "1 Prise Salz",
   "1 EL Wasser",
   "Hagelzucker zum Bestreuen",
   "# Zuckersirup",
   "200 ml Wasser",
   "100 ml Zucker"
  ],
  "steps": [
   "# Zimtfüllung",
   "Alle Zutaten für die Füllung zu einer gleichmäßigen, streichfähigen Masse verrühren.",
   "# Hefeteig",
   "Hefe in eine Schüssel bröseln, Milch zugeben und verrühren, bis sich die Hefe gelöst hat.",
   "Zimt, Butter in Stücken, Zucker und die Hälfte des Mehls zugeben und vermengen.",
   "Salz zugeben und nach Bedarf mehr Mehl einkneten, bis ein weicher Teig entsteht.",
   "Mindestens 10 Minuten gründlich kneten (Maschine auf niedriger Stufe oder von Hand etwas länger).",
   "Auf bemehlter Fläche zu einem Rechteck von ca. 30 × 40 cm ausrollen.",
   "Füllung gleichmäßig verstreichen. Rechteck längs zur Hälfte falten und andrücken, sodass keine Luftblasen bleiben.",
   "In ca. 1 cm breite Streifen schneiden.",
   "Jeden Streifen um die Finger wickeln, unten einschlagen und so die typische Knotenform („nystan“) formen.",
   "Auf ein Blech mit Backpapier setzen, abdecken und 2–3 Stunden gehen lassen, bis der Teig beim Eindrücken leicht zurückfedert.",
   "# Backen",
   "Ofen auf 200 °C Ober-/Unterhitze vorheizen.",
   "Ei, Salz und Wasser verquirlen, Schnecken bestreichen und mit Hagelzucker bestreuen.",
   "Auf mittlerer Schiene ca. 15 Minuten goldbraun backen.",
   "# Zuckersirup",
   "Währenddessen Wasser und Zucker erhitzen, bis sich der Zucker gelöst hat.",
   "Die heißen Schnecken sofort mit dem Sirup bestreichen – das hält sie saftig und macht sie glänzend."
  ],
  "links": [
   [
    "Video-Anleitung (YouTube)",
    "https://www.youtube.com/watch?v=1TynVAu2J1g"
   ],
   [
    "koket.se (schwedisch)",
    "https://www.koket.se/saftigaste-kanelbullarna"
   ]
  ],
  "img": "img/kanelbullar.jpg",
  "credit": {
   "text": "koket.se",
   "url": "https://www.koket.se/saftigaste-kanelbullarna"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "nusskranz",
  "added": "2026-11-25",
  "name": "Kuchen ohne schlechtes Gewissen (Nusskranz)",
  "region": "Backen & Süßes",
  "yld": 14,
  "yunit": "Stück",
  "min": 135,
  "kcal": "290 kcal",
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "# Teig (Springform 22 cm mit Rohreinsatz)",
   "½ Würfel Hefe (21 g)",
   "⅛ l lauwarme Milch",
   "50 g Zucker",
   "1 Ei",
   "1 Prise Salz",
   "400 g Mehl",
   "70 g weiche Butter",
   "# Füllung",
   "150 g gemahlene Haselnüsse",
   "50 g Rosinen",
   "50 g Sultaninen",
   "50 g Zucker",
   "1 Ei",
   "1 TL Vanillezucker",
   "# Außerdem",
   "Mehl für die Arbeitsfläche",
   "Butterschmalz für die Form",
   "60 g Puderzucker",
   "3 TL Zitronensaft",
   "1 Messerspitze gemahlener Zimt"
  ],
  "steps": [
   "Hefe mit der Milch und 1 TL vom Zucker verrühren und ca. 15 Minuten gehen lassen.",
   "Restlichen Zucker, Ei und Salz mit der Hefemilch verrühren, Mehl darübersieben und Butter zugeben.",
   "Alles ca. 10 Minuten kneten (Hände oder Küchenmaschine, niedrigste Stufe). Zugedeckt an einem warmen Ort ca. 45 Minuten gehen lassen, bis sich das Volumen verdoppelt hat.",
   "Für die Füllung Nüsse, Rosinen, Sultaninen und Zucker mit Ei und Vanillezucker mischen.",
   "Backofen auf 200 °C vorheizen.",
   "Teig nochmals kräftig kneten, auf bemehlter Fläche ca. 40 × 40 cm ausrollen, mit der Nussmasse bestreichen und zu einer Rolle formen. Form fetten, Teig hineinlegen, Enden zusammendrücken und zugedeckt ca. 15 Minuten gehen lassen.",
   "Auf mittlerer Schiene ca. 30 Minuten backen, Stäbchenprobe machen.",
   "Kranz etwas abkühlen lassen und auf ein Kuchengitter stürzen. Puderzucker mit Zitronensaft und Zimt verrühren und den Kranz damit bestreichen."
  ],
  "variants": [
   "Hefeschnecken: Teigrolle wie beschrieben vorbereiten, ca. 2 cm breite Scheiben abschneiden, auf ein gefettetes Blech legen, ca. 15 Minuten gehen lassen und bei 200 °C ca. 15 Minuten backen. Nach dem Abkühlen glasieren."
  ],
  "notes": [
   "Pro Stück ca. 290 kcal, 5 g Eiweiß, 12 g Fett, 41 g Kohlenhydrate (bei 14 Stück).",
   "Zubereitung ca. 2¼ Stunden, davon 1¼ Stunden Ruhezeit."
  ],
  "img": "img/nusskranz.jpg",
  "credit": {
   "text": "Wikimedia Commons · IEDAFHBG · Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Hefezopf-5er.JPG"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "scones",
  "added": "2026-11-25",
  "name": "Scones",
  "region": "Backen & Süßes",
  "yld": 9,
  "yunit": "Stück",
  "min": 35,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "250 g Mehl",
   "1 EL Backpulver",
   "1 EL Zucker",
   "½ TL Salz",
   "Zitronenschale",
   "60 g kalte Butter",
   "150 ml Vollmilch",
   "1 Ei zum Bestreichen"
  ],
  "steps": [
   "Backofen auf 190 °C Ober-/Unterhitze vorheizen, Blech mit Backpapier auslegen.",
   "Mehl, Backpulver, Zucker und Salz mischen, Zitronenschale hineinreiben.",
   "Kalte Butter in Stücken mit den Fingern unter das Mehl reiben, bis eine Konsistenz wie krümeliger Sand entsteht (oder mit der Küchenmaschine).",
   "In der Mitte eine Mulde formen, Milch hineingießen und mit einer Gabel das Mehl unterheben, bis sich der Teig verbindet.",
   "Arbeitsfläche leicht bemehlen, Teig daraufgeben und mit Mehl bestäuben.",
   "Teig 3 cm dick ausrollen und mit einem runden Ausstecher (6 cm) ca. 9 Scones ausstechen.",
   "Auf das Blech setzen und mit verquirltem Ei bestreichen.",
   "Auf mittlerer Schiene 15–20 Minuten backen."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/3195661475664860/Klassische-Scones.html"
   ],
   [
    "bbcgoodfood.com",
    "https://www.bbcgoodfood.com/recipes/classic-scones-jam-clotted-cream"
   ]
  ],
  "img": "img/scones.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/3195661475664860/Klassische-Scones.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "zimtschnecken-thermomix",
  "added": "2026-11-25",
  "name": "Zimtschnecken (Thermomix)",
  "region": "Backen & Süßes",
  "yld": null,
  "min": 240,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "# Hefeteig",
   "20 g frische Hefe (oder 7 g Trockenhefe)",
   "100 g Wasser",
   "70 g Zucker",
   "700 g Mehl",
   "200 g Milch",
   "70 g neutrales Öl",
   "2 Eier (M)",
   "1 gehäufter TL Salz",
   "# Füllung",
   "190 g brauner Zucker",
   "120 g kalte Butter in Stücken",
   "2–3 TL Zimt",
   "# Glasur",
   "250 g Zucker",
   "30 g flüssige Butter",
   "Wasser nach Bedarf"
  ],
  "steps": [
   "Hefe, Wasser und 10 g Zucker 2 Min./37 °C/Stufe 1 vermischen.",
   "Restlichen Zucker und übrige Teigzutaten zugeben und 5 Min. im Modus „Teig kneten“ verarbeiten.",
   "Teig rund formen, mit Mehl bestäuben und im Ofen bei eingeschaltetem Licht ca. 2 Stunden gehen lassen. Kurz durchkneten und nochmals 1 Stunde gehen lassen.",
   "Teig rechteckig ausrollen.",
   "Braunen Zucker, Zimt und Butter 20 Sek./Stufe 5 vermischen und auf dem Teig verteilen.",
   "Von der Längsseite aufrollen, in 3–4 cm dicke Scheiben schneiden und mit der Schnittseite nach unten aufs Blech setzen. Nochmals 20 Minuten gehen lassen.",
   "Ofen auf 170 °C Umluft vorheizen und ca. 15 Minuten backen.",
   "Zucker 20 Sek./Stufe 10 zu Puderzucker mahlen, mit Butter und etwas Wasser zu einer zähen Glasur verrühren und die heißen Schnecken damit bestreichen."
  ],
  "notes": [
   "Der zweite Link auf der Trello-Karte (a-matter-of-taste.de) wurde vom Virenscanner als schädlich gemeldet und ist deshalb nicht übernommen."
  ],
  "links": [
   [
    "rezeptwelt.de",
    "https://www.rezeptwelt.de/backen-suess-rezepte/zimtschnecken-cinnamon-rolls/rc4aaw4b-5a367-864397-cfcd2-wqkje2du"
   ]
  ],
  "img": "img/zimtschnecken-thermomix.jpg",
  "credit": {
   "text": "rezeptwelt.de",
   "url": "https://www.rezeptwelt.de/backen-suess-rezepte/zimtschnecken-cinnamon-rolls/rc4aaw4b-5a367-864397-cfcd2-wqkje2du"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "zitronenmuffins",
  "added": "2026-11-25",
  "name": "Zitronenmuffins",
  "region": "Backen & Süßes",
  "yld": 12,
  "yunit": "Muffins",
  "min": 45,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "# Teig",
   "150 g weiche Butter",
   "120 g Zucker (80 g ging auch)",
   "1 Pck. Vanillezucker",
   "2 Eier (M)",
   "2 Zitronen",
   "1 Prise Salz",
   "250 g Weizenmehl (Type 405)",
   "2 TL Backpulver",
   "# Guss",
   "3 EL Zitronensaft",
   "100 g Puderzucker",
   "evtl. Zitronenabrieb als Deko"
  ],
  "steps": [
   "Butter mit Zucker und Vanillezucker verrühren. Eier nach und nach unterrühren. Schale der Zitronen abreiben und den Saft auspressen, beides zur Butter-Zucker-Mischung geben und verrühren. Salz mit Mehl und Backpulver mischen, zum Teig geben und unterrühren.",
   "Ofen auf 180 °C (Umluft 160 °C) vorheizen. Muffinblech mit Förmchen auslegen. Teig mit einem Eisportionierer oder zwei Teelöffeln verteilen und ca. 25 Minuten backen. Vollständig abkühlen lassen.",
   "Für den Guss Zitronensaft mit Puderzucker glatt rühren (bei Bedarf mehr Saft oder Zucker), mit einem Teelöffel auf den Muffins verteilen und fest werden lassen."
  ],
  "links": [
   [
    "einfachbacken.de",
    "https://www.einfachbacken.de/rezepte/zitronenmuffins-schnell-einfach"
   ]
  ],
  "img": "img/zitronenmuffins.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "brot",
  "added": "2026-11-25",
  "name": "Brot",
  "region": "Backen & Süßes",
  "kind": "note",
  "tags": [],
  "notes": [
   "Allgemeine Infos und Anleitung als Video (YouTube)."
  ],
  "links": [
   [
    "Video-Anleitung (YouTube)",
    "https://www.youtube.com/watch?v=KmMySW-6Q-o"
   ]
  ],
  "img": "img/brot.jpg",
  "credit": {
   "text": "Wikimedia Commons · Tomascastelazo · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Home_made_sour_dough_bread.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "apfelkuechle-boskoop",
  "added": "2026-11-25",
  "name": "Apfelküchle (Boskoop, 1 Portion)",
  "region": "Dessert",
  "yld": 1,
  "min": 30,
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "90 g Mehl",
   "1 Ei",
   "1 Prise Salz",
   "25 g Zucker",
   "75 ml Milch",
   "2 große säuerliche Äpfel (z. B. Boskoop)",
   "4 EL Pflanzenöl"
  ],
  "steps": [
   "Mehl, Ei, Salz, Zucker und Milch zu einem dicklichen Teig verrühren.",
   "Äpfel schälen, Kerngehäuse ausstechen und in dünne Ringe schneiden.",
   "Ringe durch den Teig ziehen und etwas abtropfen lassen.",
   "In Öl bei mittlerer Hitze portionsweise goldbraun braten und kurz auf Küchenpapier abtropfen lassen. Ergibt 12–16 Stück."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/601721159943670/Apfelkuechle.html"
   ]
  ],
  "img": "img/apfelkuechle-boskoop.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/601721159943670/Apfelkuechle.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "apfelkuechle",
  "added": "2026-11-25",
  "name": "Apfelküchle mit Zimtzucker",
  "region": "Dessert",
  "yld": 4,
  "min": 35,
  "kcal": "383 kcal",
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "2 Äpfel (z. B. Wellant, Gala, Elstar)",
   "2 Eier (M)",
   "150 g Mehl (Type 405)",
   "100 ml Milch",
   "60 g Zucker (40 g oder weniger geht auch)",
   "1 Pck. Vanillezucker",
   "¼ TL Backpulver",
   "1 Prise Salz",
   "Butterschmalz zum Ausbacken",
   "3 TL Zucker + 1 TL Zimt"
  ],
  "steps": [
   "Mehl, Zucker, Milch, Eier, Vanillezucker, Backpulver und Salz zu einem glatten Teig verrühren und 15 Minuten ruhen lassen.",
   "Äpfel schälen, Kerngehäuse ausstechen und in 1 cm dicke Ringe schneiden.",
   "Etwas Butterschmalz in einer beschichteten Pfanne erhitzen. Je 2 EL Teig in die Pfanne geben, sofort einen Apfelring darauflegen und mit weiteren 2 EL Teig bedecken.",
   "Nach ca. 1 Minute wenden und eine weitere Minute backen.",
   "Zucker und Zimt mischen und die Küchle damit bestreuen."
  ],
  "links": [
   [
    "emmikochteinfach.de",
    "https://emmikochteinfach.de/apfelkuechle/"
   ]
  ],
  "img": "img/apfelkuechle.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "bananen-pancakes",
  "added": "2026-11-25",
  "name": "Bananen-Pancakes",
  "region": "Dessert",
  "yld": 12,
  "yunit": "Pancakes",
  "min": 40,
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "1 reife Banane (ca. 150 g)",
   "2 Eier (M)",
   "1 EL Zucker",
   "1 Pck. Vanillezucker",
   "1 Prise Salz",
   "½ TL gemahlener Zimt",
   "200 g Dinkelmehl (Type 630, alternativ Weizenmehl 405)",
   "1 TL Backpulver",
   "150 ml Milch",
   "Butter zum Ausbacken",
   "2 Bananen und Ahornsirup zum Servieren"
  ],
  "steps": [
   "Banane mit einer Gabel zu Mus zerdrücken. Eier mit Zucker, Vanillezucker, Salz und Zimt schaumig schlagen.",
   "Mehl mit Backpulver mischen und abwechselnd mit der Milch unterrühren, zuletzt das Bananenmus zugeben.",
   "Butter in einer Pfanne erhitzen und je 3–4 EL Teig zu ca. 8 cm großen Pancakes von beiden Seiten goldbraun backen.",
   "Mit Bananenscheiben und Ahornsirup servieren."
  ],
  "links": [
   [
    "einfachbacken.de",
    "https://www.einfachbacken.de/rezepte/bananen-pancakes-so-werden-sie-besonders-fluffig"
   ]
  ],
  "img": "img/bananen-pancakes.jpg",
  "credit": {
   "text": "einfachbacken.de",
   "url": "https://www.einfachbacken.de/rezepte/bananen-pancakes-so-werden-sie-besonders-fluffig"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "fondant-au-chocolat",
  "added": "2026-11-25",
  "name": "Fondant au Chocolat",
  "region": "Dessert",
  "yld": 4,
  "yunit": "Förmchen",
  "min": 35,
  "tags": [
   "Vegetarisch"
  ],
  "ing": [
   "230 g Zartbitterschokolade",
   "120 g Butter",
   "50 g Mehl",
   "4 mittelgroße Eier",
   "80 g Zucker",
   "1 TL Vanilleextrakt",
   "1 Prise Salz",
   "1–2 TL stark gebrühter Espresso"
  ],
  "steps": [
   "Schokolade mit der Butter im Wasserbad schmelzen und beiseitestellen. Salz unter das Mehl mischen.",
   "Eier in einer großen Schüssel mit dem Handmixer schaumig schlagen, dabei nach und nach den Zucker zugeben.",
   "Vanilleextrakt und Espresso unter die abgekühlte Schokomischung rühren (abgekühlt, damit die Eier nicht stocken – Eigelb gerinnt ab ca. 65 °C).",
   "Schokomischung behutsam unter die Eier heben, nur bis alles gleichmäßig verteilt ist, damit möglichst viel Luft erhalten bleibt. Dann das Mehl ebenso kurz unterheben.",
   "Teig in gefettete Soufflé- oder Muffinförmchen füllen. Lässt sich gut vorbereiten und im Kühlschrank aufbewahren.",
   "Bei 190 °C Ober-/Unterhitze backen: bei 7 cm Förmchen, ca. 4 cm hoch gefüllt, 15,5 Minuten (Teig aus dem Kühlschrank 16–16,5 Minuten). Backzeit selbst testen – sie entscheidet über den flüssigen Kern."
  ],
  "notes": [
   "Rezept stammt aus einem PDF in der Trello-Karte."
  ],
  "img": "img/fondant-au-chocolat.jpg",
  "credit": {
   "text": "Wikimedia Commons · FotoosVanRobin from Netherlands · CC BY-SA 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Chocolate_Fondant.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "griessbrei",
  "added": "2026-11-25",
  "name": "Grießbrei",
  "region": "Dessert",
  "yld": 2,
  "min": 10,
  "tags": [
   "Schnell",
   "Vegetarisch"
  ],
  "ing": [
   "500 ml Milch",
   "(2 EL Zucker)",
   "1 Pck. Vanillezucker",
   "1 Prise Salz",
   "(Abrieb einer Zitrone)",
   "50 g Weichweizengrieß"
  ],
  "steps": [
   "Milch mit Zucker, Vanillezucker, Salz und Zitronenabrieb unter Rühren erhitzen.",
   "Grieß einrühren und unter Rühren aufkochen.",
   "Herd aus und zugedeckt 5 Minuten quellen lassen. Mit frischem Obst servieren."
  ],
  "links": [
   [
    "einfachbacken.de",
    "https://www.einfachbacken.de/rezepte/griessbrei-einfaches-rezept-ohne-ei"
   ]
  ],
  "img": "img/griessbrei.jpg",
  "credit": {
   "text": "einfachbacken.de",
   "url": "https://www.einfachbacken.de/rezepte/griessbrei-einfaches-rezept-ohne-ei"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kaiserschmarrn",
  "added": "2026-11-25",
  "name": "Kaiserschmarrn",
  "region": "Dessert",
  "yld": 4,
  "min": 40,
  "kcal": "383 kcal",
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "30 g Rosinen",
   "2 EL Rum",
   "4 Eier, getrennt",
   "30 g Zucker",
   "1 Prise Salz",
   "1 Pck. Vanillezucker",
   "375 ml Milch",
   "125 g Mehl",
   "40 g Butter",
   "Puderzucker"
  ],
  "steps": [
   "Rosinen 30 Minuten in Rum einweichen.",
   "Eigelb, Zucker, Salz und Vanillezucker hellgelb und cremig schlagen. Milch und nach und nach Mehl unterrühren, Rosinen zugeben. Eiweiß sehr steif schlagen und vorsichtig unterheben.",
   "Butter in einer Pfanne erhitzen, Teig einfüllen und bei kleiner Hitze braten, bis die Unterseite leicht gebräunt ist. Immer wieder wenden und dabei in Stücke zerreißen.",
   "Mit Puderzucker bestreuen, dazu Zwetschgenröster oder Kompott."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/58361021449431/Kaiserschmarrn.html"
   ]
  ],
  "img": "img/kaiserschmarrn.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/58361021449431/Kaiserschmarrn.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "milchreis",
  "added": "2026-11-25",
  "name": "Milchreis",
  "region": "Dessert",
  "yld": 4,
  "min": 45,
  "kcal": "469 kcal",
  "tags": [
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "1 EL Butter",
   "250 g Milchreis",
   "1 l Vollmilch (zimmerwarm)",
   "4 EL Zucker",
   "1 Vanilleschote (oder 1 Pck. Vanillezucker)",
   "Zimtzucker, Apfelmus, Rote Grütze oder frisches Obst"
  ],
  "steps": [
   "In einem großen Topf Butter schmelzen und den Reis kurz darin anschwitzen.",
   "Milch und Zucker zugeben, Vanillemark und Schote (oder Vanillezucker) dazugeben. Unter vorsichtigem Rühren einmal aufkochen, ohne dass etwas ansetzt.",
   "Hitze reduzieren und zugedeckt ca. 30 Minuten leicht köcheln lassen, nach etwa 15 Minuten umrühren.",
   "Warm oder kalt servieren, mit Zimtzucker, Apfelmus, Roter Grütze oder Obst."
  ],
  "links": [
   [
    "chefkoch.de",
    "https://www.chefkoch.de/rezepte/1153081221555008/Der-perfekte-Milchreis-Grundrezept.html"
   ]
  ],
  "img": "img/milchreis.jpg",
  "credit": {
   "text": "chefkoch.de",
   "url": "https://www.chefkoch.de/rezepte/1153081221555008/Der-perfekte-Milchreis-Grundrezept.html"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "pfannkuchenteig",
  "added": "2026-11-25",
  "name": "Pfannkuchen (Grundteig)",
  "region": "Dessert",
  "yld": 8,
  "yunit": "Stück",
  "min": 30,
  "tags": [
   "Vegetarisch",
   "Pfanne"
  ],
  "ing": [
   "500 ml Milch",
   "250 g Mehl",
   "3 Eier",
   "1 Prise Salz",
   "1 Prise Zucker",
   "Butter oder Öl zum Ausbacken"
  ],
  "steps": [
   "Milch und Mehl erst glatt verrühren.",
   "Eier, Salz und Zucker unterrühren und den Teig kurz ruhen lassen.",
   "In einer heißen Pfanne mit etwas Fett dünne Pfannkuchen von beiden Seiten goldbraun backen."
  ],
  "links": [
   [
    "lecker.de",
    "https://www.lecker.de/pfannkuchenteig-das-einfache-grundrezept-51055.html"
   ]
  ],
  "img": "img/pfannkuchenteig.jpg",
  "credit": {
   "text": "Wikimedia Commons · Jan Homann · Public domain",
   "url": "https://commons.wikimedia.org/wiki/File:Eierkuchen_mit_Zucker.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "porridge",
  "added": "2026-11-25",
  "name": "Porridge",
  "region": "Dessert",
  "yld": 4,
  "min": 10,
  "tags": [
   "Schnell",
   "Vegetarisch"
  ],
  "ing": [
   "160 g Haferflocken (Porridge Oats)",
   "600 ml Milch (oder Pflanzendrink oder Wasser)",
   "1 Prise Meersalz"
  ],
  "steps": [
   "Haferflocken und Milch (oder Pflanzendrink bzw. Wasser) in einen großen Topf auf mittlere Hitze geben.",
   "Eine Prise Meersalz zufügen und mit einem Holzlöffel umrühren.",
   "Auf kleiner Flamme 5–6 Minuten unter Rühren simmern lassen, bis es glatt und cremig ist. Für flüssigeres Porridge einen Schuss mehr Milch oder Wasser zugeben.",
   "Nach Belieben mit Toppings verfeinern: frisches Obst, Nüsse, Samen, Honig."
  ],
  "variants": [
   "Apfel mit Honig und Brombeeren",
   "Banane mit Zimt und Mandeln"
  ],
  "img": "img/porridge.jpg",
  "credit": {
   "text": "Flickr · Ruth and Dave · CC BY 2.0",
   "url": "https://www.flickr.com/photos/95142644@N00/26253030424"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "fruehstuecksei",
  "added": "2026-11-25",
  "name": "Frühstücksei – Kochzeiten",
  "region": "Sonstiges",
  "yld": null,
  "min": 10,
  "tags": [
   "Schnell",
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "Eier Größe M"
  ],
  "steps": [
   "Eier am stumpfen Ende anstechen und am besten auf Zimmertemperatur bringen.",
   "Mit einem Löffel in leicht kochendes Wasser legen, Hitze reduzieren und sanft köcheln lassen.",
   "Nach der gewünschten Zeit herausnehmen und kalt abschrecken."
  ],
  "notes": [
   "4 Min.: Eiweiß geronnen, Eigelb flüssig",
   "5 Min.: Eiweiß fest, Eigelb weich",
   "6–7 Min.: Eiweiß fest, Eigelb in der Mitte weich",
   "7–9 Min.: Eigelb cremig bzw. wachsweich",
   "10–12 Min.: komplett schnittfest",
   "Größe L: ca. 30 Sek. länger, Größe S: ca. 30 Sek. kürzer."
  ],
  "links": [
   [
    "stuttgarter-zeitung.de",
    "https://www.stuttgarter-zeitung.de/inhalt.eier-kochen-kochzeiten-uebersicht-mhsd.3ea8b80e-40dd-499b-a10a-a4193efa8b4e.html"
   ]
  ],
  "img": "img/fruehstuecksei.jpg",
  "credit": {
   "text": "Wikimedia Commons · Wikisearcher · CC BY-SA 3.0",
   "url": "https://commons.wikimedia.org/wiki/File:Boiled_eggs,_increasing_in_boiling_time_from_left_to_right.jpg"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kichererbsen-burger",
  "added": "2026-11-25",
  "name": "Kichererbsen-Burger",
  "region": "Sonstiges",
  "yld": 4,
  "min": 45,
  "kcal": "425 kcal",
  "tags": [
   "Vegetarisch",
   "Ofengericht"
  ],
  "ing": [
   "1 Dose Kichererbsen (265 g abgetropft)",
   "1 Zwiebel",
   "1 Knoblauchzehe",
   "½ Bund Petersilie",
   "50 g geschrotete Leinsamen",
   "1 Ei",
   "1 EL Tomatenmark",
   "60 g zarte Haferflocken",
   "100 g Semmelbrösel",
   "Salz, Pfeffer",
   "4 TL Rapsöl",
   "4 Burgerbrötchen",
   "1 große Tomate",
   "4 Salatblätter",
   "1 EL mittelscharfer Senf",
   "8 dünne Gurkenscheiben"
  ],
  "steps": [
   "Kichererbsen abtropfen lassen. Zwiebel würfeln, Knoblauch und Petersilie hacken. Leinsamen mit 5 EL warmem Wasser verrühren. Ofen auf 200 °C Ober-/Unterhitze vorheizen.",
   "Kichererbsen pürieren und mit Zwiebel, Knoblauch, Petersilie, Ei, Tomatenmark, Haferflocken, Semmelbröseln und Leinsamen verkneten. Abschmecken und 4 Patties formen.",
   "Patties mit je 1 TL Öl einpinseln und auf dem Blech ca. 20–25 Minuten backen. Brötchen toasten, Tomate in Scheiben schneiden.",
   "Brötchen mit Senf bestreichen und mit Salat, Patty, Tomate und Gurke belegen."
  ],
  "links": [
   [
    "eatbetter.de",
    "https://www.eatbetter.de/rezepte/kichererbsen-burger-so-wuerzig-lecker"
   ]
  ],
  "img": "img/kichererbsen-burger.jpg",
  "credit": {
   "text": "eatbetter.de",
   "url": "https://www.eatbetter.de/rezepte/kichererbsen-burger-so-wuerzig-lecker"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "suesskartoffel-kichererbsen-guacamole",
  "added": "2026-11-25",
  "name": "Süßkartoffel mit Kichererbsen und Guacamole",
  "region": "Sonstiges",
  "yld": 3,
  "min": 60,
  "tags": [
   "Vegan",
   "Ofengericht",
   "Glutenfrei"
  ],
  "ing": [
   "3 Süßkartoffeln",
   "1 Dose Kichererbsen (ca. 425 g)",
   "etwas Olivenöl (optional)",
   "Tandoori-Masala (oder Paprika geräuchert, Chili, Kreuzkümmel, Kurkuma, Knoblauchpulver nach Wahl)",
   "Salz",
   "# Guacamole",
   "3 sehr reife Avocados",
   "Saft von 1 Limette",
   "2 Knoblauchzehen, fein gerieben",
   "Salz",
   "# Topping",
   "Tahini",
   "Chiliflocken"
  ],
  "steps": [
   "Süßkartoffeln im Ofen weich backen.",
   "Kichererbsen abgießen und abspülen, nach Wunsch mit etwas Olivenöl mischen. Großzügig mit Tandoori-Masala (oder eigener Gewürzmischung) und Salz würzen.",
   "Bei 200 °C ca. 20 Minuten knusprig rösten.",
   "Für die Guacamole Avocados zerdrücken und mit Limettensaft, Knoblauch und Salz mischen.",
   "Süßkartoffeln aufschneiden, mit einer Gabel etwas Fruchtfleisch aus der Mitte lösen und mit Kichererbsen füllen.",
   "Je einen Klecks Guacamole daraufgeben, mit Tahini beträufeln und mit Chiliflocken bestreuen."
  ],
  "notes": [
   "Rezept aus einem Instagram-Post (englisch), übersetzt."
  ],
  "img": "img/suesskartoffel-kichererbsen-guacamole.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "kidneybohnen-burger",
  "added": "2026-11-25",
  "name": "Veggie Burger mit Kidneybohnen",
  "region": "Sonstiges",
  "yld": 5,
  "yunit": "Patties",
  "min": 40,
  "tags": [
   "Vegan",
   "Pfanne"
  ],
  "ing": [
   "1 Dose Kidneybohnen (250 g abgetropft)",
   "1 kleine Zwiebel (85 g)",
   "1 Knoblauchzehe",
   "Öl zum Braten",
   "60 g zarte Haferflocken",
   "25 g Mehl",
   "1 EL Sojasoße",
   "½ EL Gemüsebrühe-Pulver",
   "1 EL mittelscharfer Senf",
   "2 TL Paprikapulver (z. B. geräuchert)",
   "1 TL Kreuzkümmel",
   "⅛ TL Cayennepfeffer",
   "Salz und Pfeffer"
  ],
  "steps": [
   "Kidneybohnen abtropfen lassen, nicht abspülen. Zwiebel fein würfeln, Knoblauch pressen.",
   "Zwiebel in 1 EL Öl 7 Minuten leicht bräunen, Knoblauch 1 Minute mitbraten.",
   "Bohnen mit der Gabel zerdrücken (kleine Stückchen dürfen bleiben).",
   "Zwiebeln, Haferflocken und Mehl zugeben, mit Sojasoße, Brühepulver, Senf, Paprika, Kreuzkümmel und Cayenne würzen und gut verkneten. Mit Salz und Pfeffer abschmecken.",
   "Masse einige Stunden (oder über Nacht) abgedeckt kühlen – dann lässt sie sich besser formen.",
   "5 Patties (je ca. 90 g, 8 cm) formen. In reichlich heißem Öl bei kleiner Hitze je Seite 10 Minuten braten."
  ],
  "links": [
   [
    "veggie-einhorn.de",
    "https://veggie-einhorn.de/kidneybohnen-burger/#rezeptbox"
   ]
  ],
  "img": "img/kidneybohnen-burger.jpg",
  "credit": {
   "text": "veggie-einhorn.de",
   "url": "https://veggie-einhorn.de/kidneybohnen-burger/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "veggie-burger-walnussbratling",
  "added": "2026-11-25",
  "name": "Veggie Burger mit Walnussbratling, Ziegenkäse und Feigen",
  "region": "Sonstiges",
  "yld": 4,
  "min": 20,
  "tags": [
   "Vegetarisch",
   "Schnell",
   "Pfanne"
  ],
  "ing": [
   "# Walnussbratling",
   "50 g zarte Haferflocken",
   "40 g Walnüsse",
   "1 Ei",
   "150 ml Gemüsebrühe",
   "Öl zum Braten",
   "# Außerdem",
   "4 Burger Buns",
   "1 Tomate",
   "1 rote Zwiebel",
   "1 EL Honig",
   "200 g Ziegenkäse (4 Scheiben à ca. 50 g)",
   "Romanasalat",
   "Feigenmarmelade oder -chutney"
  ],
  "steps": [
   "# Walnussbratling",
   "Walnüsse klein hacken und mit den Haferflocken mischen.",
   "Gemüsebrühe und Ei zugeben, zu einer Masse vermischen und 10 Minuten ziehen lassen.",
   "Mit feuchten Händen 4 Bratlinge formen und in Öl von beiden Seiten goldbraun braten.",
   "# Anrichten",
   "Tomate in dünne Scheiben schneiden. Zwiebel in Halbringe schneiden, kurz in Öl andünsten und mit Honig karamellisieren.",
   "Ziegenkäse in 4 dünne Scheiben schneiden.",
   "Buns mit Salat, Bratling, Tomate, Ziegenkäse, Feigenmarmelade und Zwiebeln belegen."
  ],
  "notes": [
   "In der Feigensaison: frische Feigensoße aus 4 Feigen, 2 EL Rosinen und 1 EL Honig pürieren."
  ],
  "links": [
   [
    "Original: lisaslovelyworld.de",
    "https://www.lisaslovelyworld.de/rezept-vegetarischer-burger-mit-walnussbratling-ziegenkaese-und-feigen/"
   ],
   [
    "Variante: tegut.com",
    "https://www.tegut.com/rezept/burger-mit-walnuss-bratling-ziegenkaese-feigenmarmelade.html"
   ]
  ],
  "img": "img/veggie-burger-walnussbratling.jpg",
  "credit": {
   "text": "Foto aus Trello",
   "url": null
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "ingwersirup",
  "added": "2026-11-25",
  "name": "Zitronen-Ingwersirup",
  "region": "Sonstiges",
  "yld": 1,
  "yunit": "Liter Sirup",
  "ystep": 0.25,
  "ymax": 10,
  "min": 40,
  "tags": [
   "Vegetarisch",
   "Glutenfrei"
  ],
  "ing": [
   "300 g Bio-Ingwer",
   "5 unbehandelte Bio-Zitronen",
   "500 g flüssiger Honig",
   "1 l Wasser",
   "1 Bund Thymian oder Salbei (optional)",
   "1 Prise Kurkuma (optional, färbt stark gelb)"
  ],
  "steps": [
   "Ingwer mit Schale fein hacken, nach Wunsch zusammen mit den Kräutern (Thermomix: 10 Sek./Stufe 7). Zitronen halbieren.",
   "Ingwer, Zitronen und Kräuter mit dem Wasser in einen Topf geben und ca. 20 Minuten bei mittlerer Hitze köcheln, dabei gelegentlich umrühren (Thermomix: 20 Min./80 °C/Stufe 1).",
   "Durch ein feines Sieb abgießen, Zitronen gut auspressen und den Saft zurück in den sauberen Topf geben.",
   "Auf ca. 40 °C abkühlen lassen (Temperatur messen), dann Honig und Kurkuma einrühren (Thermomix: kurz Stufe 3–4).",
   "Noch warm in ausgekochte, gut verschließbare Flaschen füllen."
  ],
  "notes": [
   "Ergibt ca. 1 Liter (etwa 4 Flaschen à 250 ml), je nach Größe der Zitronen.",
   "Gut verschlossen und kühl gelagert mehrere Wochen haltbar. Flaschen vorher gründlich auskochen, sonst kann der Saft gären.",
   "Vorbeugend morgens 1 EL oder ein Shot. Bei Erkältung Erwachsene 3–5× täglich 1 EL, Kinder mind. 3× täglich 1 TL (Hausmittel-Tipp der Autorin).",
   "Recht scharf, Kinder vorsichtig probieren lassen. Vor dem Trinken schütteln, da sich etwas absetzt."
  ],
  "links": [
   [
    "einfachstephie.de",
    "https://einfachstephie.de/zitronen-ingwersirup-erkaeltungssaft-hustensaft-selber-machen/"
   ]
  ],
  "img": "img/ingwersirup.jpg",
  "credit": {
   "text": "einfachstephie.de",
   "url": "https://einfachstephie.de/zitronen-ingwersirup-erkaeltungssaft-hustensaft-selber-machen/"
  },
  "kind": "recipe",
  "origin": "Trello"
 },
 {
  "slug": "special-gerichte",
  "added": "2026-11-25",
  "name": "Special-Gerichte (Übersicht)",
  "region": "Sonstiges",
  "kind": "note",
  "tags": [],
  "notes": [
   "Sammlung besonderer Gerichte – alle als eigene Rezepte im Kochbuch: Asia-Nudelpfanne mit Tofu · Flammkuchen (Süßkartoffel, Kürbis, Kartoffel / Kartoffel, Gorgonzola, Walnuss) · Risotto (Gorgonzola-Spinat, Pilze) · Gemüsestrudel/Pasteten · Maronensuppe · Rotkraut mit Maronen · Pasteten mit Gemüse-Sahne-Füllung · Bruschetta · Couscoussalat (✓) · Belugalinsen-Curry (✓) · Sommerrollen · Linsen-Dal (✓) · Ratatouille · Kürbissuppe · Fajitas"
  ],
  "img": "img/special-gerichte.jpg",
  "credit": {
   "text": "Wikimedia Commons · Jasper Greek Golangco · Copyrighted free use",
   "url": "https://commons.wikimedia.org/wiki/File:Marketvegetables.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "ideen-aus-menues",
  "added": "2026-11-25",
  "name": "Ideen aus Menüs",
  "region": "Ideen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Aus einer Pizzeria-Karte: Mascarpone-Creme mit Zwetschgen und Amarettini (Crema al mascarpone con prugne e amarettini)",
   "Dolcezza alla Frutta: süße Pizzetta mit Ricotta, Nutella und Früchten"
  ],
  "links": [
   [
    "Zwetschgen-Crumble mit Mascarpone-Creme (livingathome.de)",
    "https://www.livingathome.de/kochen-feiern/rezepte/11946-rzpt-rezept-zwetschgen-crumble-mit-mascarpone-creme"
   ]
  ],
  "img": "img/ideen-aus-menues.jpg",
  "credit": {
   "text": "Wikimedia Commons · Raffaele Diomede from Pordenone, ITALIA · CC BY 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Tiramisu_-_Raffaele_Diomede.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "ideen-herzhaft",
  "added": "2026-11-25",
  "name": "Ideen: Herzhaft",
  "region": "Ideen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Marokkanischer Couscous"
  ],
  "img": "img/ideen-herzhaft.jpg",
  "credit": {
   "text": "Wikimedia Commons · Lmmima · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Moroccan_cuscus,_from_Casablanca,_September_2018.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "ideen-suesses",
  "added": "2026-11-25",
  "name": "Ideen: Süßes",
  "region": "Ideen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Weihnachten: Boskop-Bratapfel mit Nuss-Marzipan-Füllung und Vanillesoße",
   "Kürbis-Apfel-Zimt-Marmelade",
   "Kekse: Vollkorn, Nuss-/Mandelmehl, Kastanienmehl (wie auf Korsika), gute Zutaten (Eier, Milch), Cantuccini, Amaretto"
  ],
  "img": "img/ideen-suesses.jpg",
  "credit": {
   "text": "Wikimedia Commons · Alabama Extension · CC0",
   "url": "https://commons.wikimedia.org/wiki/File:Hot_and_Sweet_Baked_Apples_-_50495578482.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "tee-selbst-mischen",
  "added": "2026-11-25",
  "name": "Tee selbst mischen",
  "region": "Ideen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Indischer Schwarztee (Gewürztee): schwarzer Tee 53 %, Zimt 17 %, Orangenschale 17 %, Nelke 8 %, Fenchelsamen 5 %"
  ],
  "img": "img/tee-selbst-mischen.jpg",
  "credit": {
   "text": "Wikimedia Commons · Nandhiniraji · CC BY-SA 4.0",
   "url": "https://commons.wikimedia.org/wiki/File:Masala_chai.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "who-empfehlungen",
  "added": "2026-11-25",
  "name": "WHO-Empfehlungen für gesunde Ernährung",
  "region": "WHO-Empfehlungen",
  "kind": "note",
  "tags": [],
  "notes": [
   "Salz: höchstens 5 g pro Tag",
   "Zucker (zugesetzt + Säfte): max. 10 % der Energie, ideal 5 % (bei 1800 kcal ca. 45 g bzw. 22 g)",
   "Fett: max. 30 % der Energie, davon gesättigte Fette max. 10 %",
   "Transfette: unter 1 % der Energie, industrielle Transfette meiden",
   "Basis: Obst, Gemüse, Hülsenfrüchte (Linsen, Bohnen), Nüsse und Vollkorn",
   "Mindestens 400 g (5 Portionen) Obst und Gemüse pro Tag, Kartoffeln und andere stärkehaltige Knollen nicht mitgerechnet",
   "Ungesättigte Fette (Fisch, Avocado, Nüsse, Sonnenblumen-, Soja-, Raps-, Olivenöl) sind gesättigten Fetten (fettes Fleisch, Butter, Palm- und Kokosöl, Sahne, Käse) vorzuziehen",
   "Mehr Obst und Gemüse: zu jeder Mahlzeit Gemüse, frisches Obst und Rohkost als Snack, saisonal und abwechslungsreich essen"
  ],
  "links": [
   [
    "WHO Fact Sheet: Healthy diet",
    "https://www.who.int/news-room/fact-sheets/detail/healthy-diet"
   ]
  ],
  "img": "img/who-empfehlungen.jpg",
  "credit": {
   "text": "Wikimedia Commons · David Wright · CC BY-SA 2.0",
   "url": "https://commons.wikimedia.org/wiki/File:Vegetable_Stall,_Brigg_Market_-_geograph.org.uk_-_1725905.jpg"
  },
  "origin": "Trello"
 },
 {
  "slug": "kakao-bircher-banane",
  "added": "2026-12-19",
  "name": "Kakao-Bircher mit Banane",
  "region": "Frühstück",
  "yld": 2,
  "min": 10,
  "tags": [
   "Vegetarisch",
   "Ballaststoffreich",
   "Beauty Food"
  ],
  "ing": [
   "100 g zarte Haferflocken",
   "2 EL Kakaopulver",
   "125 ml kaltes Wasser",
   "2 Bananen (am besten grüne, leicht unreife)",
   "200 g Skyr",
   "1 EL Ahornsirup",
   "2 EL Kakao-Nibs",
   "2 EL getrocknete Sauerkirschen"
  ],
  "steps": [
   "Haferflocken, Kakaopulver und 125 ml kaltes Wasser in einer Schüssel verrühren. Den Mix abgedeckt mindestens 8 Stunden – am besten über Nacht – in den Kühlschrank stellen.",
   "Am nächsten Morgen die Bananen schälen, 1 Banane mit einer Gabel fein zerdrücken, die andere Banane in Scheiben schneiden. Das Bananenmus, den Skyr und den Ahornsirup unter die Flockenmischung heben. Das Müsli auf Schalen verteilen.",
   "Die Bananenscheiben, Kakao-Nibs und getrocknete Kirschen auf dem Müsli verteilen."
  ],
  "notes": [
   "Zubereitung 10 Minuten, dazu 8 Stunden Quellzeit (am besten über Nacht).",
   "Laut Buch pro Portion ca. 520 kcal, 22 g Eiweiß, 11 g Fett, 75 g Kohlenhydrate.",
   "Kakao-Nibs werden aus zerkleinerten reinen Kakaobohnen ohne Zusatz von Zucker hergestellt – sie sind daher kalorienarm und besonders nährstoffreich. Wie dunkle Schokolade fördern sie die Herzgesundheit und wirken stimmungsaufhellend.",
   "Tipp: Bananen sind echte „Kraftpakete“, die mit B-Vitaminen, Magnesium und Kalium viel Gutes für die Gesundheit zu bieten haben. Allerdings enthalten sie neben Traubenzucker (Glukose) auch reichlich Fruchtzucker (Fruktose), weshalb man sie nur in Maßen genießen sollte. Am besten grüne, leicht unreife Bananen verwenden, die noch nicht so viel Fruchtzucker entwickelt haben."
  ],
  "kcal": "520 kcal",
  "img": "img/kakao-bircher-banane.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 51)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Frühstück“, S. 50"
 },
 {
  "slug": "apfel-porridge-leinsamen",
  "added": "2026-12-19",
  "name": "Apfel-Porridge mit Leinsamen",
  "region": "Frühstück",
  "yld": 2,
  "min": 10,
  "tags": [
   "Schnell",
   "Vegetarisch",
   "Proteinreich",
   "Glutenfrei"
  ],
  "ing": [
   "1 großer säuerlicher Apfel (z. B. Elstar)",
   "250 ml ungesüßter Mandeldrink",
   "6 EL Haferflocken",
   "4 EL geschrotete Leinsamen",
   "gemahlene Vanille",
   "Zimtpulver",
   "200 g Magerquark",
   "# Nach Belieben zum Garnieren",
   "Mandelsplitter, leicht angeröstet",
   "Apfelschnitze"
  ],
  "steps": [
   "Den Apfel waschen, vierteln, entkernen und in kleine Würfel schneiden. Die Apfelstücke in einem kleinen Topf mit dem Mandeldrink erhitzen.",
   "Die Haferflocken und Leinsamen hinzufügen und unterrühren. Alles bei mittlerer Hitze unter Rühren zu einem sämigen Brei kochen.",
   "Den Porridge mit gemahlener Vanille und Zimt abschmecken und zuletzt den Quark unterrühren.",
   "Den Porridge auf Schalen verteilen und nach Belieben mit leicht angerösteten Mandelsplittern und Apfelschnitzen garnieren."
  ],
  "notes": [
   "Laut Buch pro Portion ca. 370 kcal, 21 g Eiweiß, 13 g Fett, 35 g Kohlenhydrate.",
   "Ein knuspriges Topping aus gerösteten Mandelsplittern, Walnüssen, Kürbiskernen und Co. sorgt nicht nur für Biss – es gibt dem Frühstück auch einen Extra-Gesundheitskick.",
   "Tipp: Dieser proteinreiche Porridge macht lange satt, hält den Blutzucker in Balance und lässt voller Energie in den Tag starten. Das Gute: Der Frühstücksbrei kommt ganz ohne Süßungsmittel aus, stattdessen sorgen Zimt und Vanille für Geschmack. Perfekt für alle, die ihren Zuckerkonsum reduzieren und Heißhunger-Attacken clever austricksen wollen.",
   "Glutenfrei nur mit als glutenfrei gekennzeichneten Haferflocken."
  ],
  "kcal": "370 kcal",
  "img": "img/apfel-porridge-leinsamen.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Frühstück“"
 },
 {
  "slug": "vollkorn-pancakes-quark",
  "added": "2026-12-19",
  "name": "Vollkorn-Pancakes mit Quark",
  "region": "Frühstück",
  "yld": 2,
  "min": 20,
  "tags": [
   "Pfanne",
   "Vegetarisch",
   "Antientzündlich",
   "Proteinreich"
  ],
  "ing": [
   "100 g Dinkelvollkornmehl",
   "1 TL Weinsteinbackpulver",
   "2 EL Rohrohrzucker",
   "Salz",
   "1 Eigelb (Größe M)",
   "100 ml Milch",
   "4 EL Mineralwasser (mit Kohlensäure)",
   "300 g gemischte Beeren (z. B. Himbeeren, Erdbeeren, Heidelbeeren)",
   "½ Bio-Zitrone",
   "200 g Magerquark",
   "1 Msp. gemahlene Vanille",
   "2 EL Öl"
  ],
  "steps": [
   "Mehl, Backpulver, Zucker und 1 Prise Salz in einer Rührschüssel mischen. Eigelb, Milch und 2 EL Mineralwasser nach und nach mit dem Schneebesen unterrühren, bis ein glatter, dickflüssiger Teig entstanden ist. Den Teig etwa 30 Minuten abgedeckt quellen lassen.",
   "Währenddessen die Beeren in einem Sieb abbrausen, abtropfen lassen und vorsichtig trocken tupfen. Die Zitronenhälfte heiß waschen, abtrocknen und die Schale fein abreiben. Den Quark mit dem restlichen Mineralwasser (2 EL) und der Zitronenschale in einer Schüssel glatt rühren.",
   "Das Öl in einer großen beschichteten Pfanne erhitzen. Mithilfe eines Esslöffels 6 kleine Teigportionen als Pancakes in die Pfanne setzen und bei mittlerer Hitze braten. Die Pancakes wenden, wenn sie fast gestockt und an der Unterseite gebräunt sind, und die andere Seite ebenfalls goldbraun braten.",
   "Die Pancakes mit dem Zitronenquark und den Beeren auf Tellern anrichten."
  ],
  "notes": [
   "Zubereitung 20 Minuten, dazu 30 Minuten Quellzeit für den Teig.",
   "Laut Buch pro Portion ca. 480 kcal, 23 g Eiweiß, 15 g Fett, 60 g Kohlenhydrate.",
   "Die Vanille steht in der Zutatenliste, im Text aber nicht: am besten in den Zitronenquark rühren.",
   "Tipp: Beeren gelten zu Recht als heimisches Superfood. Ihr großes Plus: Sie strotzen nur so vor Nährstoffen, sind dabei aber zuckerarm und liefern kaum Kalorien. In den kleinen Früchten steckt vor allem viel Vitamin C, dazu noch Eisen, Kalium und reichlich sekundäre Pflanzenstoffe, die unsere Zellen vor freien Radikalen schützen und das Immunsystem stärken."
  ],
  "kcal": "480 kcal",
  "img": "img/vollkorn-pancakes-quark.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 53)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Frühstück“, S. 52"
 },
 {
  "slug": "walnuss-hafer-baguette",
  "added": "2026-12-19",
  "name": "Walnuss-Hafer-Baguette",
  "region": "Frühstück",
  "also": [
   "Backen & Süßes"
  ],
  "yld": 2,
  "yunit": "Baguettes (à ca. 150 g, zusammen 20 Scheiben)",
  "min": 40,
  "tags": [
   "Ofengericht",
   "Vegan",
   "Ballaststoffreich"
  ],
  "ing": [
   "150 g zarte Haferflocken",
   "150 g Dinkelvollkornmehl",
   "125 g Dinkelmehl (Type 630)",
   "1 TL Salz",
   "10 g frische Hefe",
   "200 ml lauwarmes Wasser",
   "50 g Walnusskerne",
   "Öl für die Frischhaltebox",
   "Mehl zum Arbeiten und Bestäuben"
  ],
  "steps": [
   "Haferflocken im Blitzhacker fein mahlen und mit Mehl und Salz in einer Rührschüssel mischen. Hefe in 200 ml lauwarmem Wasser auflösen, zur Mehlmischung geben und alles mit den Knethaken des Handrührgeräts etwa 5 Minuten verkneten. Teig an einem warmen Ort abgedeckt etwa 15 Minuten gehen lassen.",
   "Walnüsse grob hacken. Nach dem Gehen zum Teig geben und etwa 5 Minuten unterkneten. Den Teig an einem warmen Ort abgedeckt nochmals 1 Stunde gehen lassen. Dann in einer geölten Frischhaltebox luftdicht verschlossen im Kühlschrank 1 Stunde gehen lassen. Ein Backblech mit Backpapier belegen.",
   "Den Teig auf der leicht bemehlten Arbeitsfläche halbieren und zu 2 etwa 30 cm langen Baguettes formen. Die Brote auf das Blech legen und abgedeckt etwa 30 Minuten gehen lassen. Den Backofen auf 220 °C vorheizen, ein tiefes Backblech in die unterste Schiene schieben und mit ½ l heißem Wasser füllen.",
   "Die Baguettes mit Mehl bestäuben, mehrmals schräg einschneiden und im Ofen auf der 2. Schiene von unten etwa 10 Minuten backen. Das Wasserblech entfernen und die Brote etwa 15 Minuten knusprig backen. Herausnehmen und auf einem Kuchengitter abkühlen lassen."
  ],
  "notes": [
   "Zubereitung 40 Minuten, Gehen 2 ¾ Stunden, Backen 25 Minuten.",
   "Laut Buch pro Scheibe (ca. 30 g) ca. 100 kcal, 3 g Eiweiß, 3 g Fett, 14 g Kohlenhydrate.",
   "Tipp: Walnüsse sehen nicht nur aus wie kleine Gehirne, sie sind auch echtes „Brainfood“. Die in ihnen enthaltenen Omega-3-Fettsäuren fördern die Durchblutung des Gehirns und unterstützen die Kommunikation zwischen den Nervenzellen. In Kombination mit dem hochwertigen Eiweiß, das ebenfalls in den Nüssen steckt, steigern sie die Konzentrationsfähigkeit und sorgen für gute Laune."
  ],
  "img": "img/walnuss-hafer-baguette.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 55)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Frühstück“, S. 54"
 },
 {
  "slug": "avocadobrot-spiegelei",
  "name": "Avocadobrot mit Spiegelei",
  "region": "Frühstück",
  "yld": 2,
  "min": 10,
  "tags": [
   "Schnell",
   "Pfanne",
   "Gesunde Fettsäuren",
   "Ballaststoffreich"
  ],
  "ing": [
   "2 Scheiben Vollkornbrot (à ca. 50 g)",
   "1 Avocado (ca. 200 g)",
   "Salz, Pfeffer aus der Mühle",
   "1 EL Rapsöl",
   "2 Eier (Größe M)",
   "2 Scheiben geräucherter Lachs (à ca. 30 g)"
  ],
  "steps": [
   "Die Brotscheiben im Toaster anrösten. Die Avocado halbieren und entsteinen, das Fruchtfleisch mit einem Löffel aus der Schale lösen und mit einer Gabel fein zerdrücken. Das Avocadomus mit Salz und Pfeffer würzen und auf die Brote streichen.",
   "Das Öl in einer Pfanne erhitzen und die Eier darin zu Spiegeleiern braten.",
   "Die Räucherlachsscheiben auf den Broten verteilen und die Spiegeleier darauf anrichten. Mit Salz und Pfeffer würzen."
  ],
  "notes": [
   "Laut Buch pro Portion ca. 455 kcal, 18 g Eiweiß, 32 g Fett, 19 g Kohlenhydrate.",
   "Anstelle von geräuchertem Lachs kann man auch heiß geräucherten Stremellachs (naturell, mit Dill oder Pfeffer) mit einer Gabel in Stücke zupfen und auf den Avocadobroten verteilen. Das sorgt für etwas mehr Biss und bringt zusätzlich eine würzige Note.",
   "Tipp: Dank ihrer gesunden ungesättigten Fettsäuren wirken Räucherlachs und Avocado wie Balsam für Herz und Gefäße. Avocados liefern zudem reichlich B-Vitamine und Lecithin und unterstützen die Gehirnfunktion. Mit ihren Ballaststoffen bringen sie die Verdauung auf Trab und beugen Heißhunger vor. Ein Nachteil ist ihre schlechte Ökobilanz – daher möglichst Früchte kaufen, die aus Europa stammen."
  ],
  "kcal": "455 kcal",
  "img": "img/avocadobrot-spiegelei.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Frühstück“",
  "added": "2026-12-19"
 },
 {
  "slug": "blumenkohleintopf-linsen",
  "name": "Blumenkohleintopf mit Linsen",
  "region": "Mitteleuropa",
  "yld": 2,
  "min": 45,
  "tags": [
   "Vegetarisch",
   "Magnesiumreich"
  ],
  "ing": [
   "250 g Blumenkohl (ohne grüne Blätter gewogen)",
   "1 Zwiebel",
   "1 Knoblauchzehe",
   "1 dünne Stange Lauch",
   "½ Bio-Zitrone",
   "¼ Bund Petersilie",
   "4 EL Olivenöl",
   "100 g Berglinsen",
   "2–3 TL Harissapaste",
   "600 ml Gemüsebrühe",
   "½ Zimtstange",
   "50 g Halloumi (Grillkäse)",
   "4 Scheiben Vollkornbaguette",
   "Salz, Pfeffer aus der Mühle"
  ],
  "steps": [
   "Den Blumenkohl putzen, waschen und in Röschen teilen. Zwiebel und Knoblauch schälen und fein würfeln. Lauch putzen, waschen und schräg in 1 cm breite Scheiben schneiden. Die Zitrone heiß waschen, abtrocknen, Schale fein abreiben und den Saft auspressen. Petersilie waschen, trocken tupfen und fein hacken.",
   "Blumenkohl mit Zwiebel und Knoblauch in einem Topf in 2 EL Öl bei mittlerer Hitze 2 bis 3 Minuten andünsten. Die Linsen in einem Sieb abbrausen, zusammen mit der Harissapaste in den Topf geben und kurz mitdünsten. Brühe dazugießen und die Zimtstange hinzufügen. Den Eintopf aufkochen und offen bei mittlerer Hitze 20 bis 25 Minuten garen. Etwa 10 Minuten vor Garzeitende den Lauch dazugeben.",
   "Den Halloumi grob raspeln. Den Backofengrill einschalten, ein Backblech mit Backpapier belegen. Baguettescheiben auf dem Blech mit übrigem Öl (2 EL) beträufeln und mit Halloumi bestreuen. Unter dem Grill auf der mittleren Schiene etwa 3 Minuten gratinieren.",
   "Den Eintopf mit Salz, Pfeffer und Zitronensaft abschmecken und auf tiefe Teller oder Schalen verteilen. Mit Petersilie und Zitronenschale bestreuen und das Halloumi-Baguette dazu reichen."
  ],
  "notes": [
   "Laut Buch pro Portion ca. 760 kcal, 30 g Eiweiß, 41 g Fett, 58 g Kohlenhydrate.",
   "Tipp: Linsen trumpfen mit einem hohen Eiweiß- und Ballaststoffanteil auf, weshalb sie – bei wenig Kalorien – gut sättigen und die Verdauung in Schwung halten. Auch in Sachen Langlebigkeit können die kleinen Hülsenfrüchte glänzen: Sie enthalten reichlich Spermidin, ein Polyamin, das das körpereigene Recyclingprogramm der Zellen (Autophagie) aktiviert und so die Zellgesundheit erhält."
  ],
  "kcal": "760 kcal",
  "img": "img/blumenkohleintopf-linsen.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 65)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Sattmacher“, S. 64",
  "added": "2026-12-19"
 },
 {
  "slug": "suesskartoffel-tex-mex-salat",
  "name": "Süßkartoffel mit Tex-Mex-Salat",
  "region": "Mexikanisch",
  "yld": 2,
  "min": 65,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Glutenfrei",
   "Gesunde Fettsäuren",
   "Ballaststoffreich"
  ],
  "ing": [
   "1 große Süßkartoffel (ca. 500 g)",
   "2 EL Olivenöl",
   "Salz",
   "1 Avocado",
   "1 Knoblauchzehe",
   "½ TL Korianderkörner",
   "2 EL Zitronensaft",
   "Pfeffer aus der Mühle",
   "1 rote Paprikaschote",
   "1 kleine Dose Mais (140 g Abtropfgewicht)",
   "1 kleine Dose Kidneybohnen (125 g Abtropfgewicht)",
   "2 Frühlingszwiebeln",
   "4 Stiele Koriandergrün",
   "1 EL Ahornsirup",
   "50 g Joghurt (3,5 % Fett)"
  ],
  "steps": [
   "Backofen auf 220 °C vorheizen, ein Backblech mit Backpapier belegen. Süßkartoffel waschen, längs halbieren, die Schnittflächen rautenförmig einschneiden. Die Kartoffelhälften mit den Schnittflächen nach oben auf das Blech legen, mit 1 EL Öl bestreichen, mit etwas Salz bestreuen und im Ofen auf der mittleren Schiene 35 bis 40 Minuten backen.",
   "Die Avocado halbieren und entsteinen, das Fruchtfleisch aus den Schalen und mit einer Gabel fein zerdrücken. Knoblauch schälen und dazupressen. Die Korianderkörner im Mörser zerstoßen und mit 1 EL Zitronensaft unter das Avocadomus mischen, salzen und pfeffern.",
   "Paprika längs halbieren, putzen, waschen und in feine Würfel schneiden. Mais und Kidneybohnen in ein Sieb abgießen, abbrausen und abtropfen lassen. Die Frühlingszwiebeln putzen, waschen und in feine Ringe schneiden. Koriandergrün waschen, trocken schütteln, die Blätter abzupfen und hacken. Paprika, Mais, Kidneybohnen, Frühlingszwiebeln, Koriandergrün, Ahornsirup, Joghurt, restlichen Zitronensaft (1 EL) und übriges Öl (1 EL) in einer Schüssel mischen. Mit Salz und Pfeffer würzen.",
   "Süßkartoffelhälften mit dem Avocado-Dip und dem Tex-Mex-Salat auf Tellern anrichten."
  ],
  "notes": [
   "Zubereitung 25 Minuten, Backen 40 Minuten.",
   "Laut Buch pro Portion ca. 685 kcal, 15 g Eiweiß, 31 g Fett, 83 g Kohlenhydrate.",
   "Tipp: Ihre leuchtende Farbe zeigt es an: Süßkartoffeln enthalten reichlich Betacarotin und sind deshalb gut für Augen, Gelenke und ein fittes Immunsystem. Punkten können die Superknollen zudem mit dem Ballaststoff Inulin. Dieser zählt zu den sogenannten Präbiotika und dient den guten Darmbakterien als „Futter“. Viel Inulin steckt auch in Chicorée, Schwarzwurzeln und Zwiebelgewächsen."
  ],
  "kcal": "685 kcal",
  "img": "img/suesskartoffel-tex-mex-salat.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Sattmacher“",
  "added": "2026-12-19"
 },
 {
  "slug": "indisches-kartoffelcurry",
  "name": "Indisches Kartoffelcurry",
  "region": "Indisch",
  "yld": 2,
  "min": 45,
  "tags": [
   "Vegetarisch",
   "Glutenfrei",
   "Proteinreich",
   "Entzündungshemmend"
  ],
  "ing": [
   "1 Zwiebel",
   "2 Knoblauchzehen",
   "30 g Ingwer",
   "1 rote Chilischote",
   "350 g Kartoffeln",
   "1 EL Rapsöl",
   "100 g rote Linsen",
   "1 EL Garam Masala",
   "400 g stückige Tomaten (aus Dose oder Tetrapak)",
   "300 ml Gemüsebrühe",
   "4 Stiele Koriandergrün",
   "100 g Joghurt (3,5 % Fett)",
   "Salz, Pfeffer aus der Mühle",
   "# Nach Belieben",
   "ein paar Jalapeño-Ringe (aus dem Glas)"
  ],
  "steps": [
   "Zwiebel, Knoblauch und Ingwer schälen. Alles in feine Würfel schneiden. Die Chilischote waschen und halbieren, von Kernen und weißen Trennwänden befreien und ebenfalls fein würfeln. Kartoffeln schälen und in etwa 1 cm große Würfel schneiden.",
   "Das Öl in einem Topf erhitzen und die vorbereiteten Zutaten zusammen mit den Linsen darin etwa 2 Minuten anbraten. Garam Masala dazugeben, stückige Tomaten und Brühe hinzufügen. Alles kurz aufkochen und das Curry danach zugedeckt bei schwacher bis mittlerer Hitze 15 bis 20 Minuten garen.",
   "Koriandergrün waschen, trocken schütteln, die Blätter abzupfen und nach Belieben hacken. Die Hälfte des Joghurts unter das Curry rühren und dieses mit Salz und Pfeffer abschmecken. Das Curry auf Schalen verteilen, mit dem restlichen Joghurt (50 g), dem Koriander und nach Belieben ein paar Jalapeño-Ringen (aus dem Glas) garnieren."
  ],
  "notes": [
   "Zubereitung 25 Minuten, Garen 20 Minuten.",
   "Laut Buch pro Portion ca. 420 kcal, 21 g Eiweiß, 9 g Fett, 57 g Kohlenhydrate.",
   "Tipp: Zwiebel, Knoblauch und Ingwer sind ein echtes Spitzentrio in Sachen Gesundheit und gelten fast schon als „Alltagsmedizin“ für ein langes, gesundes Leben. Alle drei sind mit ihren Antioxidantien top, was den Zellschutz und die entzündungshemmende Wirkung betrifft. Außerdem haben sie einen entgiftenden Effekt und stärken die körpereigenen Abwehrkräfte."
  ],
  "kcal": "420 kcal",
  "img": "img/indisches-kartoffelcurry.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Sattmacher“",
  "added": "2026-12-19"
 },
 {
  "slug": "linsennudeln-kuerbissauce",
  "name": "Linsennudeln mit Kürbissauce",
  "region": "Mediterran",
  "yld": 2,
  "min": 45,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Glutenfrei",
   "Entzündungshemmend",
   "Reich an Betacarotin"
  ],
  "ing": [
   "300 g Hokkaidokürbis",
   "100 g Cocktailtomaten",
   "1 Zwiebel",
   "100 g Schafskäse (z. B. Feta) light",
   "2 EL Olivenöl",
   "Salz, Pfeffer aus der Mühle",
   "2 TL getr. Thymian",
   "120 g Rote-Linsen-Nudeln",
   "12 Salbeiblätter"
  ],
  "steps": [
   "Den Backofen auf 180 °C vorheizen. Den Kürbis waschen, entkernen und etwa grobe Würfel schneiden. Tomaten waschen und halbieren. Die Zwiebel schälen und in Spalten schneiden. Den Schafskäse mittig in eine ofenfeste Form legen. Das vorbereitete Gemüse um den Käse herum verteilen. Alles mit 1 EL Öl beträufeln, mit Salz, Pfeffer und Thymian würzen und im Ofen auf der mittleren Schiene etwa 30 Minuten backen.",
   "Linsennudeln nach Packungsanweisung in kochendem Salzwasser bissfest garen. In ein Sieb abgießen und dabei das Kochwasser auffangen. Die Salbeiblätter waschen und trocken tupfen. Das restliche Öl (1 EL) in einer Pfanne erhitzen und die Salbeiblätter darin knusprig braten. Salzen und aus der Pfanne nehmen.",
   "Gemüse-Feta-Mischung aus dem Ofen nehmen, etwa 6 Tomatenhälften herausnehmen und beiseitestellen. Den Rest zusammen mit 150 ml Nudelkochwasser im Standmixer oder in einem hohen Rührbecher mit dem Stabmixer cremig pürieren.",
   "Nudeln und Kürbismischung in der Pfanne mischen und die Pasta mit Salz und Pfeffer abschmecken. Auf Teller verteilen und mit Salbeiblättern und Tomatenhälften garnieren."
  ],
  "notes": [
   "Zubereitung 15 Minuten, Backen 30 Minuten.",
   "Laut Buch pro Portion ca. 495 kcal, 29 g Eiweiß, 16 g Fett, 55 g Kohlenhydrate.",
   "Tipp: Für Pasta-Fans, die Kohlenhydrate sparen wollen, sind Nudeln aus Hülsenfrüchten eine prima Alternative. Anders als herkömmliche Pasta aus Getreide liefern Nudeln aus Linsen, Kichererbsen und Co. weniger schnelle „Carbs“ und halten daher den Blutzuckerspiegel in Balance. Auch gut: Die Nudeln liefern fast so viel pflanzliches Eiweiß wie ihr jeweiliges Ausgangsprodukt."
  ],
  "kcal": "495 kcal",
  "img": "img/linsennudeln-kuerbissauce.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 71)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Sattmacher“, S. 70",
  "added": "2026-12-19"
 },
 {
  "slug": "ofengemuese-sesam-dip",
  "name": "Ofengemüse mit Sesam-Dip",
  "region": "Orientalisch",
  "yld": 2,
  "min": 60,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Glutenfrei",
   "Antientzündlich"
  ],
  "ing": [
   "# Sesam-Dip",
   "4 EL Tahin (Sesampaste)",
   "2 EL Wasser",
   "2 EL Zitronensaft",
   "200 g Joghurt (3,5 % Fett)",
   "gemahlener Kreuzkümmel",
   "Salz, Pfeffer aus der Mühle",
   "# Ofengemüse",
   "1 rote Zwiebel",
   "2 Knoblauchzehen",
   "1 große Süßkartoffel",
   "je 1 rote und gelbe Paprikaschote",
   "4 Frühlingszwiebeln",
   "100 g braune Champignons",
   "2 EL Olivenöl",
   "2 EL Zatar (arab. Gewürzmischung)",
   "je 2 Zweige Rosmarin und Thymian",
   "100 g Cocktailtomaten"
  ],
  "steps": [
   "Für den Dip Tahin, 2 EL Wasser und den Zitronensaft glatt rühren und den Joghurt unterrühren. Mit Kreuzkümmel, Salz und Pfeffer abschmecken und beiseitestellen.",
   "Für das Gemüse den Backofen auf 200 °C (Umluft) vorheizen und ein Backblech mit Backpapier belegen. Zwiebel und Knoblauch schälen, die Zwiebel je nach Größe vierteln oder achteln, den Knoblauch grob zerkleinern. Die Süßkartoffel putzen, schälen und in 1 bis 2 cm breite Spalten schneiden. Die Paprikaschoten längs halbieren, putzen, waschen und in Spalten schneiden. Die Frühlingszwiebeln putzen, waschen und in etwa 10 cm lange Stücke schneiden. Die Pilze putzen und, falls nötig, trocken abreiben.",
   "Das Gemüse und die Pilze in einer Schüssel mit Öl, Salz, Pfeffer und Zatar mischen, dann auf dem Backblech gleichmäßig verteilen. Die Kräuter waschen, trocken tupfen und darauflegen. Das Gemüse im Ofen im oberen Drittel etwa 15 Minuten garen.",
   "In der Zwischenzeit die Tomaten waschen und nach 15 Minuten Garzeit mit auf das Blech legen. Alles im Ofen weitere 10 Minuten garen. Das Gemüse herausnehmen, auf Teller verteilen und mit dem Dip servieren."
  ],
  "notes": [
   "Zubereitung 35 Minuten, Garen 25 Minuten.",
   "Laut Buch pro Portion ca. 790 kcal, 24 g Eiweiß, 39 g Fett, 78 g Kohlenhydrate.",
   "Tipp: Eat the Rainbow – diese Devise lässt sich mit Rezepten wie diesem Ofengemüse ganz leicht im Alltag umsetzen. Mittlerweile empfiehlt die Ernährungswissenschaft, mindestens 30 verschiedene Pflanzen pro Woche zu essen, um von möglichst vielen Nährstoffen zu profitieren. Dazu gehören nicht nur Gemüse und Obst, sondern auch Hülsenfrüchte, Vollkornprodukte, Nüsse, Samen und Kräuter."
  ],
  "kcal": "790 kcal",
  "img": "img/ofengemuese-sesam-dip.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 75)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Sattmacher“, S. 74",
  "added": "2026-12-19"
 },
 {
  "slug": "feldsalat-ofen-zucchini",
  "name": "Feldsalat auf Ofen-Zucchini",
  "region": "Mitteleuropa",
  "yld": 2,
  "min": 30,
  "tags": [
   "Ofengericht",
   "Vegetarisch",
   "Glutenfrei",
   "Low Carb",
   "Vitaminreich"
  ],
  "ing": [
   "50 g Parmesan (am Stück)",
   "1 Zucchini (ca. 250 g)",
   "1 TL Olivenöl",
   "Salz, Pfeffer aus der Mühle",
   "50 g Feldsalat",
   "100 g vorgegarte Rote Bete (vakuumverpackt)",
   "100 g Möhre",
   "1 Frühlingszwiebel",
   "2 EL Aceto balsamico",
   "3 EL Haselnussöl (ersatzweise Kürbiskernöl)",
   "1 TL Honig",
   "1 TL Dijonsenf",
   "2 EL Haselnusskerne"
  ],
  "steps": [
   "Den Backofen auf 200 °C Umluft vorheizen und ein Backblech mit Backpapier belegen. Den Parmesan fein reiben. Zucchini waschen, putzen und in dickere Scheiben schneiden. Scheiben zu zwei Rechtecken auf dem Blech auslegen, dabei sollten sie sich leicht überlappen. Die Zucchini mit Öl bestreichen, salzen, pfeffern und mit Parmesan bestreuen. Im Ofen auf mittlerer Schiene etwa 25 Minuten backen, bis der Käse geschmolzen und goldbraun ist.",
   "Den Salat verlesen, putzen, waschen und trocken schleudern. Rote Bete etwa 1 cm groß würfeln. Die Möhre putzen, schälen und grob raspeln. Die Frühlingszwiebel putzen, waschen und in feine Ringe schneiden.",
   "Essig, Öl, Honig, Senf, Salz und Pfeffer in einer Schüssel verquirlen. Feldsalat, Rote Bete, Möhre und Frühlingszwiebel unterheben. Die Haselnüsse grob hacken und in einer Pfanne ohne Fett anrösten.",
   "Die Zucchinirechtecke aus dem Ofen nehmen und auf Teller verteilen. Den Salat so darauf anrichten, dass die Zucchini nur teilweise bedeckt sind. Den Salat vor dem Servieren mit den Haselnüssen bestreuen."
  ],
  "notes": [
   "Laut Buch pro Portion ca. 420 kcal, 15 g Eiweiß, 32 g Fett, 16 g Kohlenhydrate.",
   "Tipp: Parmesan schmeckt nicht nur gut – weil er zu den proteinreichsten Lebensmitteln überhaupt gehört, könnte man ihn fast schon als natürliches Nahrungsergänzungsmittel bezeichnen. Spitzenwerte erreicht der italienische Hartkäse nämlich auch beim Kalziumgehalt. Also möglichst oft in der Küche verwenden: Knochen und Muskeln sagen Danke."
  ],
  "kcal": "420 kcal",
  "img": "img/feldsalat-ofen-zucchini.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 95)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Kleine Gerichte“, S. 94",
  "added": "2026-12-19"
 },
 {
  "slug": "kuerbissuppe-wuerz-topping",
  "name": "Kürbissuppe mit Würz-Topping",
  "region": "Mitteleuropa",
  "yld": 2,
  "min": 25,
  "tags": [
   "Vegetarisch",
   "Glutenfrei",
   "Entzündungshemmend"
  ],
  "ing": [
   "250 g Hokkaidokürbis",
   "1 kleine Zwiebel",
   "1 Knoblauchzehe",
   "1 kleine rote Chilischote",
   "2 EL Rapsöl",
   "1 EL Tomatenmark",
   "200 g stückige Tomaten (aus Dose oder Tetrapak)",
   "150 ml Gemüsebrühe",
   "1 kleine Dose Kichererbsen (ca. 130 g Abtropfgewicht)",
   "30 g Walnusskerne",
   "6 Stiele glatte Petersilie",
   "Salz",
   "¼ TL gemahlener Kreuzkümmel",
   "1–2 TL Garam Masala",
   "1–2 TL Currypulver",
   "Pfeffer aus der Mühle",
   "50 g Joghurt (3,5 % Fett)"
  ],
  "steps": [
   "Kürbis waschen, entkernen und in grobe Würfel schneiden. Zwiebel und Knoblauch schälen und ebenfalls würfeln. Die Chilischote waschen, putzen und in Stücke schneiden. Kürbis, Zwiebel, Knoblauch und Chili in einem Topf in 1 EL Öl etwa 2 Minuten anbraten. Das Tomatenmark dazugeben und kurz mitrösten. Stückige Tomaten und Brühe angießen, aufkochen und die Suppe zugedeckt bei schwacher Hitze etwa 15 Minuten köcheln lassen.",
   "Inzwischen die Kichererbsen in einem Sieb abbrausen, abtropfen lassen und gründlich mit Küchenpapier abtrocknen. Die Walnüsse grob hacken und in einer Pfanne ohne Fett anrösten. Die Petersilie waschen und trocken schütteln, die Blätter abzupfen und fein hacken.",
   "Das übrige Öl (1 EL) in der Pfanne erhitzen und die Kichererbsen darin unter Rühren bei starker Hitze knusprig braten. Kichererbsen, Walnüsse und Petersilie mischen und mit Salz und Kreuzkümmel würzen.",
   "Die Suppe mit dem Stabmixer pürieren und mit Garam Masala, Curry, Salz und Pfeffer abschmecken. Die Suppe auf zwei Schalen oder tiefe Teller verteilen und mit jeweils 1 Klecks Joghurt und dem Kichererbsen-Walnuss-Mix garnieren."
  ],
  "notes": [
   "Laut Buch pro Portion ca. 430 kcal, 14 g Eiweiß, 25 g Fett, 37 g Kohlenhydrate.",
   "Tipp: Mit dieser Suppe zahlt man gleich mehrfach auf das Gesundheitskonto ein: Hokkaidokürbisse stecken voller Antioxidantien und Ballaststoffe und fördern mit ihrem hohen Kaliumgehalt die Herzgesundheit. Und das Topping ist nicht nur ein geschmackliches Extra, sondern kann dank der exotischen Gewürze Magen und Darm entlasten und den Stoffwechsel anregen."
  ],
  "kcal": "430 kcal",
  "img": "img/kuerbissuppe-wuerz-topping.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 99)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Kleine Gerichte“, S. 98",
  "added": "2026-12-19"
 },
 {
  "slug": "carrot-cake-muffins-skyr",
  "name": "Carrot-Cake-Muffins mit Skyr",
  "region": "Backen & Süßes",
  "yld": 12,
  "yunit": "Stück",
  "min": 45,
  "tags": [
   "Vegetarisch",
   "Ballaststoffreich",
   "Gesunde Fette"
  ],
  "ing": [
   "12 Papierförmchen für die Muffinform",
   "2 Eier (Größe M)",
   "100 g Rohrohrzucker",
   "125 ml Sonnenblumenöl",
   "200 g Joghurt (3,5 % Fett)",
   "150 g gemahlene Haselnüsse",
   "100 g Dinkelvollkornmehl",
   "2 TL Weinsteinbackpulver",
   "2 TL Zimtpulver",
   "100 g Möhre",
   "250 g Skyr",
   "30 g flüssiger Honig"
  ],
  "steps": [
   "Den Backofen auf 180 °C vorheizen und die Mulden der Muffinform mit Papierförmchen auslegen.",
   "Eier, Zucker, Öl und Joghurt in einer Schüssel mit dem Schneebesen verquirlen. Nüsse, Mehl, Backpulver und 1 TL Zimt in einer zweiten Schüssel mischen. Die Möhre putzen, schälen und auf der Gemüsereibe fein raspeln. Die Nussmischung unter die Joghurtmischung rühren und zuletzt die Möhrenraspel unterheben.",
   "Den Teig auf die Muffinförmchen verteilen. Die Muffins im Ofen auf der mittleren Schiene etwa 25 Minuten backen. Herausnehmen und in der Form kurz abkühlen lassen. Dann die Muffins aus der Form nehmen und auf einem Kuchengitter vollständig auskühlen lassen.",
   "Skyr, Honig und restlichen Zimt (1 TL) gut verrühren. Den Skyr-Mix mithilfe eines Löffels oder mit dem Spritzbeutel (Lochtülle) als kleine Häubchen auf die Muffins setzen. Zum Servieren nach Belieben mit Zimt bestäuben."
  ],
  "notes": [
   "Zubereitung 20 Minuten, Backen 25 Minuten.",
   "Laut Buch pro Stück ca. 280 kcal, 7 g Eiweiß, 20 g Fett, 19 g Kohlenhydrate.",
   "Tipp: Natürlich sind diese Muffins eine Süßigkeit, aber dank Öl und Nüssen enthalten sie deutlich mehr ungesättigte als gesättigte Fettsäuren. Möhren, Vollkornmehl und Haselnüsse liefern auch mehr Ballaststoffe als Kuchen aus Weißmehl. Und der proteinreiche Skyr hilft, den Blutzuckerspiegel im Zaum zu halten. Fazit: Ab und an, dafür aber bewusst ist Naschen hier gerne erlaubt!"
  ],
  "img": "img/carrot-cake-muffins-skyr.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 103)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Süßes & Desserts“, S. 102",
  "added": "2026-12-19"
 },
 {
  "slug": "schokocreme-vanille-erdbeeren",
  "name": "Schokocreme mit Vanille-Erdbeeren",
  "region": "Dessert",
  "yld": 2,
  "min": 50,
  "tags": [
   "Vegan",
   "Glutenfrei",
   "Zellschützend"
  ],
  "ing": [
   "2 EL geschälte Mandeln",
   "1 reife Avocado",
   "1 ½ EL Rohrohrzucker",
   "2 EL Kakaopulver (schwach entölt)",
   "75 ml ungesüßter Mandeldrink",
   "20 g Zartbitterschokolade (mind. 70 % Kakaoanteil)",
   "250 g Erdbeeren",
   "½ TL gemahlene Vanille"
  ],
  "steps": [
   "Die Mandeln hacken und in einer kleinen Pfanne ohne Fett kurz anrösten. Herausnehmen und auf einem Teller abkühlen lassen.",
   "Die Avocado halbieren und den Stein entfernen, das Fruchtfleisch aus den Schalen lösen und grob würfeln. Mit Zucker, Kakao und 1 EL gehackten Mandeln in einen hohen Rührbecher geben. Den Mandeldrink dazugießen und alles mit dem Stabmixer sehr fein pürieren.",
   "Die Schokolade fein hacken und unter die Creme rühren. Die Schokocreme auf Dessertgläser oder -schalen verteilen und mindestens 30 Minuten kühl stellen.",
   "Inzwischen die Erdbeeren putzen, waschen und je nach Größe halbieren und vierteln. Vorsichtig mit der Vanille mischen und ziehen lassen. Zum Servieren die Vanilleerdbeeren auf der Schokocreme anrichten und mit den restlichen Mandeln bestreuen."
  ],
  "notes": [
   "Zubereitung 20 Minuten, Kühlen 30 Minuten.",
   "Laut Buch pro Portion ca. 350 kcal, 8 g Eiweiß, 20 g Fett, 27 g Kohlenhydrate.",
   "Tipp: Bei dunklen Varianten mit einem Kakaoanteil von mindestens 70 Prozent wird aus Schokolade ein echtes Superfood, das den Alterungsprozess verlangsamen kann. Die im Kakao enthaltenen Flavanole schützen Zellen und Gefäße und reduzieren das Risiko für Herz-Kreislauf-Erkrankungen. Mehr als 30 Gramm pro Tag sollten es allerdings nicht sein."
  ],
  "kcal": "350 kcal",
  "img": "img/schokocreme-vanille-erdbeeren.jpg",
  "credit": {
   "text": "Foto aus dem Kochbuch (S. 105)"
  },
  "kind": "recipe",
  "origin": "Buch",
  "source": "Kochbuch, Kapitel „Süßes & Desserts“, S. 104",
  "added": "2026-12-19"
 }
];
