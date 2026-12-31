/* Mémoriser une fiche : l'exercice principal de chaque rubrique (demande de Daniel, 29/12/2026).
   On choisit la fiche et le temps, on mémorise, la fiche disparaît, on restitue tout, puis vient la correction.
   Une fiche : { id, f: rubrique, key: leçon d'origine, t: titre, g: groupe, make() → [élément] }.
     Élément : { show: html à mémoriser, head: html du rappel, rows: [ligne] } ou { show, order: [étapes] } pour un récit.
     Ligne : { l: libellé, ask, good, lures, same: comparaison si la réponse peut s'écrire, hint }.
   Suivi : S.docs.fiches.u[id] = [étape, jour dû, dernier jour, meilleur score sur 100, meilleur temps réussi].
   Journal : { d: "mf" + rubrique, k: id, s, n, t: secondes de mémorisation, l: temps choisi }. Réglages : S.pref.v.mf. */
const CARD_WIN = 0.8, // part de réponses justes pour réussir
  CARD_COUNTDOWN = 3,
  CARD_TIMES = [30, 60, 120, 180, 300],
  CARD_TIME_MIN = 5,
  CARD_TIME_MAX = 3600,
  CARD_RECALL_MIN = 120,
  CARD_RECALL_EACH = 10, // secondes de rappel par réponse
  CARD_CHOICES = 4;
const CARD_FAMS = {
  si: { n: "Soins infirmiers", u: "idées", d: "L'essentiel d'une fiche du cours, puis tous ses mots-clés." },
  fr: { n: "Français", u: "réponses", d: "La règle à ton rythme, puis ses mots contre la montre." },
  fs: { n: "Figures de style", u: "figures", d: "Quatre figures : le nom, la définition et l'effet." },
  pm: { n: "Pays du monde", u: "pays", d: "Quatre pays : drapeau, capitale, superficie, population." },
  cg: { n: "Culture générale", u: "notions", d: "Un morceau de leçon : les noms et les dates." },
  my: { n: "Mythologie", u: "notions", d: "Un morceau de leçon, ou un récit à remettre dans l'ordre." },
  me: { n: "Mémoire", u: "idées", d: "Les idées clés d'une leçon, ou dix images de ta table." },
};
/* Une matière ajoutée (Chirurgie…) dépend d'une rubrique : { p: "si" }. Elle en prend la couleur et la page. */
const cardParent = (f) => CARD_FAMS[f]?.p || f,
  cardColor = (f) => famColor(cardParent(f));

/* ---------- fabrication des fiches ---------- */
/* Coupe une liste en parts presque égales, de « max » éléments au plus. */
function evenParts(list, max) {
  const n = Math.ceil(list.length / max);
  return range(n).map((i) =>
    list.slice(Math.floor((i * list.length) / n), Math.floor(((i + 1) * list.length) / n)),
  );
}
const partCards = (base, list, max, make) =>
  evenParts(list, max).map((part, i, all) => ({
    ...base,
    id: `${base.key}.${i}`,
    t: base.t + (all.length > 1 ? ` ${String.fromCharCode(65 + i)}` : ""),
    size: part.length,
    make: () => part.map((x) => make(x, part)),
  }));
/* Une ligne de rappel. Un mauvais choix que la saisie accepterait est retiré ;
   avec « strict », ce piège fait partie de la question : on le garde, et la réponse se choisit au lieu de s'écrire. */
function cardRow(l, good, lures, { same, strict, ...o } = {}) {
  const clash = same ? lures.filter((w) => w !== good && same(w)) : [];
  if (clash.length && strict) return { l, good, lures, ...o };
  return {
    l,
    good,
    lures: lures.filter((w) => !clash.includes(w)),
    same: same && ((s) => s.toLowerCase() === good.toLowerCase() || same(s)),
    ...o,
  };
}
const noStars = (s) => s.replace(/\*/g, "");
/* Aide pour une réponse écrite : première lettre et longueur. */
const letterHint = (s) => {
  const letters = s.match(/\p{L}/gu) || [];
  return letters.length ? `Commence par « ${letters[0]} », ${plural(letters.length, "lettre")}` : "";
};

function countryItem(x, part) {
  const near = [...part.filter((o) => o !== x), ...countryLures(x)],
    borrowed = BORROWED[x.c],
    facts = [
      ...(x.cap && x.c !== "TK"
        ? [
            cardRow(
              "Capitale",
              x.cap,
              near.map((o) => o.cap),
              { same: (s) => capitalSame(s, x) },
            ),
          ]
        : []),
      cardRow("Superficie", areaText(x.c), [
        ...part.map((o) => areaText(o.c)),
        ...numberLures(x, areaOf, (c) => areaText(c)),
      ]),
      cardRow("Population", peopleText(x.c), [
        ...part.map((o) => peopleText(o.c)),
        ...numberLures(x, peopleOf, peopleText),
      ]),
    ];
  return {
    show: `<div class="land2">${flagV(x.c)}<div><b>${x.n}</b><p><b>${x.cap}</b></p><p>${areaText(x.c)}, ${peopleText(x.c)}</p></div></div>`,
    // Drapeau emprunté à un autre pays : il ne permet pas de trouver le nom.
    head: borrowed ? `<h3>${x.n}</h3>` : flagV(x.c, "big"),
    rows: borrowed
      ? facts
      : [
          cardRow(
            "Pays",
            x.n,
            near.map((o) => o.n),
            { same: (s) => countrySame(s, x) },
          ),
          ...facts,
        ],
  };
}
function figureItem(f, part) {
  const near = [...part.filter((o) => o !== f && !(f.x || []).includes(o.id)), ...figLures(f)],
    quote = `<p>${figQuote(f.ex[0])}</p>`;
  return {
    show: `<b>${f.n}</b><p>${noStars(f.d)}</p><p class="m">Effet : ${lowerFirst(noStars(f.e))}</p>${quote}`,
    head: quote,
    rows: [
      cardRow(
        "Nom",
        f.n,
        near.map((o) => o.n),
        { same: (s) => figSame(s, f) },
      ),
      cardRow(
        "Définition",
        noStars(f.d),
        near.map((o) => noStars(o.d)),
      ),
      cardRow(
        "Effet",
        noStars(f.e),
        near.map((o) => noStars(o.e)),
      ),
    ],
  };
}
/* Date écrite : l'année suffit (« 1805 » pour « 2 décembre 1805 »). */
const dateSaid = (s, f) => {
  const years = (x) => (x.match(/\d+/g) || []).join(" "),
    exact = /^\d{3,4}$/.test(f.date.split(" ").at(-1));
  return years(s) === years(f.date) || (exact && s.trim() === f.date.split(" ").at(-1));
};
function sheetItem(f, part) {
  if (f.k === "C")
    return {
      show: `<b>${esc(f.n)}</b><p>${esc(f.clue)}</p>`,
      head: `<p>${esc(f.clue)}</p>`,
      rows: [cardRow("Réponse", f.n, f.bad)],
    };
  const mates = part.filter((o) => o !== f && !NO_NAME.includes(o.k)),
    name = capital(f.n),
    dated = f.book === CULTURE && hasDate(f);
  return {
    show: `<b>${esc(name)}</b>${f.date ? `<p><b>${f.date}</b></p>` : ""}<p>${esc(capital(f.clue))}</p>`,
    head: `<p>${esc(capital(f.clue))}</p>`,
    rows: [
      cardRow(
        "Nom",
        name,
        [...mates.filter((o) => o.k === f.k), ...nameLures(f)].map((o) => capital(o.n ?? o)),
        canType(f) ? { same: (s) => sheetSame(s, f), hint: letterHint(name) } : {},
      ),
      ...(dated
        ? [
            cardRow(
              "Date",
              f.date,
              [...mates.filter(hasDate).map((o) => o.date), ...dateLures(f)],
              /\d/.test(f.date) ? { same: (s) => dateSaid(s, f), hint: "L'année suffit" } : {},
            ),
          ]
        : []),
    ],
  };
}
/* Consigne trop vague pour retrouver la réponse de mémoire : on donne sa première lettre. */
const VAGUE = /^(choisis|quel(le)? (mot|phrase|forme|écriture)|écris le mot$)/i;
function frenchItem(q, part) {
  const ask = frBold(esc(q.ask)),
    vague = VAGUE.test(q.ask),
    mates = part.filter((o) => o !== q && Math.abs(o.good.length - q.good.length) < 12).map((o) => o.good);
  return {
    show: `<b>${esc(q.good)}</b>${vague ? "" : `<p>${ask}</p>`}`,
    head: "",
    rows: [
      cardRow(vague ? "Le mot juste" : "Réponse", q.good, q.bad.length ? q.bad : mates, {
        ask: vague ? "" : ask,
        same: (s) => frSame(s, q.good, q.also),
        strict: q.bad.length > 0,
        hint: letterHint(q.good),
        why: q.why,
      }),
    ],
  };
}
/* Mots d'une même énumération (« longs, courts et plats ») : écrits, leur ordre ne compte pas. Rend un numéro de groupe par mot. */
const LISTED = /^\s*(,|,? et|,? ou)\s*(les?|la|l['’]|des?|du|d['’]|une?)?\s*$/i;
function listGroups(line) {
  const between = line.split(/\{[^}]+\}/).slice(1, -1);
  let n = 0;
  return [0, ...between.map((t) => (LISTED.test(t) ? n : ++n))];
}
/* Soins : chaque idée perd tous ses mots-clés à la fois, pour qu'aucune ligne ne donne la réponse d'une autre. */
function ideaItem(x, line) {
  let i = 0;
  const words = keywords(line),
    many = words.length > 1,
    hole = () => (many ? `(${++i}) ……` : "……"),
    all = x.f.e.flatMap(keywords),
    // « parotide » et « parotides » : le même mot, pas un piège.
    other = (good) => (w) => norm(w).replace(/s\b/g, "") !== norm(good).replace(/s\b/g, "");
  return {
    show: `<p>${boldText(line)}</p>`,
    head: `<p>${esc(line).replace(HOLE, hole)}</p>`,
    rows: words.map((good, k) =>
      cardRow(
        many ? `Mot ${k + 1}` : "Mot caché",
        good,
        [
          ...lookalikes(
            good,
            all.filter((w) => !words.includes(w)),
            line,
          ),
          ...lookalikes(
            good,
            x.c.f.flatMap((f) => f.e.flatMap(keywords)),
            line,
          ),
        ].filter(other(good)),
        { same: (s) => sameAnswer(good, s), strict: true, grp: listGroups(line)[k] },
      ),
    ),
  };
}
const quizItem = ([ask, good, ...bad]) => ({
  show: `<b>${esc(good)}</b><p>${esc(ask)}</p>`,
  head: "",
  rows: [cardRow("Réponse", good, bad, { ask: esc(ask) })],
});
function tableItem(n) {
  const good = tv(n);
  return {
    show: `<div class="land2"><b class="nb">${pad(n)}</b><b>${esc(good)}</b></div>`,
    head: `<h3>${pad(n)}</h3>`,
    rows: [
      cardRow(
        "Image",
        good,
        shuf(range(100).filter((x) => x !== n))
          .slice(0, 8)
          .map(tv),
        {
          same: (s) => norm(s) === norm(good),
        },
      ),
    ],
  };
}

const CARD_MAKERS = {
  pm: () =>
    worldLessons
      .filter((x) => x.l.continent)
      .flatMap((x) =>
        partCards(
          { f: "pm", key: x.key, t: x.l.t, g: x.l.continent },
          WORLD_REGIONS.find((r) => r.id === x.l.id).list,
          4,
          countryItem,
        ),
      ),
  fs: () =>
    figureLessons
      .map((x) => ({ x, list: figuresOf(x.l) }))
      .filter(({ list }) => list.length)
      .flatMap(({ x, list }) =>
        partCards({ f: "fs", key: x.key, t: x.l.t, g: "Figures de style" }, list, 4, figureItem),
      ),
  fr: () =>
    frenchLessons.flatMap((x) => {
      const base = { f: "fr", key: x.key, t: x.l.t, g: x.c.t },
        fixed = partCards(base, x.l.items, 8, frenchItem);
      if (!x.l.verbs) return fixed;
      // Verbes : les formes changent à chaque partie.
      return [
        ...fixed,
        ...evenParts(x.l.verbs.v || VERB_LIST.slice(0, 16), 8).map((verbs, i, all) => ({
          ...base,
          id: `${x.key}.v${i}`,
          t: `${x.l.t}, verbes${all.length > 1 ? " " + String.fromCharCode(65 + i) : ""}`,
          size: verbs.length,
          make: () => {
            const qs = verbs.map((v) => ({ also: [], bad: [], why: "", ...verbQuestion(x.l.verbs.t, [v]) }));
            return qs.map((q) => frenchItem({ ...q, bad: q.bad || [] }, qs));
          },
        })),
      ];
    }),
  si: () =>
    allSheets.map((x) => ({
      f: "si",
      id: "si." + x.key,
      key: x.key,
      t: x.f.t,
      g: x.c.t,
      size: x.f.e.length,
      make: () => x.f.e.map((line) => ideaItem(x, line)),
    })),
  cg: () => bookCards(CULTURE),
  my: () => bookCards(MYTHS),
  me: () => [
    ...MEMORY_COURSES.flatMap((c) =>
      c.l
        .filter((l) => (l.quiz || []).length >= 3)
        .flatMap((l) => partCards({ f: "me", key: `${c.id}.${l.id}`, t: l.t, g: c.t }, l.quiz, 8, quizItem)),
    ),
    ...range(10).map((d) => ({
      f: "me",
      id: "table." + d,
      key: "",
      t: `Ma table, de ${pad(d * 10)} à ${d * 10 + 9}`,
      g: "Ma table 00–99",
      size: 10,
      make: () => range(10).map((u) => tableItem(d * 10 + u)),
    })),
  ],
};
const figuresOf = (l) => FIG_LESSONS.find((x) => x.id === l.id)?.figs || [];
const bookCards = (b) =>
  b.entries
    .filter((x) => x.l.dom)
    .flatMap((x) => {
      const base = { f: b.id, key: x.key, t: x.l.t, g: x.l.dom.t };
      if (!x.l.story) return partCards(base, x.l.list, 7, sheetItem);
      const { steps } = x.l.story;
      return [
        {
          ...base,
          id: x.key + ".0",
          size: steps.length,
          story: true,
          make: () => [{ show: steps, order: steps }],
        },
      ];
    });
const cardCache = {};
const cardsOf = (f) => (cardCache[f] ??= CARD_MAKERS[f]());
const findCard = (id) =>
  Object.keys(CARD_FAMS)
    .flatMap(cardsOf)
    .find((c) => c.id === id);
let lessonCardMap = null;
/* Les fiches d'une leçon : « pm.afo1 » → parties A et B. Vide pour les leçons de calcul ou de méthode. */
function lessonCards(key) {
  if (!lessonCardMap) {
    lessonCardMap = new Map();
    for (const c of Object.keys(CARD_FAMS).flatMap(cardsOf))
      if (c.key) lessonCardMap.set(c.key, [...(lessonCardMap.get(c.key) || []), c]);
  }
  return lessonCardMap.get(key) || [];
}

/* ---------- suivi ---------- */
const cardUnit = (id) => unitsOf("fiches")[id];
const cardLogs = (id) => S.log.filter((e) => !e.x && e.k === id && e.d.startsWith("mf"));
/* Dernier essai de chaque fiche d'une rubrique, en un seul passage sur le journal. */
const lastTries = (f) => new Map(S.log.filter((e) => !e.x && e.d === "mf" + f && e.k).map((e) => [e.k, e]));
const cardDue = (c) => cardUnit(c.id)?.[1] <= today();
const cardPref = () => ({ tl: 120, how: "auto", ...(S.pref.v.mf || {}) });
const setCardPref = (o) => save("pref", { ...S.pref.v, mf: { ...cardPref(), ...o } });
const timeText = (s) => (s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ""}`);
/* On écrit dès que la fiche a été réussie une fois, sauf réglage contraire. */
const cardWrites = (c) => {
  const { how } = cardPref();
  return how === "ecrire" || (how === "auto" && !!cardUnit(c.id));
};
/* Fiche conseillée : une révision due (la plus oubliée), sinon une fiche ratée, sinon la suivante. */
function nextCard(f, not = "") {
  const list = cardsOf(f).filter((c) => c.id !== not),
    due = list.filter(cardDue).sort((a, b) => recall(cardUnit(a.id)) - recall(cardUnit(b.id)))[0];
  if (due) return due;
  const tried = lastTries(f),
    fresh = list.filter((c) => !cardUnit(c.id)),
    known = (c) => (c.f === "si" ? sheetUnit(c.key) : c.key && lessonUnit(c.key));
  return (
    fresh.find((c) => tried.has(c.id)) ||
    fresh.find((c) => !known(c)) ||
    fresh[0] ||
    [...list].sort((a, b) => recall(cardUnit(a.id)) - recall(cardUnit(b.id)))[0]
  );
}
/* Une leçon est acquise quand toutes ses fiches le sont ; elle est révisée quand toutes l'ont été depuis la dernière fois. */
function lessonFromCards(c, ratio) {
  if (!c.key) return;
  if (c.f === "si") return gradeSheet(c.key, ratio);
  if (ratio < CARD_WIN) return;
  const units = lessonCards(c.key).map((x) => cardUnit(x.id)),
    old = lessonUnit(c.key);
  if (units.some((u) => !u)) return;
  if (!old) setUnit("cours", c.key, [...newUnit(), 0]);
  else if (old[1] <= today() && units.every((u) => u[2] > old[2]))
    setUnit("cours", c.key, [...graded(old, 2), old[3] || 0]);
}
function gradeCard(c, ratio, t) {
  const old = cardUnit(c.id),
    won = ratio >= CARD_WIN;
  if (won || old) {
    const early = old && old[1] > today(),
      unit = !old
        ? newUnit()
        : early
          ? [old[0], old[1], today()]
          : graded(old, won ? 2 : ratio >= 0.5 ? 1 : 0),
      best = won ? Math.min(old?.[4] || Infinity, t) : old[4];
    setUnit("fiches", c.id, [...unit, Math.max(old?.[3] || 0, Math.round(ratio * 100)), best]);
  }
  lessonFromCards(c, ratio);
}

/* ---------- partie ---------- */
// { c: fiche, items, tl, ph: "cd" | "mem" | "rec" | "res", t0, t, write, from, given: { "0.1": texte }, put: { 0: [rangs] } }
let MF = null,
  mfTimer = null,
  mfFrom = "", // où revenir : l'accueil ou le programme, sinon la page de la rubrique
  mfOwn = false; // champ « Mon temps » ouvert
const famHome = (f) => (f === "me" ? "cours" : "cours/" + cardParent(f));
const uniqueChoices = (r) =>
  shuf([r.good, ...[...new Set(r.lures)].filter((x) => x && x !== r.good).slice(0, CARD_CHOICES - 1)]);
/* Fiche rangée dans un paquet : on l'ouvre d'abord. Sans réseau ou sans code, la page de la fiche le dit. */
async function startCard(id) {
  const c = findCard(id);
  if (!c || (c.load && !(await c.load()))) return;
  const write = cardWrites(c),
    items = c.make().map((x) => ({
      ...x,
      rows: x.rows?.map((r) => {
        if (r.self) return r;
        const choices = uniqueChoices(r);
        return { ...r, typed: !!r.same && (write || choices.length < 2), choices };
      }),
      mixed: x.order && shuf(range(x.order.length)),
    }));
  clearInterval(mfTimer);
  MF = {
    c,
    items,
    write,
    tl: cardPref().tl,
    ph: "cd",
    t0: Date.now(),
    given: {},
    shown: {}, // réponses à réciter déjà découvertes
    put: [],
    ask: shuf(range(items.length)),
  };
  goTo("cours/mf-jeu");
  render();
  scrollTo(0, 0);
  mfTimer = setInterval(cardTick, 100);
}
const clockText = (s) => `${Math.floor(s / 60)}:${pad(s % 60)}`;
const cardRows = () => MF.items.flatMap((x, i) => (x.rows || []).map((r, k) => ({ r, id: `${i}.${k}`, x })));
const cardTotal = () => MF.items.reduce((a, x) => a + (x.order ? x.order.length : x.rows.length), 0);
const cardRecallTime = () => Math.max(CARD_RECALL_MIN, cardTotal() * CARD_RECALL_EACH);
function cardPhase(ph) {
  if (ph === "rec") MF.t = Math.max(1, Math.round(Math.min(MF.tl, (Date.now() - MF.t0) / 1000)));
  if (ph === "res") finishCard();
  MF.ph = ph;
  MF.t0 = Date.now();
  render();
  scrollTo(0, 0);
}
function cardTick() {
  if (!MF || MF.ph === "res") return clearInterval(mfTimer);
  const spent = (Date.now() - MF.t0) / 1000;
  if (MF.ph === "cd") {
    if ($("#mfcd")) $("#mfcd").textContent = Math.max(1, Math.ceil(CARD_COUNTDOWN - spent));
    if (spent >= CARD_COUNTDOWN) cardPhase("mem");
    return;
  }
  const limit = MF.ph === "mem" ? MF.tl : cardRecallTime(),
    left = Math.max(0, Math.ceil(limit - spent));
  if ($("#mfclk")) $("#mfclk").textContent = clockText(left);
  if ($("#mfbar")) $("#mfbar").style.width = `${Math.max(0, 1 - spent / limit) * 100}%`;
  if (spent >= limit) cardPhase(MF.ph === "mem" ? "rec" : "res");
}
const cardRight = ({ r, id }) => {
  const said = MF.given[id];
  if (r.self) return said === SELF_YES;
  return !!said && (r.typed ? r.same(said) : said === r.good);
};
/* Récit : une étape est juste si elle suit la bonne étape. Un seul oubli ne fait donc pas tout perdre. */
const stepRight = (k) => MF.put[k] === (k ? MF.put[k - 1] + 1 : 0);
/* Énumération écrite dans un autre ordre : la bonne réponse suit la ligne où elle a été écrite. */
function settleLists() {
  MF.items.forEach(({ rows = [] }, i) =>
    rows.forEach((r, k) => {
      const said = MF.given[`${i}.${k}`];
      if (r.grp === undefined || !r.typed || !said || r.same(said)) return;
      const j = rows.findIndex(
        (o, n) =>
          n !== k && o.grp === r.grp && o.typed && o.same(said) && !o.same(MF.given[`${i}.${n}`] || ""),
      );
      if (j >= 0) [r.good, rows[j].good, r.same, rows[j].same] = [rows[j].good, r.good, rows[j].same, r.same];
    }),
  );
}
function finishCard() {
  settleLists();
  const story = MF.items[0].order,
    s = story ? MF.put.filter((_, k) => stepRight(k)).length : cardRows().filter(cardRight).length,
    n = cardTotal(),
    old = cardUnit(MF.c.id);
  MF.before = { best: old?.[4] || 0, unit: old };
  MF.res = { s, n, won: s / n >= CARD_WIN };
  logEntry({ d: "mf" + MF.c.f, k: MF.c.id, s, n, t: MF.t, l: MF.tl });
  gradeCard(MF.c, s / n, MF.t);
}
function memoRoute(v, s) {
  if (v !== "cours" || s !== "mf-jeu") {
    MF = null;
    clearInterval(mfTimer);
  }
  if (v !== "cours" || !s.startsWith("mf-")) {
    mfFrom = "";
    mfOwn = false;
  }
}

/* ---------- pages ---------- */
/* Choix du temps : cinq durées, ou la sienne. */
function timeV() {
  const { tl } = cardPref(),
    own = mfOwn || !CARD_TIMES.includes(tl);
  return `<div class="seg">${CARD_TIMES.map((t) => `<button data-a="mftime:${t}" aria-pressed="${!own && t === tl}">${timeText(t)}</button>`).join("")}<button data-a="mfown" aria-pressed="${own}">Mon temps</button></div>${
    own
      ? `<div class="own"><label>Minutes<input type="text" inputmode="numeric" id="mfmin" maxlength="2" value="${Math.floor(tl / 60)}"></label><label>Secondes<input type="text" inputmode="numeric" id="mfsec" maxlength="2" value="${tl % 60}"></label></div>`
      : ""
  }`;
}
/* Première section de chaque rubrique. */
function memoBox(f) {
  const d = CARD_FAMS[f],
    c = nextCard(f),
    list = cardsOf(f),
    known = list.filter((x) => cardUnit(x.id)).length;
  return `<section class="memo" style="--k:${cardColor(f)}"><h2>Mémoriser une fiche</h2><p>${d.d}</p><p><b>${cardDue(c) ? "À revoir" : "Fiche conseillée"} : ${c.t}</b></p><p>Ton temps :</p>${timeV()}<button class="b dark" data-a="${f === "fr" && !cardUnit(c.id) ? "mfopen" : "mfgo"}:${c.id}">Mémoriser cette fiche</button><a class="b" href="#cours/mf-${f}">Choisir une autre fiche</a><p class="m">${plural(known, "fiche réussie", "fiches réussies")} sur ${fmt(list.length)}</p></section>`;
}
/* Carte de l'accueil, au-dessus du Turbo. */
function memoCard(f) {
  const c = nextCard(f);
  return `<button class="tbcard memocard" style="--k:${cardColor(f)}" data-a="mfhome:${c.id}"><span class="z" aria-hidden="true">⏱</span><span><b>Mémoriser une fiche</b><small>${cardDue(c) ? "À revoir : " : ""}${c.t}</small></span><span class="go" aria-hidden="true">▶</span></button>`;
}
function cardState(c, tries) {
  const u = cardUnit(c.id),
    last = tries.get(c.id);
  if (u) return `${u[3]} % en ${timeText(u[4])}, ${u[1] <= today() ? "à revoir" : dayLabel(u[1] - today())}`;
  return last ? `${Math.floor((last.s / last.n) * 100)} %, à refaire` : "";
}
let cardTheme = ""; // liste limitée à un thème (cours de médecine : signes, traitement…)
function cardListV(f) {
  const all = cardsOf(f),
    list = cardTheme && all.some((c) => c.th === cardTheme) ? all.filter((c) => c.th === cardTheme) : all,
    tries = lastTries(f),
    next = nextCard(f),
    parts = [...new Set(list.map((c) => c.part || "Toutes les fiches"))],
    row = (c) =>
      `<li><button data-a="mfopen:${c.id}" class="${cardUnit(c.id) ? "ok" : ""}"><i class="num">${cardUnit(c.id) ? "✓" : c.size}</i><span>${c.t}</span><small>${cardState(c, tries)}</small></button></li>`;
  return `<div class="st" style="gap:36px">${back(famHome(f), f === "me" ? "Cours" : CARD_FAMS[cardParent(f)].n)}${pageHead("cours", "Mes fiches", `${CARD_FAMS[f].n} : ${plural(list.filter((c) => cardUnit(c.id)).length, "fiche réussie", "fiches réussies")} sur ${fmt(list.length)}.`)}
  <section class="st"><h2>Conseillée</h2><ol class="less">${row(next)}</ol></section>
  ${CARD_FAMS[f].top?.() || ""}
  ${parts
    .map((part) => {
      const some = list.filter((c) => (c.part || "Toutes les fiches") === part);
      return `<section class="st"><h2>${part}</h2>${[...new Set(some.map((c) => c.g))]
        .map((g) => {
          const mine = some.filter((c) => c.g === g);
          return `<details class="stage"><summary>${g}<small>${mine.filter((c) => cardUnit(c.id)).length} sur ${plural(mine.length, "fiche")}</small></summary><ol class="less">${mine.map(row).join("")}</ol></details>`;
        })
        .join("")}</section>`;
    })
    .join("")}</div>`;
}
/* Façon de répondre ; une fiche de matière n'en a qu'une. */
function answerWayV(c) {
  if (c.self) return "<p>Ces réponses sont longues : tu récites, tu vérifies, puis tu te notes.</p>";
  if (c.load) return "<p>Tu choisis la bonne réponse parmi quatre.</p>";
  const { how } = cardPref();
  return `<div class="seg">${[
    ["auto", "Automatique"],
    ["choix", "Choisir"],
    ["ecrire", "Écrire"],
  ]
    .map(([k, t]) => `<button data-a="mfhow:${k}" aria-pressed="${k === how}">${t}</button>`)
    .join(
      "",
    )}</div><p class="m">${c.story ? "Pour un récit, tu remets les épisodes dans l'ordre." : "Automatique : tu choisis la première fois. Après une réussite, tu écris ce qui peut s'écrire."}</p>`;
}
/* Page d'une fiche : son état, le temps, la façon de répondre, puis le départ. */
function cardPageV(c) {
  const u = cardUnit(c.id),
    lesson = c.f === "si" ? null : c.key && findLesson(c.key),
    state = u
      ? `Meilleur score ${u[3]} %, meilleur temps ${timeText(u[4])}. Révision ${dayLabel(u[1] - today())}.`
      : `${c.story ? plural(c.size, "épisode") : `${c.size} ${CARD_FAMS[c.f].u}`} à retenir.`,
    link = c.f === "si" ? "#cours/si-" + c.key : lesson ? "#cours/" + c.key : "";
  return `<div class="st" style="gap:36px">${mfFrom ? back(mfFrom, mfFrom === "seance" ? "Accueil" : "Mon programme") : back("cours/mf-" + c.f, "Mes fiches")}${pageHead("cours", c.t, state)}
  ${c.f === "fr" ? `<section class="st read"><h2>La règle, à ton rythme</h2>${lesson.l.read}</section>` : ""}
  ${c.load ? deckNoteV(c) : ""}
  <section class="st"><h2>Mon temps</h2>${timeV()}</section>
  <section class="st"><h2>Ma réponse</h2>${answerWayV(c)}
  <div class="r"><button class="b p big1" data-a="mfgo:${c.id}">Mémoriser cette fiche</button>${link && c.f !== "fr" ? `<a class="b" href="${link}">Lire la leçon d'abord</a>` : ""}${c.page ? `<a class="b" href="#cours/si-diapos-${c.page}">Voir la page du cours</a>` : ""}</div></section></div>`;
}
const cardTop = (action, label) =>
  `<div class="sdtop"><b id="mfclk">${clockText(MF.ph === "mem" ? MF.tl : cardRecallTime())}</b><span class="tr"><i id="mfbar" style="width:100%"></i></span><button class="b p" data-a="${action}">${label}</button></div>`;
/* Réponse longue : on la récite, on la découvre, puis on se note soi-même. */
const SELF_YES = "Je savais",
  SELF_NO = "À revoir";
const selfRowV = (r, id, said) =>
  `<div class="ask" id="mfs${id.replace(".", "-")}"><p><b>${r.ask}</b></p>${
    said || MF.shown[id]
      ? `<div class="told">${esc(r.good)}</div><div class="o">${[SELF_YES, SELF_NO].map((t, k) => `<button data-a="mfself:${id}.${1 - k}" aria-pressed="${said === t}">${t}</button>`).join("")}</div>`
      : `<p class="m">Dis ta réponse à voix haute, puis vérifie.</p><button class="b" data-a="mfsee:${id}">Voir la réponse</button>`
  }</div>`;
function cardRowV(r, id) {
  if (r.self) return selfRowV(r, id, MF.given[id] || "");
  const said = MF.given[id] || "";
  return `<div class="ask"><h3>${r.l}</h3>${r.ask ? `<p>${r.ask}</p>` : ""}${
    r.typed
      ? `${r.hint ? `<p class="m">${esc(r.hint)}</p>` : ""}<input type="text" data-mf="${id}" value="${esc(said)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${r.l}">`
      : `<div class="o ${r.choices.some((c) => c.length > 24 || c.split(/[\s-]/).some((w) => w.length > 11)) ? "long" : ""}">${r.choices.map((c, k) => `<button data-a="mfpick:${id}.${k}" aria-pressed="${c === said}">${esc(c)}</button>`).join("")}</div>`
  }</div>`;
}
const storyRecallV = ({ order, mixed }) =>
  `<p>Touche les épisodes dans l'ordre. Touche encore pour enlever.</p><div class="opts">${mixed
    .map((i) => {
      const at = MF.put.indexOf(i);
      return `<button data-a="mfput:${i}" class="${at >= 0 ? "on" : ""}">${at >= 0 ? `<b>${at + 1}.</b> ` : ""}${esc(order[i])}</button>`;
    })
    .join("")}</div>`;
function cardPlayV() {
  const { c, items, ph, tl } = MF,
    count = c.story ? plural(c.size, "épisode") : `${items.length} ${CARD_FAMS[c.f].u}`;
  if (ph === "cd")
    return `<div class="st lesson"><h1>${c.t}</h1><p>${count}, ${timeText(tl)} pour mémoriser.</p><div class="big" id="mfcd" aria-live="polite">${CARD_COUNTDOWN}</div><div><button class="b" data-a="mfquit">Arrêter</button></div></div>`;
  if (ph === "mem")
    return `<div class="st lesson">${cardTop("mfdone", "J'ai fini")}<h2>Mémorise ${count}</h2>${
      c.story
        ? `<ol class="story">${items[0].order.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>`
        : `<div class="facts2">${items.map((x) => `<div class="fact">${x.show}</div>`).join("")}</div>`
    }<p class="m">Quand le temps est fini, la fiche disparaît.</p><div class="r"><button class="b p big1" data-a="mfdone">J'ai fini, je restitue</button><button class="b" data-a="mfquit">Arrêter</button></div></div>`;
  if (ph === "rec")
    return `<div class="st lesson">${cardTop("mfcheck", "Valider")}<h2>Restitue la fiche</h2><p class="m">${c.self ? "Récite, vérifie, puis note-toi sans tricher." : "La correction vient à la fin."}</p>${
      c.story
        ? storyRecallV(items[0])
        : MF.ask
            .map(
              (i) =>
                `<div class="fact">${items[i].head}${items[i].rows.map((r, k) => cardRowV(r, `${i}.${k}`)).join("")}</div>`,
            )
            .join("")
    }<div><button class="b p big1" data-a="mfcheck">Valider</button></div></div>`;
  return cardEndV();
}
function cardEndV() {
  const { c, res, t, tl, before, items } = MF,
    { s, n, won } = res,
    u = cardUnit(c.id),
    record = won && before.best && t < before.best,
    faster = CARD_TIMES.filter((x) => x < t).at(-1),
    next = nextCard(c.f, c.id),
    missed = c.story ? [] : cardRows().filter((x) => !cardRight(x));
  return `<div class="st lesson" style="gap:32px"><section class="st"><h1>${won ? "Fiche réussie" : "Presque ! Encore une fois"}</h1><div class="big">${s}<span style="font-size:.45em"> / ${n}</span></div><p><b>${Math.floor((s / n) * 100)}&nbsp;%</b>, mémorisée en <b>${timeText(t)}</b> sur ${timeText(tl)}. Il faut ${CARD_WIN * 100}&nbsp;%.</p></section>
  <section class="memo" style="--k:${cardColor(c.f)}">${record ? `<p><b>Nouveau record.</b> L'ancien était de ${timeText(before.best)}.</p>` : won && !before.unit ? "<p><b>Première réussite sur cette fiche.</b></p>" : ""}${
    won
      ? `<p>Prochaine révision : <b>${dayLabel(u[1] - today())}</b>.</p>${!before.unit && cardPref().how === "auto" && !c.story && items.some((x) => x.rows.some((r) => r.same)) ? "<p>La prochaine fois, tu écris.</p>" : ""}`
      : `<p>Relis la fiche, puis recommence. ${before.unit ? `Prochaine révision : ${dayLabel(u[1] - today())}.` : ""}</p>`
  }<button class="b dark" data-a="${won ? "mfnext:" + next.id : "mfgo:" + c.id}">${won ? `Fiche suivante : ${next.t}` : "Refaire cette fiche"}</button>${won ? `<button class="b" data-a="mffast:${faster || CARD_TIMES[0]}">Refaire${faster ? ` plus vite : ${timeText(faster)}` : ""}</button>` : `<button class="b" data-a="mfnext:${next.id}">Une autre fiche</button>`}<button class="b" data-a="mfquit">Terminer</button></section>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ r, id, x }) => `<li>${x.head}<p class="m">${r.l}</p>${r.ask ? `<p>${r.ask}</p>` : ""}<p><b>${esc(r.good)}</b></p><p class="m">${r.self ? "" : MF.given[id] ? `Ta réponse : ${esc(MF.given[id])}` : "Sans réponse"}</p>${r.why ? `<p class="m">${esc(r.why)}</p>` : ""}</li>`).join("")}</ol></section>` : ""}
  ${c.story && s < n ? `<section class="st"><h2>Le bon ordre</h2><ol class="story">${items[0].order.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></section>` : ""}</div>`;
}
function memoV() {
  const s = sub().slice(3);
  if (s === "jeu") return MF ? cardPlayV() : cardListV("pm");
  if (CARD_FAMS[s]) return cardListV(s);
  const c = findCard(s);
  return c ? cardPageV(c) : cardListV("pm");
}
/* Une tâche du programme ouvre la fiche à mémoriser, quand la leçon en a une. */
function lessonToCard(a) {
  const [name, key] = a.split(":");
  return ["cropen", "siopen"].includes(name) && lessonCards(key).length ? "mfles:" + key : a;
}

/* ---------- actions ---------- */
function drawSelf(id) {
  const [i, k] = id.split(".");
  $(`#mfs${i}-${k}`).outerHTML = selfRowV(MF.items[i].rows[k], id, MF.given[id] || "");
}
function openCard(id) {
  goTo("cours/mf-" + id);
  render();
  scrollTo(0, 0);
}
function saveOwnTime() {
  const num = (id) => +$(id).value.replace(/\D/g, "") || 0,
    t = num("#mfmin") * 60 + num("#mfsec");
  setCardPref({ tl: Math.min(CARD_TIME_MAX, Math.max(CARD_TIME_MIN, t)) });
}
Object.assign(act, {
  mfopen(id) {
    openCard(id);
  },
  mfhome(id) {
    mfFrom = "seance";
    openCard(id);
  },
  /* Leçon d'un programme : d'abord ses fiches jamais réussies, puis celles à revoir. */
  mfles(key) {
    const list = lessonCards(key),
      last = (list[0].f === "si" ? sheetUnit(key) : lessonUnit(key))?.[2] ?? 0,
      c =
        list.find((x) => !cardUnit(x.id)) ||
        list.find((x) => cardUnit(x.id)[2] <= last && last < today()) ||
        list.find(cardDue) ||
        list[0];
    mfFrom = view() === "programme" ? "programme/" + (sub() || "mon") : view() === "seance" ? "seance" : "";
    openCard(c.id);
  },
  mfgo(id) {
    startCard(id);
  },
  mfnext(id) {
    MF = null;
    openCard(id);
  },
  mffast(t) {
    const { id } = MF.c;
    setCardPref({ tl: +t });
    startCard(id);
  },
  mftime(t) {
    mfOwn = false;
    setCardPref({ tl: +t });
    render();
  },
  mfown() {
    mfOwn = true;
    render();
    $("#mfmin")?.focus();
  },
  mfhow(how) {
    setCardPref({ how });
    render();
  },
  mfdone() {
    if (MF?.ph === "mem") cardPhase("rec");
  },
  mfcheck() {
    if (MF?.ph === "rec") cardPhase("res");
  },
  /* Le choix se marque sans redessiner la page : les réponses déjà écrites ne bougent pas. */
  mfpick(x, b) {
    const [i, k, at] = x.split(".").map(Number);
    MF.given[`${i}.${k}`] = MF.items[i].rows[k].choices[at];
    for (const o of b.parentElement.children) o.setAttribute("aria-pressed", o === b);
  },
  mfsee(id) {
    MF.shown[id] = true;
    drawSelf(id);
  },
  mfself(x) {
    const [i, k, yes] = x.split(".").map(Number);
    MF.given[`${i}.${k}`] = yes ? SELF_YES : SELF_NO;
    drawSelf(`${i}.${k}`);
  },
  mfput(i) {
    const at = MF.put.indexOf(+i);
    if (at >= 0) MF.put.splice(at);
    else MF.put.push(+i);
    render();
  },
  mfquit() {
    const home = mfFrom || famHome(MF.c.f);
    MF = null;
    clearInterval(mfTimer);
    goTo(home);
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("input", (e) => {
  const { id, dataset, value } = e.target;
  if (dataset.mf && MF) MF.given[dataset.mf] = value.trim();
  if (id === "mfmin" || id === "mfsec") saveOwnTime();
});
for (const [f, d] of Object.entries(CARD_FAMS)) PRACTICE["mf" + f] = `Fiches, ${d.n}`;
