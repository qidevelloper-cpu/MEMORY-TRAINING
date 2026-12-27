/* Atelier, code des siècles et technique des dates.
   S.tab.v["c19"] = { w: image du siècle, e: erreurs } ; « c-5 » = 5ᵉ siècle avant J.-C.
   S.pref.v.dat = { m: modèle, own: modèle écrit par Daniel, list: ses dates, src: sources cochées, c: siècles cochés }.
   Pour coder, on regarde les deux premiers chiffres : 1900 va avec 1901 à 1999, même si l'histoire le met au 19ᵉ siècle. */
const CENTURY_IDEAS = { 19: "la tour Eiffel", 20: "un gros train", 21: "une grande tablette" }; // exemples donnés par Daniel
const CENTURIES = [...range(21).map((i) => 21 - i), ...range(10).map((i) => -(i + 1))];
const centuryOf = (y) => (y > 0 ? Math.floor(y / 100) + 1 : -(Math.floor(-y / 100) + 1));
const ordinal = (n) => (n === 1 ? "1ᵉʳ" : n + "ᵉ");
const centuryName = (c) => (c > 0 ? ordinal(c) : `${ordinal(-c)} av. J.-C.`);
const centuryYears = (c) => {
  const from = (Math.abs(c) - 1) * 100;
  return `${from || 1} à ${from + 99}${c < 0 ? " av. J.-C." : ""}`;
};
const centuryEntry = (c) => S.tab.v["c" + c] || {};
const centuryImage = (c) => centuryEntry(c).w ?? CENTURY_IDEAS[c] ?? "";
const saveCentury = (c, o) => save("tab", { ...S.tab.v, ["c" + c]: { ...centuryEntry(c), ...o } });
const yearText = (y) => (y < 0 ? `${-y} av. J.-C.` : String(y));

/* ---------- technique : un modèle de phrase ---------- */
const DATE_MODELS = {
  a: { t: "Personnage, action, siècle", m: "{personnage} {action} devant {siècle}" },
  b: { t: "Siècle d'abord", m: "Dans {siècle} : {personnage} {action}" },
  c: { t: "Siècle et image du nombre", m: "{image} posé sur {siècle}" },
  d: { t: "Trois derniers chiffres", m: "{scène} Tout se passe devant {siècle}" },
};
const DATE_PIECES = {
  siècle: "l'image du siècle",
  personnage: "le personnage des deux derniers chiffres",
  action: "son action",
  image: "l'image de ta table 00–99",
  scène: "la scène des trois derniers chiffres",
  événement: "l'événement à retenir",
};
const datePref = () => ({ m: "a", own: "", list: "", src: ["cg", "moi"], c: [], ...(S.pref.v.dat || {}) });
const setDatePref = (o) => save("pref", { ...S.pref.v, dat: { ...datePref(), ...o } });
const dateModel = () =>
  (datePref().m === "moi" && datePref().own.trim()) || (DATE_MODELS[datePref().m] || DATE_MODELS.a).m;
/* L'image complète d'une date. Une pièce qui manque est dite entre crochets. */
function dateScene({ y, t }) {
  const n = Math.abs(y) % 100,
    three = Math.abs(y) % 1000,
    c = centuryOf(y),
    or = (x, name) => x || `[${name}]`,
    piece = {
      siècle: or(centuryImage(c), `ton image du ${centuryName(c)} siècle`),
      personnage: or(heroOf(n) && heroInside(heroOf(n)), `ton personnage ${n}`),
      action: moveOf(n) ? moveText(moveOf(n)) : `[action de ${n}]`,
      image: tv(n),
      scène: or(numScenes(three)[0]?.text, `ta scène ${three}`),
      événement: t,
    };
  return heroFirst(dateModel().replace(/\{([^}]+)\}/g, (all, k) => piece[k.trim().toLowerCase()] ?? all));
}

/* ---------- dates à travailler ---------- */
/* Fiches d'un livre avec une année précise. Pas les personnes : leur date est une vie ou un règne, donc deux années. */
const exactYear = (s) => /^\d{3,4}(-|$)/.exec(s);
const bookDates = (id) =>
  (SHEET_BOOKS[id].dates ??= SHEET_BOOKS[id].sheets
    .filter((f) => f.date && !"CP".includes(f.k) && exactYear(f.date))
    .map((f) => ({ y: f.year, t: capital(f.n), id: f.id })));
/* Ma liste : « 1960 indépendance de la Côte d'Ivoire », « -52 Alésia » ou « 52 av. J.-C. Alésia ». */
function readDates(text) {
  return text
    .split("\n")
    .map((line) => /^\s*(-?)(\d{1,4})\s*(av\.? ?J\.?-?C\.?)?\s*[:;,|–-]?\s*(.+?)\s*$/i.exec(line))
    .filter(Boolean)
    .map(([, minus, y, before, t]) => ({ y: minus || before ? -y : +y, t, id: "moi:" + t }));
}
const DATE_SOURCES = {
  moi: { t: "Ma liste", all: () => readDates(datePref().list) },
  ...Object.fromEntries(
    ["cg", "my"].map((id) => [
      id,
      { t: { cg: "Culture générale", my: "Mythologie" }[id], all: () => bookDates(id) },
    ]),
  ),
};
function datePool() {
  const p = datePref(),
    all = p.src.flatMap((k) => DATE_SOURCES[k]?.all() || []);
  return p.c.length ? all.filter((x) => p.c.includes(centuryOf(x.y))) : all;
}

/* ---------- pages ---------- */
let DT = null, // séance en cours : { mode, qs, n, ok, given }
  oldCenturies = false; // siècles anciens affichés
const DATE_ROUND = 10;
const DATE_MODES = {
  code: ["Coder une date", "L'appli montre la date et ton image."],
  annee: ["Événement → année", "Tu écris l'année."],
  siecle: ["Année → siècle", "Tu retrouves l'image du siècle."],
  ordre: ["Remettre en ordre", "Cinq événements, du plus ancien au plus récent."],
};
function centuryRow(c, counts) {
  return `<div class="pao siec"><b>${centuryName(c)}</b><div><input type="text" id="ce${c}" data-cen="${c}" value="${esc(centuryImage(c))}" placeholder="Ton image" aria-label="Image du ${centuryName(c)} siècle"><small>${centuryYears(c)}${counts[c] ? `, ${plural(counts[c], "date")}` : ""}</small></div></div>`;
}
function centuriesV() {
  if (DT) return dateGameV();
  const p = datePref(),
    all = p.src.flatMap((k) => DATE_SOURCES[k]?.all() || []),
    counts = {},
    pool = datePool(),
    sample = pool.find((x) => x.y === 1492) || pool[0] || { y: 1960, t: "Indépendance de la Côte d'Ivoire" };
  for (const x of all) counts[centuryOf(x.y)] = (counts[centuryOf(x.y)] || 0) + 1;
  const shown = CENTURIES.filter((c) => oldCenturies || c >= 15);
  return `<div class="st" style="gap:44px">${back("atelier", "Atelier")}${pageHead("atelier", "Mon code des siècles", "Une image pour chaque siècle, puis ta technique pour les dates.")}
  <section class="st"><h2>Mes siècles</h2><div>${shown.map((c) => centuryRow(c, counts)).join("")}</div><div><button class="b" data-a="cenold">${oldCenturies ? "Cacher les siècles anciens" : "Voir les siècles plus anciens"}</button></div><p class="m">Pour coder, on regarde les deux premiers chiffres : 1900 va avec le 20ᵉ. En histoire, 1900 est la dernière année du 19ᵉ siècle.</p></section>
  <section class="st"><h2>Ma technique des dates</h2><p>Choisis un modèle, ou écris le tien.</p><div class="menu">${Object.entries(
    DATE_MODELS,
  )
    .map(
      ([k, x]) =>
        `<button class="tile choice" data-a="datmodel:${k}" aria-pressed="${p.m === k}"><span class="gl">${p.m === k ? "✓" : k.toUpperCase()}</span><span class="tx"><b>${x.t}</b><span>${esc(x.m)}</span></span></button>`,
    )
    .join(
      "",
    )}</div><label class="free wide">Mon modèle à moi<input type="text" id="datown" value="${esc(p.own)}" placeholder="{siècle} tombe sur {personnage} qui {action}" autocomplete="off"></label><div class="r"><button class="b" data-a="datmodel:moi" aria-pressed="${p.m === "moi"}">Utiliser mon modèle</button></div>
  <details class="box"><summary>Les mots que je peux mettre entre accolades</summary><ul>${Object.entries(
    DATE_PIECES,
  )
    .map(([k, d]) => `<li><b>{${k}}</b> : ${d}</li>`)
    .join("")}</ul></details>
  <div class="box st"><p class="m">Exemple</p><p><b>${yearText(sample.y)}</b>, ${esc(sample.t)}</p><p class="say" id="datsample">${esc(dateScene(sample))}</p></div></section>
  <section class="st"><h2>Les dates à travailler</h2><div class="seg">${Object.entries(DATE_SOURCES)
    .map(
      ([k, x]) =>
        `<button data-a="datsrc:${k}" aria-pressed="${p.src.includes(k)}">${p.src.includes(k) ? "✓ " : ""}${x.t} (${x.all().length})</button>`,
    )
    .join(
      "",
    )}</div><p>Un siècle en particulier ?</p><div class="seg"><button data-a="datcen:0" aria-pressed="${!p.c.length}">Tous</button>${CENTURIES.filter(
    (c) => counts[c],
  )
    .map((c) => `<button data-a="datcen:${c}" aria-pressed="${p.c.includes(c)}">${centuryName(c)}</button>`)
    .join(
      "",
    )}</div><label class="free wide">Ma liste, une date par ligne<textarea id="datlist" rows="4" placeholder="1960 indépendance de la Côte d'Ivoire">${esc(p.list)}</textarea></label></section>
  <section class="st"><h2>M'entraîner</h2><p id="datcount">${pool.length ? `${plural(pool.length, "date")} dans ta sélection.` : "Aucune date : coche une source ou écris ta liste."}</p><div class="menu">${Object.entries(
    DATE_MODES,
  )
    .map(([k, [t, d]], i) => tile({ go: "datgo:" + k, glyph: i + 1, t, d }))
    .join("")}</div></section></div>`;
}
const yearRight = (given, y) => {
  const said = /(-?)\s*(\d+)\s*(av)?/i.exec(given || "");
  return !!said && (said[1] || said[3] ? -said[2] : +said[2]) === y;
};
function dateGameV() {
  const { mode, qs, n, ok, given } = DT,
    q = qs[n],
    top = `${stopButton("datstop")}`;
  if (!q) {
    const total = DT.total || qs.length;
    return `<div class="st">${top}<h2>${DATE_MODES[mode][0]}</h2>${mode === "code" ? `<p>${plural(qs.length, "date codée", "dates codées")}. Vérifie maintenant sans regarder.</p><div class="r"><button class="b p big1" data-a="datsame">Écrire les années</button></div>` : `<div class="big">${ok}<span style="font-size:.45em"> / ${total}</span></div><div class="r"><button class="b p" data-a="datgo:${mode}">Recommencer</button></div>`}</div>`;
  }
  const head = `${top}<div class="bar"><b>${n + 1} / ${qs.length}</b><span class="tr"><i style="width:${(n / qs.length) * 100}%"></i></span></div>`,
    next = `<div class="r"><button class="b p big1" data-a="datnext">${n + 1 === qs.length ? "Voir le résultat" : "Suivant"}</button></div>`,
    scene = (x) => `<p class="say">${esc(dateScene(x))}</p>`;
  if (mode === "code")
    return `<div class="st">${head}<div class="box st"><p>${esc(q.t)}</p><div class="big">${yearText(q.y)}</div>${scene(q)}<p class="m">Vois la scène, avec l'événement dedans.</p></div>${next}</div>`;
  if (mode === "annee")
    return `<div class="st">${head}<div class="box st"><p class="say">${esc(q.t)}</p>${given === null ? `<form data-dat="1" class="st"><label class="free">L'année<input type="text" id="datsaid" autocomplete="off" inputmode="${q.y < 0 ? "text" : "numeric"}" placeholder="${q.y < 0 ? "52 av. J.-C." : ""}"></label><div class="r"><button class="b p big1">Valider</button></div></form>` : `<p class="${yearRight(given, q.y) ? "yes" : "bad"}"><b>${yearRight(given, q.y) ? "✓ Juste" : `✗ ${esc(given) || "Rien"}`}</b></p><div class="big">${yearText(q.y)}</div>${scene(q)}`}</div>${given === null ? "" : next}</div>`;
  if (mode === "siecle")
    return `<div class="st">${head}<div class="box st"><div class="big">${yearText(q.y)}</div><p>${esc(q.t)}</p><div class="opts">${q.choices.map((c) => `<button data-a="datpick:${c}" ${given === null ? "" : "disabled"} class="${given === null ? "" : c === q.c ? "yes" : String(c) === given ? "bad" : ""}">${centuryName(c)}${centuryImage(c) ? ` : ${esc(centuryImage(c))}` : ""}</button>`).join("")}</div></div>${given === null ? "" : next}</div>`;
  const placed = DT.put;
  return `<div class="st">${head}<p>Touche les événements, du plus ancien au plus récent.</p><div class="opts">${q.list.map((x, i) => `<button data-a="datput:${i}" ${given === null ? "" : "disabled"} class="${given === null ? (placed.includes(i) ? "on" : "") : placed.indexOf(i) === q.rank[i] ? "yes" : "bad"}">${placed.includes(i) ? `<b>${placed.indexOf(i) + 1}.</b> ` : ""}${esc(x.t)}${given === null ? "" : ` (${yearText(x.y)})`}</button>`).join("")}</div>${given === null ? "" : next}</div>`;
}
/* Les dates ratées reviennent plus souvent : deux chances de plus dans le tirage. */
function drawDates(n) {
  const weak = S.pref.v.datw || {},
    seen = new Set();
  return shuf(datePool().flatMap((x) => Array(1 + 2 * (weak[x.id] || 0)).fill(x)))
    .filter((x) => !seen.has(x.t) && seen.add(x.t))
    .slice(0, n);
}
function markDate(x, right) {
  const weak = { ...(S.pref.v.datw || {}) },
    now = Math.max(0, Math.min(3, (weak[x.id] || 0) + (right ? -1 : 1)));
  if (now) weak[x.id] = now;
  else delete weak[x.id];
  save("pref", { ...S.pref.v, datw: weak });
}
const nearCenturies = (c) =>
  shuf([c, ...shuf(CENTURIES.filter((x) => x !== c && Math.abs(x - c) <= 4)).slice(0, 3)]);
function dateQuestions(mode) {
  // 1900 est au 19ᵉ siècle pour l'histoire et au 20ᵉ pour le code : on ne pose pas la question.
  if (mode === "siecle")
    return drawDates(DATE_ROUND * 2)
      .filter((x) => x.y % 100)
      .slice(0, DATE_ROUND)
      .map((x) => ({ ...x, c: centuryOf(x.y), choices: nearCenturies(centuryOf(x.y)) }));
  if (mode !== "ordre") return drawDates(DATE_ROUND);
  // Cinq années différentes par question.
  const out = [];
  for (let k = 0; k < 3; k++) {
    const list = [];
    for (const x of drawDates(60)) if (list.length < 5 && list.every((y) => y.y !== x.y)) list.push(x);
    if (list.length < 3) break;
    const sorted = [...list].sort((a, b) => a.y - b.y);
    out.push({ list, rank: list.map((x) => sorted.indexOf(x)) });
  }
  return out;
}
function dateGiven(given, right, size = 1) {
  DT.given = given;
  DT.ok += right;
  DT.total = (DT.total || 0) + size;
  render();
}
function centuriesRoute(v, s) {
  if (v !== "atelier" || s !== "siecles") DT = null;
}
Object.assign(act, {
  cenold() {
    oldCenturies = !oldCenturies;
    render();
  },
  datmodel(m) {
    setDatePref({ m });
    render();
  },
  datsrc(k) {
    const { src } = datePref();
    setDatePref({ src: src.includes(k) ? src.filter((x) => x !== k) : [...src, k], c: [] });
    render();
  },
  datcen(c) {
    const now = datePref().c;
    setDatePref({ c: +c ? (now.includes(+c) ? now.filter((x) => x !== +c) : [...now, +c]) : [] });
    render();
  },
  datday() {
    goTo("atelier/siecles");
    act.datgo("annee");
  },
  datgo(mode) {
    const qs = dateQuestions(mode);
    if (!qs.length) {
      DT = null;
      render();
      if ($("#datcount"))
        $("#datcount").textContent = "Il faut plus de dates : coche une source ou écris ta liste.";
      return;
    }
    DT = { mode, qs, n: 0, ok: 0, given: null, put: [] };
    render();
    scrollTo(0, 0);
  },
  datstop() {
    DT = null;
    render();
    scrollTo(0, 0);
  },
  datsame() {
    DT = { mode: "annee", qs: shuf(DT.qs), n: 0, ok: 0, given: null, put: [] };
    render();
  },
  datpick(c) {
    const q = DT.qs[DT.n];
    markDate(q, +c === q.c);
    dateGiven(c, +(+c === q.c));
  },
  datput(i) {
    const q = DT.qs[DT.n],
      at = DT.put.indexOf(+i);
    if (at >= 0) DT.put.splice(at);
    else DT.put.push(+i);
    if (DT.put.length < q.list.length) return render();
    dateGiven("fini", DT.put.filter((x, k) => q.rank[x] === k).length, q.list.length);
  },
  datnext() {
    DT.n++;
    DT.given = null;
    DT.put = [];
    if (DT.n === DT.qs.length)
      DT.mode === "code"
        ? logPractice("datc", DT.qs.length, DT.qs.length)
        : logPractice("dat", DT.ok, DT.total);
    render();
    scrollTo(0, 0);
    $("#datsaid")?.focus({ preventScroll: true });
  },
});
document.addEventListener("submit", (e) => {
  if (!e.target.dataset.dat) return;
  e.preventDefault();
  const q = DT.qs[DT.n],
    said = $("#datsaid").value.trim(),
    right = yearRight(said, q.y);
  markDate(q, right);
  dateGiven(said, +right);
});
document.addEventListener("input", (e) => {
  const { id, value, dataset } = e.target;
  if (dataset.cen) saveCentury(+dataset.cen, { w: value });
  if (id === "datown") setDatePref({ own: value });
  if (id !== "datlist") return;
  setDatePref({ list: value });
  $("#datcount").textContent = `${plural(datePool().length, "date")} dans ta sélection.`;
});
