/* Gemeinsame Daten und Hilfsfunktionen für index.html und wochenplan.html.
   Braucht vorher: rewe.js (window.R_REWE), rezepte.js, naehrwerte.js. */
const R_REWE = window.R_REWE || [];
/* ---- Daten zusammenführen ----
   REWE-Rezepte (oben, eingebettet) + Trello-Rezepte (rezepte.js).
   Einheitliche Felder: region, tags, kind, src {label,url}, credit. */
const REWE_REGION = {'Italien':'Mediterran','Mediterran':'Mediterran','Mediterran, Italien':'Mediterran','Regional':'Mitteleuropa'};
const R = [
  ...R_REWE.map(r => ({...r, region: REWE_REGION[r.cui] || 'Sonstiges', kind: 'recipe', origin: 'REWE',
                       src: {label: 'REWE', url: r.url}})),
  ...(window.REZEPTE_TRELLO || []).map(r => {
    const first = (r.links || [])[0];
    return {...r, desc: r.desc || '', cui: r.region,
            src: first ? {label: host(first[1]), url: first[1]} : null};
  })
];
// Nährwerte anhängen; Schwellen = gut ein Drittel (Eisen) bzw. ein Viertel (B12) des Tagesbedarfs
const FE_HI = 3.7, B12_HI = 1.0;
for (const r of R) {
  const n = (window.NAEHRWERTE || {})[r.slug];
  if (!n) continue;
  r.nutr = n;
  r.tags = [...(r.tags || [])];
  if (n.fe >= FE_HI) r.tags.push('Viel Eisen');
  if (n.b12 >= B12_HI) r.tags.push('Viel B12');
}
const dec = v => String(v).replace('.', ',');
function host(u){ try { return new URL(u).hostname.replace(/^www\./,''); } catch(e) { return 'Quelle'; } }

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const FR = {0.25:'¼',0.5:'½',0.75:'¾',0.33:'⅓',0.67:'⅔',0.2:'⅕',0.13:'⅛'};
const UF = {'¼':0.25,'½':0.5,'¾':0.75,'⅓':1/3,'⅔':2/3,'⅛':0.125};

function num(v){
  const r = Math.round(v*100)/100;
  if (Number.isInteger(r)) return String(r);
  const w = Math.floor(r), f = Math.round((r-w)*100)/100;
  if (FR[f]) return (w ? w+' ' : '') + FR[f];
  return String(r).replace('.', ',');
}
// Zahl am Zeilenanfang lesen: "200.0", "1,25", "½", "1½", "3–4"
function parseAmt(s){
  const m = s.match(/^(\d+(?:[.,]\d+)?)?([¼½¾⅓⅔⅛])?(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?(?=\s|$)/);
  if (!m || (!m[1] && !m[2])) return null;
  const a = (m[1] ? parseFloat(m[1].replace(',','.')) : 0) + (m[2] ? UF[m[2]] : 0);
  const b = m[3] ? parseFloat(m[3].replace(',','.')) : null;
  return {a, b, len: m[0].length};
}
const UNITS = /^(g|kg|ml|l|cl|EL|TL|Pck\.|Päck\.|Bd\.|Bund|Dose\(n\)|Dose|Schote\(n\)|Zehe\(n\)|Stiel\(e\)|Stiele|Zweig\(e\)|Zweige|Blätter|Kopf|Handvoll|Prise|Messerspitze|Tasse|Becher|Scheiben|Kugeln|cm)\s+(.*)$/;
// Zutat skalieren: liefert {amt, rest}
function ing(line, factor){
  const p = parseAmt(line);
  if (!p) return {amt:'', rest:line};
  let rest = line.slice(p.len).trim(), unit = '';
  const u = rest.match(UNITS);
  if (u){ unit = ' '+u[1]; rest = u[2]; }
  const amt = num(p.a*factor) + (p.b != null ? '–' + num(p.b*factor) : '');
  return {amt: amt + unit, rest};
}
const stars = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5-Math.round(n));
const time = m => m >= 60 ? (m%60 ? Math.floor(m/60)+' h '+(m%60)+' min' : Math.floor(m/60)+' h') : m+' min';
const isHd = s => s.startsWith('# ');

/* ---- Mengen-Eingabe (Rezepte mit ystep, z. B. Liter) ---- */
const AMT = JSON.parse(localStorage.getItem('kochbuch-mengen') || '{}');
const amtOf = r => AMT[r.slug] || r.yld;
const fmtQ = v => String(v).replace('.', ',');
const clampQ = (r, v) => Math.round(Math.min(r.ymax || 20, Math.max(r.ystep, v)) * 1000) / 1000;
const parseQ = s => parseFloat(String(s).replace(',', '.'));
function setAmt(r, v){ AMT[r.slug] = v; localStorage.setItem('kochbuch-mengen', JSON.stringify(AMT)); }
