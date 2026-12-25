/* Pays du monde, 4e partie : cinq défis d'une minute. Le déroulement est celui de figures-defis.js (TAG_FAMILIES). */
const WORLD_GAMES = {
  dr: {
    n: "Drapeaux",
    glyph: "⚑",
    u: "drapeaux",
    c: "#ffb59e",
    how: "Retiens le pays de chaque drapeau, puis remets les noms.",
    L: FIG_STEPS,
  },
  ca: {
    n: "Capitales",
    glyph: "★",
    u: "capitales",
    c: "#ffe28a",
    how: "Retiens la capitale de chaque pays, puis remets les capitales.",
    L: FIG_STEPS,
  },
  dc: {
    n: "Drapeau et capitale",
    glyph: "⚑★",
    u: "drapeaux",
    c: "#9fc0ff",
    how: "Du drapeau à la capitale, sans lire le nom du pays.",
    L: FIG_STEPS,
  },
  su: {
    n: "Superficies",
    glyph: "km²",
    u: "superficies",
    c: "#d3c1ff",
    how: "Retiens la taille de chaque pays, puis remets les nombres.",
    L: FIG_STEPS,
  },
  po: {
    n: "Populations",
    glyph: "#",
    u: "populations",
    c: "#9fe8d0",
    how: "Retiens le nombre d'habitants, puis remets les nombres.",
    L: FIG_STEPS,
  },
};
const WG_KEYS = Object.keys(WORLD_GAMES);
const named = (x) => `<b>${x.n}</b>`,
  withFlag = (x, text) => `${flagV(x.c)}<b>${text}</b>`;
const WG_DRAW = {
  dr: (x) => ({ show: withFlag(x, x.n), slot: flagV(x.c), tag: x.n }),
  ca: (x) => ({ show: `<span>${x.n}</span><b>${x.cap}</b>`, slot: named(x), tag: x.cap }),
  dc: (x) => ({ show: withFlag(x, x.cap), slot: flagV(x.c), tag: x.cap }),
  su: (x) => ({ show: `<span>${x.n}</span><b>${areaText(x.c)}</b>`, slot: named(x), tag: areaText(x.c) }),
  po: (x) => ({ show: `<span>${x.n}</span><b>${peopleText(x.c)}</b>`, slot: named(x), tag: peopleText(x.c) }),
};
/* Pays de la zone choisie, leçons acquises d'abord ; le reste du monde complète une petite zone. */
function drawWorldItems(ep, n) {
  const mine = inZone(),
    fresh = (list) => shuf(list).sort((a, b) => fjSeen.has("pm" + ep + a.c) - fjSeen.has("pm" + ep + b.c)),
    known = mine.filter(learned),
    pool = known.length >= n ? known : mine,
    list = [...fresh(pool), ...fresh(STATES.filter((x) => !pool.includes(x)))].slice(0, n);
  list.forEach((x) => fjSeen.add("pm" + ep + x.c));
  return shuf(list).map((x) => ({ id: x.c, ...WG_DRAW[ep](x) }));
}
TAG_FAMILIES.pm = { games: WORLD_GAMES, draw: drawWorldItems };
Object.assign(act, {
  pmgo(ep) {
    startFigGame(ep, { f: "pm", from: "cours/pm" });
  },
});
