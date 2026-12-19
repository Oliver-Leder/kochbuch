#!/usr/bin/env python3
"""Schätzt kcal, Eiweiß, Fett, Kohlenhydrate und Zucker pro Portion aus den Zutatenzeilen.

Aufruf (im Repo-Wurzelordner):  python3 tools/makros.py  ->  schreibt makros.js
Mit --debug wird je Rezept die Aufschlüsselung pro Zutat ausgegeben.

Nährwerte je 100 g: gerundete Richtwerte nach Bundeslebensmittelschlüssel (BLS) und USDA FoodData Central.
Portionszahl wie in naehrwerte.js (Feld n), damit Eisen/B12 und Makros zur selben Portion passen.
"""
import json, re, sys, subprocess

# key: (regex, kcal, eiweiß, fett, kh, zucker, stückgewicht g, EL g, default g ohne Mengenangabe, Packung/Dose g)
F = []
def f(rx, kcal, p, fat, kh, z, st=100, el=10, dflt=0, pck=None):
    F.append((re.compile(rx, re.I), (kcal, p, fat, kh, z), st, el, dflt, pck))

ZERO = (0, 0, 0, 0, 0)
# Reihenfolge wichtig: Spezielles vor Allgemeinem
f(r'gemahlene vanille|nach belieben|mandelsplitter, leicht|harissa|jalapeño|papierförmchen', 0, 0, 0, 0, 0)
f(r'zimtzucker|apfelmus|rote grütze|frisches obst', 0, 0, 0, 0, 0)
f(r'sahnesteif|backpulver|hefe|tabasco|sriracha|espresso|vanilleextrakt|vanilleschote|^vanille|safran|lorbeer|'
  r'zitronenschale|zitronenabrieb|abrieb|instant|brühe-pulver|mineralwasser|spargelwasser|currypaste|currypulver|'
  r'kreuzkümmel|kümmel|paprikapulver|cayenne|chilipulver|chiliflocken|zimt|muskat|oregano|gerebelt|ras el|garam|'
  r'kurkuma|gemahlener koriander|kräuter der provence|tandoori|gewürz|ingwer \(gemahlen\)|knoblauch \(granuliert\)|'
  r'pfeffer|salz', 0, 0, 0, 0, 0)
f(r'sesamöl|trüffelöl|öl\b|öl |rapsöl|olivenöl|bratöl|kokosöl|pflanzenöl|chiliöl|^öl', 884, 0, 100, 0, 0, el=10, dflt=15)
f(r'butterschmalz', 897, 0, 99.5, 0, 0, el=12, dflt=25)
f(r'butter', 741, 0.7, 83, 0.6, 0.6, el=12, dflt=15)
f(r'hollandaise', 300, 0.6, 31, 4, 2, pck=250)
f(r'kokosmilch', 180, 1.8, 18, 3, 2)
f(r'kokoscreme', 110, 1.5, 10, 4, 2)
f(r'pflanzliche sahne', 150, 1.5, 13, 6, 2)
f(r'sahnejoghurt', 115, 3.5, 10, 4, 4, el=15)
f(r'pflanzlicher joghurt', 60, 3, 2.5, 5, 3, el=15)
f(r'joghurt', 65, 3.8, 3.5, 4.5, 4.5, el=15)
f(r'saure sahne|sauerrahm', 190, 3, 18, 4, 4, el=15, dflt=100)
f(r'schmand', 240, 3, 24, 3.5, 3.5, el=15, dflt=100)
f(r'crème|creme', 380, 2.5, 40, 2.5, 2.5, el=15)
f(r'sahne', 300, 2.4, 30, 3.2, 3.2, el=15, pck=200)
f(r'milchreis', 350, 7, 0.6, 78, 0.2)
f(r'milch', 64, 3.3, 3.5, 4.8, 4.8)
f(r'ziegenfrischkäse', 210, 11, 18, 1.5, 1.5, el=20, dflt=60)
f(r'körniger frischkäse', 100, 12, 4.3, 3, 3)
f(r'frischkäse', 250, 6, 23, 3.5, 3.5, el=20)
f(r'magerquark', 67, 12, 0.3, 4, 4)
f(r'skyr', 63, 11, 0.2, 4, 4)
f(r'tworog|quark', 130, 15, 5, 3.5, 3.5)
f(r'ricotta', 150, 10, 11, 3, 3)
f(r'mascarpone', 430, 5, 45, 3.5, 3.5)
f(r'burrata', 300, 15, 26, 2, 1, st=125)
f(r'mozzarella', 250, 18, 19, 1, 1, el=7, dflt=125)
f(r'parmesan', 390, 35, 28, 0, 0, el=7)
f(r'feta|hirtenkäse', 260, 17, 21, 0.5, 0.5, dflt=100)
f(r'gorgonzola', 350, 19, 30, 0, 0, dflt=100)
f(r'camembert|ofenkäse|reblochon', 300, 20, 24, 0.5, 0.5, st=250)
f(r'ziegenkäse', 330, 20, 27, 1, 1, st=45)
f(r'gouda|cheddar|comté|reibekäse|streukäse|geriebener käse|käse', 360, 25, 29, 0, 0, el=7, dflt=80)
f(r'pesto', 450, 5, 45, 6, 4, el=15)
f(r'eigelb', 320, 16, 27, 0.3, 0.3, st=18)
f(r'\b(ei|eier)\b', 140, 12.5, 9.5, 0.7, 0.7, st=58, dflt=58)
# Getreide, Teig, Brot
f(r'reispapier', 340, 6, 0.5, 79, 0, st=9)
f(r'express', 160, 3, 2.5, 31, 0.3, pck=250)
f(r'reis zum servieren', 350, 7, 0.6, 78, 0.2, dflt=360)
f(r'naturreis', 350, 7.5, 2.5, 74, 0.7)
f(r'reis\b|risotto-reis|reis ', 350, 7, 0.6, 78, 0.2)
f(r'glasnudeln', 350, 0.2, 0.1, 86, 0, dflt=100)
f(r'vollkornspaghetti', 340, 13.5, 2.5, 62, 3)
f(r'nudeln|pasta|spaghetti|cappellini|risoni|tagliatelle', 355, 12.5, 1.5, 71, 3)
f(r'kichererbsenmehl', 365, 22, 6.5, 50, 10)
f(r'buchweizenmehl', 340, 12, 3, 67, 1)
f(r'stärke', 350, 0.3, 0.1, 86, 0, el=10)
f(r'haferkleie', 250, 17, 7, 50, 1.5)
f(r'haferflocken', 370, 13.5, 7, 59, 1)
f(r'grieß|semola', 330, 10, 1, 69, 0.5, dflt=10)
f(r'zum wälzen|arbeitsfläche', 340, 10, 1, 71, 0.7, dflt=10)
f(r'mehl', 340, 10, 1, 71, 0.7, el=10)
f(r'semmelbrösel|paniermehl', 360, 11, 2, 73, 3, el=8)
f(r'semmelwürfel', 270, 8, 2, 55, 3)
f(r'bulgur', 350, 12, 1.5, 69, 0.5)
f(r'vollkorn-couscous', 350, 13, 2, 64, 1)
f(r'couscous', 360, 12.5, 1, 72, 1, dflt=125)
f(r'vollkornbaguette', 240, 9, 2, 44, 3, st=30)
f(r'vollkornbrot', 220, 7, 1.5, 40, 3, st=50)
f(r'baguette \(|weißbrot', 260, 8.5, 1.5, 52, 3, st=15)
f(r'baguette', 260, 8.5, 1.5, 52, 3, st=250)
f(r'landbrot', 240, 8, 1.5, 47, 2, st=45)
f(r'burger|brötchen|buns', 270, 9, 4, 48, 6, st=60)
f(r'tortilla', 300, 9, 7, 48, 2, st=40)
f(r'pastetchen', 380, 6, 24, 34, 2, st=25)
f(r'blätterteig', 380, 6, 24, 34, 2, pck=275)
f(r'spekulatius', 470, 6, 18, 70, 35, st=8)
f(r'schokolade', 540, 7, 35, 45, 40)
# Süßes
f(r'vanillezucker', 400, 0, 0, 100, 100, pck=8)
f(r'honig', 305, 0.4, 0, 76, 75, el=20)
f(r'ahornsirup', 260, 0, 0, 67, 60, dflt=40)
f(r'marmelade|chutney', 250, 0.5, 0, 60, 55, dflt=40)
f(r'hagelzucker', 400, 0, 0, 100, 100, dflt=20)
f(r'zucker', 400, 0, 0, 100, 100, el=15, dflt=2)
f(r'rosinen|sultaninen', 300, 3, 0.5, 69, 65)
f(r'apfelkompott', 80, 0.3, 0.1, 19, 17, pck=700)
f(r'rotkraut', 60, 1, 1.5, 10, 8, pck=400)
f(r'maronen', 190, 2.5, 1.5, 40, 10, pck=200)
f(r'ajvar', 90, 1.5, 6, 7, 6, dflt=80)
f(r'rum|weißwein', 70, 0, 0, 1, 1, el=15)
# Hülsenfrüchte, Soja
f(r'sojagranulat', 340, 50, 1.5, 15, 7)
f(r'tofu', 130, 14, 8, 1.5, 0.5, dflt=200)
f(r'kichererbsen', 130, 7, 2.5, 17, 1, pck=240, dflt=240)
f(r'kidneybohnen', 120, 8.5, 0.5, 17, 0.3, pck=250)
f(r'weiße bohnen', 115, 7.5, 0.5, 17, 0.3, pck=250)
f(r'braune linsen', 100, 7.5, 0.5, 14, 0.5, pck=265)
f(r'linsen', 330, 24, 1.5, 50, 2)
f(r'erbsen', 75, 5.5, 0.5, 10, 4)
f(r'sojasoße', 60, 8, 0, 6, 1, el=15, dflt=30)
f(r'senf', 90, 6, 4, 5, 3, el=15)
# Nüsse, Samen, fette Früchte
f(r'haselnu|haselnü', 650, 15, 61, 10, 4, el=10, dflt=20)
f(r'walnu|walnü', 670, 15, 65, 11, 3)
f(r'kürbiskerne', 580, 30, 49, 10, 1)
f(r'pinienkerne', 680, 14, 68, 13, 4, el=10, dflt=20)
f(r'erdnussmus', 610, 25, 50, 15, 6, el=16, dflt=40)
f(r'erdnüss', 600, 25, 50, 12, 4, el=10)
f(r'sesam', 580, 18, 50, 12, 0.3, el=9, dflt=5)
f(r'leinsamen', 450, 18, 32, 4, 1.5)
f(r'tahini', 600, 17, 54, 20, 0.5, dflt=20)
f(r'oliven', 145, 1, 15, 1, 0)
f(r'avocado', 210, 2, 22, 1.5, 0.5, st=160)
# Gemüse, Obst
f(r'tomatenmark', 85, 4.5, 0.5, 13, 11, el=15, dflt=15)
f(r'getrocknete tomaten', 200, 5, 13, 15, 10)
f(r'stückige|passierte|geschälte|tomatensoße', 24, 1.2, 0.2, 4, 3.8, pck=400, dflt=150)
f(r'kirschtomaten|cocktailtomaten|dulcita', 18, 1, 0.2, 2.8, 2.6, st=25)
f(r'roma', 18, 1, 0.2, 2.8, 2.6, st=80)
f(r'tomate', 18, 1, 0.2, 2.8, 2.6, st=100, dflt=200)
f(r'hokkaido|kürbis', 45, 1.5, 0.4, 9, 5, st=1200)
f(r'gemüsezwiebel', 30, 1.2, 0.2, 5, 4.5, st=250)
f(r'frühlingszwiebel', 30, 1.8, 0.3, 4.5, 2.3, st=15, dflt=45)
f(r'schalotte', 30, 1.5, 0.2, 5, 3, st=25)
f(r'zwiebel', 30, 1.2, 0.2, 5, 4.5, st=80)
f(r'knoblauch', 140, 6, 0.1, 29, 1, st=4, el=10)
f(r'paprikamix', 30, 1.2, 0.3, 5, 5, st=500)
f(r'paprika', 30, 1.2, 0.3, 5, 5, st=160)
f(r'zucchin', 20, 1.6, 0.4, 2.2, 2, st=250)
f(r'aubergine', 20, 1.2, 0.2, 2.5, 2.4, st=300)
f(r'spitzkohl', 25, 1.5, 0.3, 4, 3.5, st=800)
f(r'rotkohl', 25, 1.5, 0.2, 3.5, 3.5)
f(r'blumenkohl', 25, 2.5, 0.3, 2.5, 2.4, st=800)
f(r'brokkoli', 35, 3.5, 0.4, 2.7, 1.7, st=500, dflt=200)
f(r'getrocknete pilze', 280, 20, 3, 25, 5)
f(r'pilze|champignons|pfifferlinge', 20, 3, 0.3, 0.5, 0.3, dflt=200)
f(r'rahmspinat', 70, 3, 5, 3, 2)
f(r'spinat', 20, 2.5, 0.4, 0.6, 0.4, dflt=200)
f(r'rucola', 25, 2.6, 0.7, 2, 2)
f(r'süßkartoffel', 85, 1.6, 0.1, 20, 4.2, st=300)
f(r'kartoffel', 70, 2, 0.1, 15, 0.8, st=110)
f(r'karotte|möhre', 35, 0.9, 0.2, 6, 5, st=80)
f(r'petersilienwurzel', 40, 2.9, 0.5, 6, 2, st=100)
f(r'gurke', 12, 0.6, 0.2, 2, 2, st=400, dflt=400)
f(r'radieschen', 15, 1, 0.1, 2, 2, st=15)
f(r'mango', 60, 0.6, 0.4, 13, 13, st=300)
f(r'äpfel|apfel', 55, 0.3, 0.1, 12, 10.5, st=150)
f(r'kakao-nibs', 600, 13, 50, 10, 1, el=8)
f(r'kakaopulver', 360, 20, 21, 11, 1, el=6)
f(r'getrocknete sauerkirschen', 330, 1.5, 1, 77, 65, el=10)
f(r'beeren', 40, 1, 0.4, 7, 6)
f(r'mandeldrink', 13, 0.4, 1.1, 0.1, 0.1)
f(r'geräucherter lachs|räucherlachs', 180, 20, 11, 0, 0, st=30)
f(r'\blauch', 30, 2, 0.3, 3.3, 2.2, st=150)
f(r'rote bete', 45, 1.5, 0.1, 8, 8)
f(r'balsamico', 90, 0.5, 0, 17, 15, el=15)
f(r'banane', 95, 1.1, 0.2, 20, 17, st=120)
f(r'zitronensaft|limettensaft', 25, 0.4, 0.1, 2.5, 2, el=15, dflt=15)
f(r'zitrone|limette', 35, 0.7, 0.3, 3.2, 2.5, st=50)
f(r'granatapfel', 80, 1.7, 1.2, 17, 14, st=150)
f(r'spargel', 20, 2, 0.1, 2, 2)
f(r'salat', 13, 1, 0.2, 1.6, 1.5, st=15, dflt=80)
f(r'eisberg|romana', 13, 1, 0.2, 1.6, 1.5, st=500)
f(r'mais', 80, 2.5, 1.2, 14, 4, pck=140, dflt=70)
f(r'ingwer', 80, 1.8, 0.8, 16, 1.7, st=30, el=6)
f(r'chili', 40, 2, 0.4, 7, 4, st=10)
f(r'sprossen', 30, 3, 0.5, 4, 2, dflt=30)
f(r'petersilie|basilikum|schnittlauch|kerbel|thymian|minze|koriander|rosmarin|salbei|kräuter',
  40, 3, 0.5, 4, 1, st=1.5, el=3, dflt=5)
f(r'brühe|fond|wasser', 0, 0, 0, 0, 0)

UNIT_G = {  # Einheit -> Gramm (None = Stück-/Packungsgewicht der Zutat)
    'g': 1, 'kg': 1000, 'ml': 1, 'l': 1000, 'cl': 10, 'TL': 'tl', 'EL': 'el', 'Prise': 0.5, 'Messerspitze': 0.3,
    'Pck.': 'pck', 'Päck.': 'pck', 'Packung': 'pck', 'Dose(n)': 'pck', 'Dose': 'pck', 'Dosen': 'pck', 'Rolle': 'pck',
    'Bd.': 'bund', 'Bund': 'bund', 'Kopf': 'st', 'Handvoll': 'hand', 'Becher': 'pck', 'Tasse': 150,
    'Scheiben': 'st', 'Kugeln': 'st', 'Zehe(n)': 4, 'Stiel(e)': 1.5, 'Stiele': 1.5, 'Zweig(e)': 1, 'Zweige': 1,
    'Zweig': 1, 'Blätter': 0, 'cm': 5, 'Würfel': 42, 'Stange': 200, 'Knolle': 600, 'Kellen': 0, 'Schote(n)': 'st',
}
BUND = {'frühlingszwiebel': 120, 'rucola': 60, 'thymian': 20}
BIG = {'bohneneintopf-mit-feta': 4, 'mediterranes-ofengemuese-kichererbsen-minzjoghurt': 4,
       'gewuerz-couscous-petersilie-zitrone': 4, 'bruschetta': 4}
BOOK = {  # Angaben laut Kochbuch pro Portion: kcal, Eiweiß, Fett, KH
    'kakao-bircher-banane': (520, 22, 11, 75), 'apfel-porridge-leinsamen': (370, 21, 13, 35),
    'vollkorn-pancakes-quark': (480, 23, 15, 60), 'walnuss-hafer-baguette': (100, 3, 3, 14),
    'avocadobrot-spiegelei': (455, 18, 32, 19), 'blumenkohleintopf-linsen': (760, 30, 41, 58),
    'suesskartoffel-tex-mex-salat': (685, 15, 31, 83), 'indisches-kartoffelcurry': (420, 21, 9, 57),
    'linsennudeln-kuerbissauce': (495, 29, 16, 55), 'ofengemuese-sesam-dip': (790, 24, 39, 78),
    'feldsalat-ofen-zucchini': (420, 15, 32, 16), 'kuerbissuppe-wuerz-topping': (430, 14, 25, 37),
    'carrot-cake-muffins-skyr': (280, 7, 20, 19), 'schokocreme-vanille-erdbeeren': (350, 8, 20, 27)}
HAND = {'walnu': 30, 'spinat': 30, 'rotkohl': 50, 'basilikum': 15}
UF = {'¼': .25, '½': .5, '¾': .75, '⅓': 1/3, '⅔': 2/3, '⅛': .125}
UNIT_RX = re.compile(r'^(' + '|'.join(re.escape(u) for u in sorted(UNIT_G, key=len, reverse=True)) + r')(?=\s|$)\s*')

def parse_amt(s):
    m = re.match(r'^(?:ca\.\s*|je\s+)?(\d+(?:[.,]\d+)?)?(?:\s?([¼½¾⅓⅔⅛]))?(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?(?=\s|$)', s)
    if not m or (not m.group(1) and not m.group(2)):
        return None, s
    a = (float(m.group(1).replace(',', '.')) if m.group(1) else 0) + (UF[m.group(2)] if m.group(2) else 0)
    if m.group(3):
        a = (a + float(m.group(3).replace(',', '.'))) / 2
    return a, s[m.end():].strip()

def food(text):
    t = text.lower()
    for rx, nut, st, el, dflt, pck in F:
        if rx.search(t):
            return rx.pattern, nut, st, el, dflt, pck
    return None

def grams(line):
    """-> (zutat, gramm) oder (None, 0)"""
    raw = line.strip()
    if raw.startswith('# ') or 'weggelassen' in raw or (raw.startswith('(') and not raw.startswith('(Räucher')):
        return None, 0
    if raw.startswith('Saft von'):
        raw = raw[len('Saft von'):].strip()
    if raw.startswith('1 Möhre + 1 Karotte'):
        raw = '2 Karotten'
    if raw.startswith('2 Bananen und Ahornsirup'):
        return [('banane', 240), ('ahornsirup', 40)], None
    a, rest = parse_amt(raw)
    fd = food(rest if a is not None else raw)
    if not fd:
        return ('?? ' + raw, 0), None
    pat, nut, st, el, dflt, pck = fd
    if a is None:
        # ohne Menge: Packung in Klammern oder Standardmenge
        m = re.search(r'\(ca\.\s*(\d+)\s*g\)', raw)
        g = float(m.group(1)) if m else dflt
        if pck and re.match(r'^(Packung|Pck)', raw): g = pck
        return (raw, g), nut
    u = UNIT_RX.match(rest)
    unit = u.group(1) if u else None
    name = rest[u.end():] if u else rest
    if unit:
        conv = UNIT_G[unit]
        if conv == 'el': g = a * el
        elif conv == 'tl': g = a * el / 3
        elif conv == 'pck':
            m = re.search(r'\((?:ca\.\s*)?(\d+)\s*g', name)
            g = a * (float(m.group(1)) if m else (pck or st))
            if m and float(m.group(1)) > 400 and 'Dose' in unit + name: g *= 0.62   # Abtropfgewicht
        elif conv == 'st': g = a * st
        elif conv == 'bund': g = a * next((v for k, v in BUND.items() if k in name.lower()), 30)
        elif conv == 'hand': g = a * next((v for k, v in HAND.items() if k in name.lower()), 30)
        else: g = a * conv
        if unit == 'ml' and pat.startswith('sesamöl'): g *= 0.92
        if unit in ('ml', 'l') and re.search(r'zucker', name, re.I): g *= 0.85   # Zucker in ml
    else:
        m = re.search(r'\((?:ca\.\s*)?(\d+)\s*g', name)
        if m and not re.search(r'\d+\s*g\b', raw[:8]):
            g = a * float(m.group(1)) if a == 1 else a * st
        else:
            size = 1.5 if re.match(r'(große|großer|großen)\b', name) else 0.6 if re.match(r'(kleine|kleinen)\b', name) else 1
            g = a * st * size
            if re.match(r'(Dose|Dosen|kleine Dose|kleine Dosen)\b', name): g = a * (pck or st)
    return (raw, g), nut

def load():
    s = open('index.html', encoding='utf-8').read().split('\n')
    line = next(l for l in s if l.startswith('const R_REWE = '))
    rewe = json.loads(line[line.index('['):line.rindex(']') + 1])
    t = open('rezepte.js', encoding='utf-8').read()
    trello = json.loads(t[t.index('= [') + 2:t.rindex(']') + 1])
    n = subprocess.run(['node', '-e', 'global.window={};require("./naehrwerte.js");'
                        'console.log(JSON.stringify(window.NAEHRWERTE))'], capture_output=True, text=True).stdout
    return rewe + trello, json.loads(n)

def main():
    debug = '--debug' in sys.argv
    recipes, NW = load()
    out = {}
    for r in recipes:
        if r.get('kind') == 'note': continue
        slug = r['slug']
        n = (NW.get(slug) or {}).get('n') or r.get('yld') or 2
        note = None
        if slug == 'ingwersirup': n, note = 50, 'pro 20 ml'
        if slug in BIG: n, note = BIG[slug], f'als {BIG[slug]} Portionen gerechnet (Rezept ohne Portionsangabe, Menge reicht für mehr)'
        tot = [0.0] * 5
        rows = []
        for l in r.get('ing', []):
            res, nut = grams(l)
            if res is None: continue
            items = res if isinstance(res, list) else [res]
            for it in items:
                name, g = it
                fd = None if nut else food(name)
                nn = nut if nut else (fd[1] if fd else ZERO)
                for i in range(5): tot[i] += nn[i] * g / 100
                rows.append((name, round(g)))
        per = [x / n for x in tot]
        out[slug] = {'kcal': round(per[0]), 'p': round(per[1], 1), 'f': round(per[2], 1),
                     'kh': round(per[3], 1), 'z': round(per[4], 1), 'n': n}
        if slug in BOOK:
            b = BOOK[slug]
            out[slug].update(kcal=b[0], p=b[1], f=b[2], kh=b[3], book=True)
        if note: out[slug]['note'] = note
        if debug:
            ref = r.get('kcal')
            print(f"## {slug}  n={n}  -> {out[slug]}   REWE/Rezept: {ref}")
            for name, g in rows: print(f"     {g:6} g  {name}")
    with open('makros.js', 'w', encoding='utf-8') as fh:
        fh.write('// Makronährstoffe pro Portion (kcal, Eiweiß p, Fett f, Kohlenhydrate kh, davon Zucker z; in g) – geschätzt aus den Zutaten.\n')
        fh.write('// Erzeugt mit tools/makros.py. Richtwerte je 100 g nach BLS 4.0 (Max Rubner-Institut) und USDA FoodData Central.\n')
        fh.write('// Portionen wie in naehrwerte.js (n); Gebäck pro Stück, Ingwersirup pro 20 ml.\n')
        fh.write('window.MAKROS = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')

if __name__ == '__main__':
    main()
