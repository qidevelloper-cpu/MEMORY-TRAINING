/* Cours donnés par Daniel en PDF, mot pour mot : une fiche = quelques idées d'une maladie, sur un seul thème.
   Fabriqués par tools/medecine.py et tools/chirurgie.py. Le dépôt est public : le texte n'est que dans coffre/, chiffré avec le code des cours.
   Paquet : un chapitre = [fiche], une fiche = [[titre, [lignes]]]. Index (COURSE_DECKS) : [titre, [[thème, nombre d'idées, page du PDF]]].
   Fiches « cme.13.4 » (chapitre, rang) : on mémorise, on récite de mémoire, on vérifie, on se note. */
const COURSE_THEMES = {
  G: "présentation",
  D: "définition",
  C: "causes",
  V: "types et formes",
  M: "mécanisme",
  S: "signes",
  E: "examens",
  X: "évolution et complications",
  T: "traitement",
  F: "effets secondaires",
  I: "soins infirmiers",
  P: "prévention",
  N: "buts et indications",
  K: "matériel et technique",
  R: "résultats",
  Z: "à retenir",
};
const COURSE_FILTERS = [
  ["", "Tout"],
  ["D", "Définition"],
  ["C", "Causes"],
  ["V", "Types"],
  ["S", "Signes"],
  ["E", "Examens"],
  ["T", "Traitement"],
  ["F", "Effets secondaires"],
  ["I", "Soins infirmiers"],
];
const courseItem =
  (theme) =>
  ([title, lines]) => {
    const name = esc(title || capital(COURSE_THEMES[theme]));
    return {
      show: `<b>${name}</b><p class="lines">${esc(lines.join("\n"))}</p>`,
      head: "",
      rows: [{ l: "À réciter", ask: name, good: lines.join("\n"), lures: [], self: true }],
    };
  };
function courseCards(d, i) {
  const [title, list] = d.ch[i],
    many = (theme) => list.filter((x) => x[0] === theme).length > 1,
    seen = {};
  return list.map(([theme, size, page], k) => {
    seen[theme] = (seen[theme] || 0) + 1;
    return {
      f: d.id,
      key: "",
      id: `${d.id}.${i}.${k}`,
      g: title,
      part: (d.parts || ["Les maladies", "Anatomie, examens et techniques"])[i < d.maladies ? 0 : 1],
      t: `${title} : ${COURSE_THEMES[theme]}${many(theme) ? ` (${seen[theme]})` : ""}`,
      th: theme,
      size,
      self: true,
      page: `${d.pages}.${page}`,
      load() {
        return openDeck(d, this.id);
      },
      make: () => deckPacks[d.id][i][k].map(courseItem(theme)),
    };
  });
}
/* Au-dessus de la liste : un seul thème à la fois, pour toutes les maladies ; et le cours entier. */
const courseTopV = (d) =>
  `<section class="st"><h2>Choisir un thème</h2><div class="seg">${COURSE_FILTERS.filter(
    ([k]) => !k || cardsOf(d.id).some((c) => c.th === k),
  )
    .map(([k, t]) => `<button data-a="cotheme:${k}" aria-pressed="${k === cardTheme}">${t}</button>`)
    .join(
      "",
    )}</div><div><a class="b" href="#cours/si-diapos-${d.pages}">Lire les pages du cours</a></div></section>`;
for (const d of COURSE_DECKS) {
  CARD_FAMS[d.id] = {
    n: d.t,
    p: "si",
    u: "idées",
    d: "Le texte exact de ton cours, maladie par maladie.",
    top: () => courseTopV(d),
  };
  CARD_MAKERS[d.id] = () => d.ch.flatMap((_, i) => courseCards(d, i));
  PRACTICE["mf" + d.id] = `Fiches, ${d.t}`;
}
Object.assign(act, {
  cotheme(k) {
    cardTheme = k;
    render();
  },
});
/* Page Soins infirmiers. */
function coursesHomeV() {
  return `<section class="st"><h2>Maîtriser les maladies</h2><p>Ton cours, mot pour mot : signes, traitement, effets secondaires, soins.</p><div class="menu">${COURSE_DECKS.map(
    (d) => {
      const list = cardsOf(d.id),
        won = list.filter((c) => cardUnit(c.id)).length,
        due = list.filter(cardDue).length;
      return tile({
        go: "#cours/mf-" + d.id,
        glyph: d.g,
        t: d.t,
        d: `${d.maladies} maladies, ${won} sur ${list.length} fiches${due ? `, ${due} à revoir` : ""}`,
        bar: won / list.length,
      });
    },
  ).join("")}</div></section>`;
}
