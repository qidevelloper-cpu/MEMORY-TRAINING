/* Culture générale, 4e partie : cinq défis d'une minute. Le déroulement est celui de figures-defis.js (TAG_FAMILIES). */
const CULTURE_GAMES = {
  qu: {
    n: "Qui est-ce ?",
    glyph: "?",
    u: "personnes",
    c: "#ffb59e",
    how: "Retiens qui a fait quoi, puis remets les noms.",
    L: FIG_STEPS,
  },
  oe: {
    n: "Œuvres et lieux",
    glyph: "▣",
    u: "œuvres et lieux",
    c: "#ffe28a",
    how: "Retiens chaque œuvre ou lieu, puis remets les titres.",
    L: FIG_STEPS,
  },
  da: {
    n: "Dates",
    glyph: "1515",
    u: "dates",
    c: "#9fc0ff",
    how: "Retiens la date de chaque nom, puis remets les dates.",
    L: FIG_STEPS,
  },
  no: {
    n: "Notions",
    glyph: "=",
    u: "notions",
    c: "#d3c1ff",
    how: "Associe chaque définition à son mot, puis remets les mots.",
    L: FIG_STEPS,
  },
  fr: {
    n: "Frise",
    glyph: "1→9",
    u: "événements",
    c: "#9fe8d0",
    how: "Les événements sont dans l'ordre du temps. Remets-les dans le même ordre.",
    L: FIG_STEPS,
    inOrder: true, // « Refaire les mêmes » garde l'ordre du temps
  },
};
const CG_KEYS = Object.keys(CULTURE_GAMES);
const clueToName = (f) => ({
  show: `<span>${capital(f.clue)}</span><b>${f.n}</b>`,
  slot: capital(f.clue),
  tag: f.n,
});
const CG_DRAW = {
  qu: clueToName,
  oe: clueToName,
  no: clueToName,
  da: (f) => ({
    show: `<span>${capital(f.n)}</span><b>${f.date}</b>`,
    slot: `<b>${capital(f.n)}</b>`,
    tag: f.date,
  }),
  fr: (f) => ({ show: `<b>${capital(f.n)}</b><span>${f.date}</span>`, slot: "", tag: f.n }),
};
const CG_POOL = {
  qu: SHEETS.filter((f) => f.k === "P"),
  oe: SHEETS.filter((f) => f.k === "O" || f.k === "L"),
  no: SHEETS.filter((f) => f.k === "N"),
  da: SHEETS.filter((f) => hasDate(f) && f.k !== "C"),
  fr: SHEETS.filter((f) => hasDate(f) && f.k === "E"),
};
/* Fiches des leçons acquises dans le domaine choisi d'abord, puis le domaine, puis tout le reste. */
function drawCultureItems(ep, n) {
  const zone = cultureZone(),
    rank = (f) => (zone === ALL_DOMAINS || f.dom.id === zone ? (sheetLearned(f) ? 0 : 1) : 2),
    dates = new Set(),
    list = shuf(CG_POOL[ep])
      .sort((a, b) => rank(a) - rank(b) || fjSeen.has("cg" + ep + a.id) - fjSeen.has("cg" + ep + b.id))
      // Dans la frise, une seule fiche par année : l'ordre ne laisse aucun doute.
      .filter((f) => ep !== "fr" || (!dates.has(f.year) && dates.add(f.year)))
      .slice(0, n);
  list.forEach((f) => fjSeen.add("cg" + ep + f.id));
  const items = ep === "fr" ? list.sort((a, b) => a.year - b.year) : shuf(list);
  return items.map((f) => ({ id: f.id, ...CG_DRAW[ep](f) }));
}
TAG_FAMILIES.cg = { games: CULTURE_GAMES, draw: drawCultureItems };
Object.assign(act, {
  cggo(ep) {
    startFigGame(ep, { f: "cg", from: "cours/cg" });
  },
});
