/* Soins infirmiers, 1re partie : les cours, les fiches et la fabrication des questions.
   Les fiches sont dans cours-soins-*.js ; leur format est décrit en tête de cours-soins-os.js. */
const SOINS = [
  { id: "os", t: "Les os", about: "Ostéologie : tissu osseux et squelette.", f: FICHES_OS, slides: 230 },
  {
    id: "ar",
    t: "Les articulations",
    about: "Arthrologie : épaule, hanche, genou, mouvements.",
    f: FICHES_ARTICULATIONS,
    slides: 148,
  },
  {
    id: "mu",
    t: "Les muscles",
    about: "Myologie : fibre, contraction, muscles région par région.",
    f: FICHES_MUSCLES,
    slides: 220,
  },
  {
    id: "di",
    t: "L'appareil digestif",
    about: "Anatomie : de la bouche au rectum, foie, pancréas, péritoine.",
    f: FICHES_DIGESTIF,
    slides: 157,
  },
  {
    id: "ph",
    t: "La digestion",
    about: "Physiologie : mouvements, enzymes, absorption, rôle du foie.",
    f: FICHES_PHYSIO,
    slides: 145,
  },
  {
    id: "ne",
    t: "Le système nerveux",
    about: "Neurone, moelle, encéphale, nerfs, méninges.",
    f: FICHES_NERFS,
    slides: 209,
  },
];
/* Régions du corps, dans l'ordre du programme « Par région ». */
const REGIONS = {
  base: "Bases et mouvements",
  tete: "Tête et cou",
  tronc: "Tronc",
  sup: "Membre supérieur",
  inf: "Membre inférieur",
  nerf: "Système nerveux",
  dig: "Digestion",
};
// Une fiche dans son cours : { c: cours, f: fiche, key: "os.forme" }. La progression utilise cette clé : ne pas la changer.
const allSheets = SOINS.flatMap((c) => c.f.map((f) => ({ c, f, key: `${c.id}.${f.id}` })));
const findSheet = (key) => allSheets.find((x) => x.key === key);
const findCourse = (id) => SOINS.find((c) => c.id === id);

/* ---------- texte des fiches ---------- */
const HOLE = /\{([^}]+)\}/g;
const plainText = (s) => s.replace(HOLE, "$1");
const boldText = (s) => esc(s).replace(HOLE, "<b>$1</b>");
const keywords = (s) => [...s.matchAll(HOLE)].map((m) => m[1]);

/* ---------- questions à choix ---------- */
const CHOICES = 4;
/* Deux noms pour la même chose : ne jamais proposer l'un comme mauvaise réponse de l'autre. */
const SYNONYMS = [
  "cubitus,ulna",
  "rotule,patella",
  "péroné,fibula",
  "omoplate,scapula",
  "astragale,talus",
  "coxal,iliaque,os coxal,os iliaque",
  "axone,cylindraxe",
  "ptyaline,amylase salivaire,amylase",
  "mandibule,maxillaire inférieur,maxillaire inferieur",
  "cavité cotyloïde,acétabulum,cotyloïde",
  "malaire,malaires,os zygomatique",
  "végétatif,autonome,système nerveux végétatif",
  "tonus,tonicité",
  "cardiaque,cœur",
].map((l) => l.split(",").map(norm));
const twins = (w) => SYNONYMS.filter((l) => l.includes(w)).flat();
/* Mot placé juste avant chaque mot-clé (« le », « la », « de »…) : il dit si c'est un nom, un adjectif, un verbe. */
const wordBefore = {};
for (const { f } of allSheets)
  for (const s of [...f.e, ...f.d])
    for (const m of s.matchAll(HOLE)) {
      const before = plainText(s.slice(0, m.index)).match(/[\p{L}]+(?=[ '’]*$)/u)?.[0] || "";
      (wordBefore[m[1]] = wordBefore[m[1]] || new Set()).add(before.toLowerCase());
    }
/* Écart entre une mauvaise réponse et la bonne : même place dans la phrase, même genre, même terminaison trompent le mieux. */
function wordGap(w, good) {
  const kind = (x) => (/\d/.test(x) ? "n" : /[sx]$/.test(x) ? "p" : "s"),
    end = (x) => norm(x).slice(-3),
    size = (x) => x.split(" ").length,
    capital = (x) => /^\p{Lu}/u.test(x),
    here = [...(wordBefore[w] || [])],
    samePlace = !wordBefore[good] || here.some((b) => b && wordBefore[good].has(b));
  return (
    (kind(w) === kind(good) ? 0 : 50) +
    (capital(w) === capital(good) ? 0 : 60) +
    (samePlace ? 0 : 30) +
    (end(w) === end(good) ? 0 : 12) +
    Math.abs(size(w) - size(good)) * 8 +
    Math.abs(w.length - good.length)
  );
}
function lookalikes(good, list, hidden = "") {
  const seen = new Set([norm(good), ...twins(norm(good))]),
    free = shuf(list).filter((w) => {
      const n = norm(w);
      if (!n || seen.has(n) || norm(hidden).includes(n)) return false;
      seen.add(n);
      return true;
    });
  return free.sort((a, b) => wordGap(a, good) - wordGap(b, good)).slice(0, CHOICES - 1);
}
const choiceQ = (x, type, ask, good, bad, say) => ({
  key: x.key,
  kind: "choice",
  type,
  ask,
  good,
  choices: shuf([good, ...bad]),
  say,
});
const qcmQ = (x, [ask, good, bad, say]) => choiceQ(x, "qcm", ask, good, bad, say);
function whoQ(x, [clue, good]) {
  const others = x.c.f.flatMap((f) => (f.q || []).map((q) => q[1])),
    own = x.f.q.map((q) => q[1]);
  return choiceQ(x, "qui", clue, good, lookalikes(good, others, own.join(" ")), `C'est : ${good}.`);
}
/* Un mot-clé caché dans une phrase du résumé ou des détails. */
function holeQ(x, sentence) {
  const good = pick(keywords(sentence)),
    pool = x.c.f.flatMap((f) => [...f.e, ...f.d]).flatMap(keywords),
    ask = sentence.replace(`{${good}}`, "……");
  return choiceQ(
    x,
    "trou",
    plainText(ask),
    good,
    lookalikes(good, pool, plainText(sentence)),
    plainText(sentence),
  );
}

/* ---------- questions à cases : listes, tableaux, textes à trous, schémas ---------- */
/* { slots: étiquettes des cases, good: réponse de chaque case, pool: étiquettes à placer, any: ordre libre } */
const EXTRA_LABELS = 3; // étiquettes en trop dans une liste sans ordre
const placeQ = (x, type, ask, o) => ({
  key: x.key,
  kind: "place",
  type,
  ask,
  any: false,
  ...o,
  pool: shuf(o.pool),
});
function listQ(x, [title, items, any]) {
  const others = x.c.f.flatMap((f) => (f.l || []).filter((l) => l[0] !== title).flatMap((l) => l[1])),
    known = new Set(items.map(norm)),
    extra = shuf([...new Set(others)].filter((w) => !known.has(norm(w)))).slice(0, EXTRA_LABELS);
  return placeQ(x, "liste", title, {
    view: "list",
    slots: items.map((_, i) => String(i + 1)),
    good: items,
    pool: any ? [...items, ...extra] : items,
    any: !!any,
  });
}
function tableQ(x, [title, head, rows]) {
  const col = 1 + rnd(head.length - 1);
  return placeQ(x, "tableau", title, {
    view: "table",
    head,
    rows,
    col,
    slots: rows.map((r) => r[0]),
    good: rows.map((r) => r[col]),
    pool: rows.map((r) => r[col]),
  });
}
/* Texte à trous : niveau 1, un mot-clé sur trois ; niveau 2, deux sur trois ; niveau 3, tous. */
function clozeQ(x, lines, level) {
  const from = rnd(3),
    good = [];
  let n = 0;
  const parts = lines.map((line) =>
    line.split(HOLE).map((t, i) => {
      if (i % 2 === 0 || (from + n++) % 3 >= level) return t;
      good.push(t);
      return good.length - 1; // rang de la case
    }),
  );
  return placeQ(x, "texte", "Complète le résumé", {
    view: "text",
    parts,
    slots: good.map(() => ""),
    good,
    pool: good,
  });
}
function schemaQ(x, s) {
  return placeQ(x, "schema", s.t, {
    view: "schema",
    schema: s.id,
    slots: s.pts.map((_, i) => String(i + 1)),
    good: s.pts.map((p) => p[0]),
    pool: s.pts.map((p) => p[0]),
  });
}
/* Cases justes. Ordre libre : chaque bonne étiquette ne compte qu'une fois. */
function placedRight(q, given) {
  if (!q.any) return given.map((g, i) => g !== null && q.pool[g] === q.good[i]);
  return given.map((g) => g !== null && q.good.includes(q.pool[g]));
}

/* ---------- séries ---------- */
const schemasOf = (x) => SCHEMAS.filter((s) => s.key === x.key);
const sentences = (x) => [...x.f.e, ...x.f.d];
/* Les exercices d'une fiche : nom, explication, questions. Une liste vide = exercice absent. */
const DRILL_KINDS = {
  qcm: {
    t: "QCM corrigés",
    d: "Une seule bonne réponse, avec l'explication.",
    make: (x) => x.f.c.map((q) => qcmQ(x, q)),
  },
  qui: {
    t: "Qui suis-je ?",
    d: "Un indice, tu trouves le nom.",
    make: (x) => (x.f.q || []).map((q) => whoQ(x, q)),
  },
  liste: {
    t: "Listes dans l'ordre",
    d: "Range les éléments dans les cases.",
    make: (x) => (x.f.l || []).map((l) => listQ(x, l)),
  },
  tableau: {
    t: "Tableau à compléter",
    d: "Une colonne est vide, à toi de la remplir.",
    make: (x) => (x.f.a || []).map((a) => tableQ(x, a)),
  },
  schema: {
    t: "Schéma muet",
    d: "Mets le bon nom sur chaque numéro.",
    make: (x) => schemasOf(x).map((s) => schemaQ(x, s)),
  },
};
const HOLES_FULL = 4,
  EXAM_QUESTIONS = 20;
/* Série complète qui valide une fiche. */
const fullSeries = (x) => [
  ...shuf(sentences(x))
    .slice(0, HOLES_FULL)
    .map((s) => holeQ(x, s)),
  ...DRILL_KINDS.qui.make(x),
  ...shuf([
    ...DRILL_KINDS.liste.make(x),
    ...DRILL_KINDS.tableau.make(x),
    ...DRILL_KINDS.schema.make(x),
  ]).slice(0, 3),
  ...DRILL_KINDS.qcm.make(x),
];
const someOf = (list, n) => shuf(list).slice(0, n);
/* Série courte de révision : cinq questions au plus. */
const shortSeries = (x) => [
  ...someOf(sentences(x), 2).map((s) => holeQ(x, s)),
  ...someOf(DRILL_KINDS.qui.make(x), 1),
  ...someOf([...DRILL_KINDS.liste.make(x), ...DRILL_KINDS.tableau.make(x), ...DRILL_KINDS.schema.make(x)], 1),
  ...someOf(DRILL_KINDS.qcm.make(x), 1),
];
/* Examen blanc : des fiches différentes tant qu'il en reste, un genre de question tiré pour chacune. */
function examSeries(sheets) {
  const order = [];
  while (order.length < EXAM_QUESTIONS) order.push(...shuf(sheets));
  const asked = new Set(),
    out = [];
  for (const x of order) {
    const all = [
        ...DRILL_KINDS.qcm.make(x),
        ...DRILL_KINDS.qui.make(x),
        ...sentences(x).map((s) => holeQ(x, s)),
      ],
      fresh = shuf(all).sort((a, b) => (b.type === "qcm") - (a.type === "qcm")),
      q = (rnd(2) ? fresh : shuf(all)).find((y) => !asked.has(y.say));
    if (!q) continue;
    asked.add(q.say);
    out.push(q);
    if (out.length === EXAM_QUESTIONS) break;
  }
  return out;
}
