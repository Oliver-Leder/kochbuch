/* ---- Wochenplan & Einkaufsliste ----
   Speicher (localStorage „kochbuch-plan“) für beide Seiten:
   - index.html: Button „＋ Plan & Einkauf“ auf jeder Kachel legt das Rezept in die Spalte „Offen“.
   - wochenplan.html: eigene Seite mit Plan (Mo–So, Morgens/Mittags/Abends, Tagessummen pro Portion),
     freien Einträgen (z. B. „Brot mit gekauften Belägen“), automatischer Anordnung und Einkaufsliste.
   Braucht aus kern.js: R, esc, parseAmt, UNITS, num, isHd, amtOf. */
(function(){
const KEY = 'kochbuch-plan';
const DAYS = ['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const SLOTS = [['f','Morgens'],['m','Mittags'],['a','Abends']];
const SLOTNAME = Object.fromEntries(SLOTS);
const M = window.MAKROS || {};
let S = load();
let tab = location.hash === '#einkauf' ? 'shop' : 'plan';
const PAGE = document.getElementById('planpage');

function load(){
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.items)) return {checked:{}, extra:[], ...s}; } catch(e) {}
  return {items: [], checked: {}, extra: []};
}
function save(){ localStorage.setItem(KEY, JSON.stringify(S)); badge(); }
const isFree = i => !i.slug;
const byslug = slug => R.find(r => r.slug === slug);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmt = (v, d = 0) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('de-DE');
window.planCount = slug => S.items.filter(i => i.slug === slug).length;

function add(slug){
  const r = byslug(slug); if (!r) return;
  S.items.push({id: uid(), slug, day: null, slot: null, por: r.ystep ? amtOf(r) : (r.yld || null)});
  save();
}

/* ---- Regeln für die automatische Anordnung ----
   Anteile an der Energie: Eiweiß und KH 4 kcal/g, Fett 9 kcal/g. */
function profile(slug){
  const m = M[slug], r = byslug(slug);
  if (!m || !m.kcal) return null;
  const sweetRegion = r && ['Backen & Süßes','Dessert'].includes(r.region);
  const breakfast = r && [r.region, ...(r.also || [])].includes('Frühstück');
  return {
    kcal: m.kcal, p: m.p, f: m.f, kh: m.kh, z: m.z,
    P: m.p * 4 / m.kcal, F: m.f * 9 / m.kcal, Z: m.z * 4 / m.kcal, KH: m.kh * 4 / m.kcal,
    sweet: sweetRegion || m.z * 4 / m.kcal >= 0.2,
    light: m.kcal < 300 && !sweetRegion,
    breakfast,
  };
}
// Kosten je Mahlzeit (kleiner = passender) und Begründung
function cost(pr, slot){
  let c = 0; const why = [];
  if (slot === 'f'){
    if (pr.breakfast){ c -= 4; why.push('Frühstücksrezept'); }
    if (pr.sweet){ c -= 3; why.push('süß → früh am Tag'); }
    else if (pr.kcal < 350 && pr.F < 0.4){ c -= 0.5; why.push('leicht'); }
    else c += 4;                                     // herzhafte Hauptgerichte nicht zum Frühstück
    c -= pr.KH * 1.5;
  }
  if (slot === 'm'){
    c -= pr.F * 4;                                   // Fett lieber mittags als abends
    if (pr.F >= 0.35) why.push(`Fett ${Math.round(pr.F * 100)} % → mittags statt abends`);
    if (pr.sweet){ c -= 1; why.push('süß → nicht zu spät'); }
    if (pr.kcal >= 600){ c -= 1; why.push('groß → erste Tageshälfte'); }
    c -= pr.KH * 1;
  }
  if (slot === 'a'){
    c -= pr.P * 10;                                  // Eiweiß abends
    if (pr.P >= 0.17) why.push(`Eiweiß ${Math.round(pr.P * 100)} % → abends`);
    if (pr.sweet){ c += 6; why.push('süß'); }
    c += Math.max(0, pr.F - 0.35) * 8;
    c += Math.max(0, pr.kcal - 650) / 150;            // Abendessen eher leichter
    c += pr.Z * 6;
    if (pr.light) { c -= 0.5; why.push('leicht'); }
  }
  return {c, why};
}
function autoArrange(){
  const open = S.items.filter(i => i.day == null && !isFree(i));   // freie Einträge ordnet man selbst zu
  if (!open.length) return 0;
  const load = {}; // Belegung je Tag+Slot
  const kcalDay = Array(7).fill(0);
  for (const i of S.items) if (i.day != null){
    load[i.day + i.slot] = (load[i.day + i.slot] || 0) + 1;
    kcalDay[i.day] += (M[i.slug] || {}).kcal || 0;
  }
  // Rezepte mit der deutlichsten Vorliebe zuerst
  const cand = open.map(i => {
    const pr = profile(i.slug);
    const cs = SLOTS.map(([s]) => [s, pr ? cost(pr, s) : {c: s === 'f' ? 5 : 0, why: []}]).sort((a, b) => a[1].c - b[1].c);
    return {i, cs, gap: cs[1][1].c - cs[0][1].c};
  }).sort((a, b) => b.gap - a.gap);
  for (const {i, cs} of cand){
    let best = null;
    for (const [s, {c, why}] of cs){
      for (let d = 0; d < 7; d++){
        const n = load[d + s] || 0;
        const near = S.items.some(o => o !== i && o.slug === i.slug && o.day != null && Math.abs(o.day - d) <= 1);
        // Slot-Passung + freie Plätze + gleichmäßige Tage + Abwechslung
        const score = c + n * 6 + kcalDay[d] / 900 + (near ? 3 : 0) + d * 0.01;
        if (!best || score < best.score) best = {score, d, s, why};
      }
    }
    i.day = best.d; i.slot = best.s; i.why = best.why.join(' · ') || 'freier Platz';
    load[best.d + best.s] = (load[best.d + best.s] || 0) + 1;
    kcalDay[best.d] += (M[i.slug] || {}).kcal || 0;
  }
  save();
  return open.length;
}

/* ---- Einkaufsliste ---- */
// Gewürze und Grundvorrat stehen in einem eigenen Abschnitt „Vorrat prüfen“
const VORRAT = /^(salz|pfeffer|meersalz|zucker|vanillezucker|puderzucker|backpulver|speisestärke|mehl zum|mehl für|öl|olivenöl|rapsöl|pflanzenöl|bratöl|kokosöl|sesamöl|butter zum|butterschmalz|sojasoße|senf|tomatenmark|gemüsebrühe|instant|essig)|pulver|kümmel|zimt|muskat|curry|koriander|kurkuma|oregano|gerebelt|lorbeer|cayenne|chiliflocken|kräuter der provence|tandoori|ras el|garam|safran|zum braten|zum ausbacken|nach geschmack|nach belieben/i;
function shopping(){
  const map = new Map(), loose = new Map();
  for (const it of S.items){
    const r = isFree(it) ? {name: it.txt, ing: it.shop || []} : byslug(it.slug);
    if (!r || r.kind === 'note') continue;
    const f = r.yld && it.por ? it.por / r.yld : 1;
    for (const line of r.ing || []){
      if (isHd(line)) continue;
      const p = parseAmt(line);
      let rest = p ? line.slice(p.len).trim() : line, unit = '';
      const u = rest.match(UNITS);
      if (u){ unit = u[1]; rest = u[2]; }
      const name = rest.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim()
        .replace(/^(etwas|evtl\.)\s+/i, '').replace(/,\s*(getrennt|gewürfelt|gehackt|gepresst|fein gerieben)$/i, '');
      if (!p){
        const k = name.toLowerCase();
        if (!loose.has(k)) loose.set(k, {name, from: new Set()});
        loose.get(k).from.add(r.name);
        continue;
      }
      const k = unit + '|' + name.toLowerCase();
      if (!map.has(k)) map.set(k, {name, unit, a: 0, from: new Set()});
      const e = map.get(k); e.a += (p.b != null ? (p.a + p.b) / 2 : p.a) * f; e.from.add(r.name);
    }
  }
  const rows = [...map.values()].map(e => ({key: 'q|' + e.unit + '|' + e.name.toLowerCase(),
      txt: e.name, amt: num(e.a) + (e.unit ? ' ' + e.unit : ''), from: [...e.from]}))
    .concat([...loose.values()].map(e => ({key: 'l|' + e.name.toLowerCase(), txt: e.name, amt: '', from: [...e.from]})))
    .concat(S.extra.map(x => ({key: 'x|' + x.id, txt: x.txt, amt: '', from: [], extra: x.id})));
  for (const x of rows) x.stock = !x.extra && VORRAT.test(x.txt);
  return rows.filter(x => !/^(wasser|lauwarmes wasser|warmes wasser|mineralwasser)/i.test(x.txt) && !/^\d|^ein paar/.test(x.txt) || x.extra)
    .sort((a, b) => (!!S.checked[a.key]) - (!!S.checked[b.key]) || a.txt.localeCompare(b.txt, 'de'));
}

/* ---- Kochbuch (index.html): Button auf den Kacheln, Link zur Seite ---- */
function badge(){
  const n = S.items.length;
  document.querySelectorAll('.planfab').forEach(f => f.innerHTML = `🗓 Wochenplan &amp; Einkauf${n ? ` <span>${n}</span>` : ''}`);
}
if (!PAGE){
  const grid = document.getElementById('grid'), sheetEl = document.getElementById('sheet');
  if (grid) grid.addEventListener('click', e => {
    const b = e.target.closest('[data-plan]'); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    add(b.dataset.plan);
    b.classList.add('added'); b.innerHTML = `✓ Im Plan (${planCount(b.dataset.plan)}) ＋`;
  }, true);
  if (sheetEl) sheetEl.addEventListener('click', e => {
    const b = e.target.closest('[data-plan]'); if (!b) return;
    add(b.dataset.plan); b.innerHTML = `✓ Im Plan (${planCount(b.dataset.plan)}) · noch einmal ＋`;
  });
  window.addEventListener('storage', e => { if (e.key === KEY){ S = load(); badge(); if (typeof render === 'function') render(); } });
  badge();
  if (typeof render === 'function') render();
  return;
}

/* ---- Seite wochenplan.html ---- */
const today = (new Date().getDay() + 6) % 7;   // 0 = Montag
let formTarget = '';                           // Ziel für den nächsten Eintrag: '' = Offen, sonst Tag+Slot

function itemHtml(i){
  const free = isFree(i), r = free ? null : byslug(i.slug);
  if (!free && !r) return '';
  const m = free ? null : M[i.slug];
  const opts = `<option value="">Offen</option>` + DAYS.map((d, di) => SLOTS.map(([s, sn]) =>
    `<option value="${di}${s}"${i.day === di && i.slot === s ? ' selected' : ''}>${d.slice(0, 2)} · ${sn}</option>`).join('')).join('');
  return `<div class="pi${free ? ' free' : ''}" draggable="true" data-id="${i.id}">
    <div class="pih">${free ? `<span class="pit" data-edit="${i.id}" title="Bearbeiten">${esc(i.txt)}</span>`
        : `<a href="index.html#${r.slug}">${esc(r.name)}</a>`}
      <button class="pix" data-del="${i.id}" title="Entfernen">✕</button></div>
    ${m ? `<div class="pim">${m.kcal} kcal · E ${fmt(m.p)} · F ${fmt(m.f)} · KH ${fmt(m.kh)} · Z ${fmt(m.z)} g</div>` : ''}
    ${free ? `<div class="pim">${i.shop && i.shop.length ? '🛒 ' + esc(i.shop.join(', ')) : 'eigener Eintrag, ohne Nährwerte'}</div>` : ''}
    ${i.why && i.day != null ? `<div class="piw">✨ ${esc(i.why)}</div>` : ''}
    <div class="pic"><select data-move="${i.id}" aria-label="Tag und Mahlzeit">${opts}</select>
      ${r && r.yld ? `<label title="Kochmenge für die Einkaufsliste"><input type="text" inputmode="decimal" data-por="${i.id}" value="${String(i.por ?? r.yld).replace('.', ',')}"> ${esc(r.yunit || 'Port.')}</label>` : ''}</div>
  </div>`;
}
function daySum(d){
  const s = {kcal: 0, p: 0, f: 0, kh: 0, z: 0, miss: 0};
  for (const i of S.items) if (i.day === d){
    const m = !isFree(i) && M[i.slug]; if (!m){ s.miss++; continue; }
    for (const k of ['kcal','p','f','kh','z']) s[k] += m[k];
  }
  return s;
}
function sumHtml(s){
  const miss = s.miss ? `<small>${s.miss} ohne Nährwerte</small>` : '';
  if (!s.kcal) return `<div class="psum empty">${miss || 'noch nichts geplant'}</div>`;
  const fq = s.f * 9 / s.kcal;
  return `<div class="psum">
    <b>${fmt(s.kcal)} kcal</b>
    <span>Eiweiß <b>${fmt(s.p)} g</b></span>
    <span${fq > 0.35 ? ' class="warn" title="mehr als 35 % der Energie aus Fett"' : ''}>Fett <b>${fmt(s.f)} g</b></span>
    <span>KH <b>${fmt(s.kh)} g</b></span>
    <span${s.z > 50 ? ' class="warn" title="WHO: freier Zucker unter 50 g am Tag, besser unter 25 g (hier ist aller Zucker gezählt, auch aus Obst und Milch)"' : ''}>Zucker <b>${fmt(s.z)} g</b></span>
    ${miss}</div>`;
}
const RULES = `<details class="rules"><summary>Nach welchen Regeln ordnet „Automatisch anordnen“?</summary>
  <ul>
    <li><b>Zucker früh, nicht spät:</b> Süßes kommt morgens oder mittags, nie abends. Abends wirkt Insulin schlechter, der Blutzucker steigt nach derselben Mahlzeit stärker an als morgens (<a href="https://www.aok.de/pk/magazin/ernaehrung/gesunde-ernaehrung/dr-angela-bechthold-wie-sinnvoll-chrononutrition-ist/" target="_blank" rel="noopener">AOK-Interview mit Dr. Angela Bechthold, DGE</a>).</li>
    <li><b>Fett eher mittags:</b> In einer Studie des Deutschen Instituts für Ernährungsforschung (DIfE) mit 29 Männern aktivierte ein fettreiches Abendessen entzündungsfördernde Gene im Fettgewebe; Fett früher am Tag verbesserte die Insulinempfindlichkeit (<a href="https://www.wissenschaft.de/gesundheit-medizin/fett-oder-kohlenhydrate-auf-die-tageszeit-kommt-es-an/" target="_blank" rel="noopener">wissenschaft.de, 2026</a>). Gerichte mit über 35 % Energie aus Fett landen deshalb bevorzugt mittags.</li>
    <li><b>Eiweiß gern abends:</b> Eiweißreiche Gerichte (ab etwa 17 % der Energie) kommen bevorzugt abends: Sie lassen den Blutzucker kaum steigen, und 20–40 g Eiweiß am Abend unterstützen den nächtlichen Muskelaufbau (<a href="https://jissn.biomedcentral.com/articles/10.1186/s12970-017-0189-4" target="_blank" rel="noopener">Position Stand der International Society of Sports Nutrition, 2017</a>).</li>
    <li><b>Abends leichter:</b> Den größeren Teil der Energie in der ersten Tageshälfte essen; sehr große Gerichte (über 650 kcal) wandern eher auf mittags. Die letzte Mahlzeit am besten 2–3 Stunden vor dem Schlafen (<a href="https://www.apotheken-umschau.de/gesund-bleiben/ernaehrung/essen-wie-wirkt-uhrzeit-von-mahlzeiten-auf-gesundheit-880129.html" target="_blank" rel="noopener">Apotheken Umschau</a>).</li>
    <li><b>Abwechslung:</b> Die Tage werden gleichmäßig gefüllt, dasselbe Rezept nicht an zwei Tagen hintereinander. Herzhafte Hauptgerichte kommen nicht aufs Frühstück, Frühstücksrezepte bevorzugt morgens.</li>
    <li><b>Eigene Einträge</b> (ohne Rezept) bleiben, wo du sie hinlegst; sie haben keine Nährwerte.</li>
  </ul>
  <p>Die Tageszeit ist nur eine kleine Stellschraube; was und wie viel man isst, zählt mehr. Orientierung pro Tag: Fett höchstens 30–35 % der Energie, Eiweiß etwa 0,8 g je kg Körpergewicht (DGE), freier Zucker unter 50 g, besser unter 25 g (WHO). Die Nährwerte sind aus den Zutaten geschätzt (BLS 4.0 und USDA) und gelten pro Portion; der Zucker umfasst auch den aus Obst und Milch.</p>
</details>`;
const targetOpts = sel => `<option value="">Offen</option>` + DAYS.map((d, di) => SLOTS.map(([s, sn]) =>
  `<option value="${di}${s}"${sel === di + s ? ' selected' : ''}>${d}${di === today ? ' (heute)' : ''} · ${sn}</option>`).join('')).join('');
const recipeList = () => R.filter(r => r.kind !== 'note').map(r => `<option value="${esc(r.name)}"></option>`).join('');

function paint(){
  const open = S.items.filter(i => i.day == null);
  const openRecipes = open.filter(i => !isFree(i)).length;
  const shop = tab === 'shop' ? shopping() : [];
  document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === tab)));
  PAGE.innerHTML = tab === 'plan' ? `
    <form class="pform" data-entry>
      <input name="t" list="rezeptliste" placeholder="Rezept suchen oder eigenen Eintrag schreiben, z. B. Brot mit gekauften Belägen" autocomplete="off" required>
      <input name="shop" placeholder="Einkauf dazu, mit Komma getrennt (z. B. Brot, Käse, Hummus)" autocomplete="off">
      <select name="where" aria-label="Wohin">${targetOpts(formTarget)}</select>
      <button class="btn">＋ Eintragen</button>
      <datalist id="rezeptliste">${recipeList()}</datalist>
      <small class="pformhint">Passt der Text zu einem Rezept, wird das Rezept eingetragen (mit Zutaten und Nährwerten). Sonst entsteht ein eigener Eintrag; was du unter „Einkauf“ schreibst, kommt auf die Einkaufsliste.</small>
    </form>
    <div class="pactions">
      <button class="btn" data-auto ${openRecipes ? '' : 'disabled'}>✨ Automatisch anordnen</button>
      <button class="chip" data-reset ${S.items.some(i => i.day != null) ? '' : 'disabled'}>Alles zurück nach Offen</button>
      <button class="chip" data-clear ${S.items.length ? '' : 'disabled'}>Plan leeren</button>
      <span class="pnote" id="pnote"></span>
    </div>
    ${RULES}
    <div class="board">
      <section class="pcol popen" data-drop="">
        <h3>Offen <span>${open.length}</span></h3>
        ${open.map(itemHtml).join('') || '<p class="phint">Rezepte über „＋ Plan &amp; Einkauf“ im <a href="index.html">Kochbuch</a> oder das Feld oben hinzufügen.</p>'}
      </section>
      ${DAYS.map((d, di) => `<section class="pcol${di === today ? ' today' : ''}">
        <h3>${d}${di === today ? ' <span>heute</span>' : ''}</h3>
        ${SLOTS.map(([s, sn]) => `<div class="pslot" data-drop="${di}${s}"><h4>${sn}<button class="pslotadd" data-addto="${di}${s}" title="Eintrag für ${d} ${sn.toLowerCase()}">＋</button></h4>
          ${S.items.filter(i => i.day === di && i.slot === s).map(itemHtml).join('')}</div>`).join('')}
        ${sumHtml(daySum(di))}
      </section>`).join('')}
    </div>` : `
    <div class="pactions">
      <form class="padd" data-addform><input name="t" placeholder="Eigenen Eintrag hinzufügen, z. B. Milch" autocomplete="off"><button class="chip">＋</button></form>
      <button class="chip" data-copy ${shop.length ? '' : 'disabled'}>📋 Liste kopieren</button>
      <button class="chip" data-uncheck ${Object.keys(S.checked).length ? '' : 'disabled'}>Haken entfernen</button>
      <span class="pnote" id="pnote"></span>
    </div>
    ${shop.length ? `<p class="phint">Aus ${S.items.length} ${S.items.length === 1 ? 'Eintrag' : 'Einträgen'} im Wochenplan; Mengen nach der Kochmenge im Plan.</p>
    ${[['Einkaufen', shop.filter(x => !x.stock)], ['Vorrat prüfen', shop.filter(x => x.stock)]].filter(([, l]) => l.length).map(([h, l]) => `
    <h3 class="sec shoph">${h} <span>${l.filter(x => !S.checked[x.key]).length}</span></h3>
    <ul class="shop">${l.map(x => `<li class="${S.checked[x.key] ? 'done' : ''}" data-key="${esc(x.key)}">
      <span class="dot"></span><span class="st">${x.amt ? `<b>${esc(x.amt)}</b> ` : ''}${esc(x.txt)}
      ${x.from.length ? `<small>${esc(x.from.join(', '))}</small>` : ''}</span>
      ${x.extra ? `<button class="pix" data-delx="${x.extra}" title="Entfernen">✕</button>` : ''}</li>`).join('')}</ul>`).join('')}`
    : '<p class="phint">Die Einkaufsliste ist leer. Einträge im Wochenplan oder oben hinzufügen.</p>'}`;
  badge();
}
const note = h => { const n = document.getElementById('pnote'); if (n) n.innerHTML = h; return n; };
const place = (i, v) => { i.day = v ? +v[0] : null; i.slot = v ? v[1] : null; delete i.why; };
const splitShop = s => String(s || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);

document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => {
  tab = b.dataset.tab; history.replaceState(null, '', tab === 'shop' ? '#einkauf' : location.pathname + location.search); paint();
});
PAGE.addEventListener('click', e => {
  const del = e.target.closest('[data-del]');
  if (del){ S.items = S.items.filter(i => i.id !== del.dataset.del); save(); return paint(); }
  const at = e.target.closest('[data-addto]');
  if (at){ formTarget = at.dataset.addto; paint(); PAGE.querySelector('[data-entry] input').focus(); return; }
  const ed = e.target.closest('[data-edit]');
  if (ed){
    const i = S.items.find(x => x.id === ed.dataset.edit);
    S.items = S.items.filter(x => x !== i); save();
    formTarget = i.day != null ? i.day + i.slot : ''; paint();
    const f = PAGE.querySelector('[data-entry]'); f.t.value = i.txt; f.shop.value = (i.shop || []).join(', ');
    f.t.focus(); note('Eintrag zum Bearbeiten ins Feld oben geholt. Mit „＋ Eintragen“ speichern.');
    return;
  }
  if (e.target.closest('[data-auto]')){
    const n = autoArrange(); paint();
    note(n ? `${n} ${n === 1 ? 'Rezept' : 'Rezepte'} verteilt. Begründung steht am Rezept.` : '');
    return;
  }
  if (e.target.closest('[data-reset]')){ S.items.forEach(i => place(i, '')); save(); return paint(); }
  if (e.target.closest('[data-clear]')){
    const keep = S.items; S.items = []; save(); paint();
    note('Plan geleert. <button class="chip" data-undo>Rückgängig</button>').querySelector('[data-undo]').onclick = () => { S.items = keep; save(); paint(); };
    return;
  }
  const delx = e.target.closest('[data-delx]');
  if (delx){ S.extra = S.extra.filter(x => x.id !== delx.dataset.delx); delete S.checked['x|' + delx.dataset.delx]; save(); return paint(); }
  if (e.target.closest('[data-uncheck]')){ S.checked = {}; save(); return paint(); }
  if (e.target.closest('[data-copy]')){
    const txt = shopping().filter(x => !S.checked[x.key]).map(x => '- ' + (x.amt ? x.amt + ' ' : '') + x.txt + (x.from.length ? ' (' + x.from.join(', ') + ')' : '') + (x.stock ? ' [Vorrat prüfen]' : '')).join('\n');
    navigator.clipboard.writeText(txt).then(() => note('Offene Einträge kopiert.'), () => note('Kopieren nicht möglich.'));
    return;
  }
  const li = e.target.closest('ul.shop li');
  if (li && !e.target.closest('button')){ const k = li.dataset.key; if (S.checked[k]) delete S.checked[k]; else S.checked[k] = 1; save(); paint(); }
});
PAGE.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  if (f.matches('[data-addform]')){
    const t = f.t.value.trim(); if (!t) return;
    S.extra.push({id: uid(), txt: t}); save(); paint();
    PAGE.querySelector('[data-addform] input').focus();
    return;
  }
  if (f.matches('[data-entry]')){
    const t = f.t.value.trim(); if (!t) return;
    const where = f.where.value, r = R.find(x => x.kind !== 'note' && x.name.toLowerCase() === t.toLowerCase());
    const item = r ? {id: uid(), slug: r.slug, por: r.ystep ? amtOf(r) : (r.yld || null)} : {id: uid(), txt: t, shop: splitShop(f.shop.value)};
    place(item, where); S.items.push(item); formTarget = where; save(); paint();
    note(r ? `„${esc(r.name)}“ eingetragen.` : `Eigener Eintrag „${esc(t)}“ gespeichert.`);
    PAGE.querySelector('[data-entry] input').focus();
  }
});
PAGE.addEventListener('change', e => {
  const mv = e.target.closest('[data-move]');
  if (mv){ place(S.items.find(x => x.id === mv.dataset.move), mv.value); save(); return paint(); }
  const po = e.target.closest('[data-por]');
  if (po){
    const i = S.items.find(x => x.id === po.dataset.por), v = parseFloat(po.value.replace(',', '.'));
    if (v > 0) i.por = v; save(); paint();
  }
  if (e.target.name === 'where') formTarget = e.target.value;
});
// Ziehen & Ablegen
let dragId = null;
PAGE.addEventListener('dragstart', e => {
  const p = e.target.closest('.pi'); if (!p) return;
  dragId = p.dataset.id; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId);
  p.classList.add('drag');
});
PAGE.addEventListener('dragend', () => { dragId = null; PAGE.querySelectorAll('.over,.drag').forEach(x => x.classList.remove('over','drag')); });
PAGE.addEventListener('dragover', e => {
  const z = e.target.closest('[data-drop]'); if (!z || !dragId) return;
  e.preventDefault(); PAGE.querySelectorAll('.over').forEach(x => x !== z && x.classList.remove('over')); z.classList.add('over');
});
PAGE.addEventListener('drop', e => {
  const z = e.target.closest('[data-drop]'); if (!z || !dragId) return;
  e.preventDefault(); place(S.items.find(x => x.id === dragId), z.dataset.drop); save(); paint();
});
window.addEventListener('storage', e => { if (e.key === KEY){ S = load(); paint(); } });
paint();
})();
