/* Fiches à apprendre, 3e partie : défis d'une minute. Le déroulement est celui de figures-defis.js (TAG_FAMILIES).
   Un défi d'un livre : { n, glyph, u, c, how, from: (fiche) => dans le tirage ?, draw } ou { …, pairs: "repère | étiquette" }.
   timeline : dans l'ordre du temps. */
const clueToName = (f) => ({
  show: `<span>${capital(f.clue)}</span><b>${f.n}</b>`,
  slot: capital(f.clue),
  tag: f.n,
});
const SHEET_DRAW = {
  clue: clueToName,
  date: (f) => ({
    show: `<span>${capital(f.n)}</span><b>${f.date}</b>`,
    slot: `<b>${capital(f.n)}</b>`,
    tag: f.date,
  }),
  timeline: (f) => ({ show: `<b>${capital(f.n)}</b><span>${f.date}</span>`, slot: "", tag: f.n }),
  order: (f) => ({ show: `<b>${f.n}</b><span>${capital(f.clue)}</span>`, slot: "", tag: f.n }),
};
const pairItems = (text) =>
  text
    .trim()
    .split("\n")
    .map((row) => row.split(" | "))
    .map(([slot, tag]) => ({ id: slot, show: `<span>${slot}</span><b>${tag}</b>`, slot, tag }));
/* Fiches des leçons acquises dans le domaine choisi d'abord, puis le domaine, puis tout le reste. */
function drawSheetItems(b, ep, n) {
  const game = b.games[ep],
    seen = (x) => fjSeen.has(b.id + ep + x.id),
    keep = (list) => {
      list.forEach((x) => fjSeen.add(b.id + ep + x.id));
      return list;
    };
  if (game.pairs)
    return keep(
      shuf(pairItems(game.pairs))
        .sort((x, y) => seen(x) - seen(y))
        .slice(0, n),
    );
  const zone = sheetZone(b),
    rank = (f) => (zone === ALL_DOMAINS || f.dom.id === zone ? (sheetLearned(f) ? 0 : 1) : 2),
    years = new Set(),
    list = shuf(b.sheets.filter(game.from))
      .sort((x, y) => rank(x) - rank(y) || seen(x) - seen(y))
      // Dans l'ordre du temps, une seule fiche par année : aucun doute possible.
      .filter((f) => !game.inOrder || (!years.has(f.year) && years.add(f.year)))
      .slice(0, n);
  return (game.inOrder ? keep(list).sort((x, y) => x.year - y.year) : shuf(keep(list))).map((f) => ({
    id: f.id,
    ...SHEET_DRAW[game.draw](f),
  }));
}
Object.assign(act, {
  shgo(x) {
    const [b, ep] = bookAnd(x);
    startFigGame(ep, { f: b.id, from: "cours/" + b.id });
  },
});
