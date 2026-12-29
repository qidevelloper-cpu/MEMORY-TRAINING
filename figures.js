/* Figures de style, 4e partie : page, séries de questions, dictionnaire et preuves.
   Série en cours : FQS = { mode, qs, n, ok, given, results, limit }. Une question :
   { fig, ask, good, choices, also, why, typed }. Suivi par figure : S.pref.v.fsm = { id: réussites de suite }.
   Journal : fsq = reconnaître, fsp = pièges, fsr = révision, fst = test, fsx = examen, fssu… = défis. */
const figuresCourse = COURSES.find((c) => c.id === "fs"),
  figureLessons = allLessons.filter((x) => x.c.g === "fs"),
  FIG = Object.fromEntries(FIGURES.map((f) => [f.id, f]));
const FIG_SERIES = 12, // questions par série « Reconnaître »
  FIG_TRAPS = 15,
  FIG_TEST_EACH = 8, // questions du test par niveau
  FIG_EXAM = { typed: 20, traps: 15, defs: 10, pick: 5 }, // cinquante points
  FIG_EXAM_LIMIT = 30 * 60,
  FIG_SURE = 3, // réussites de suite pour une figure « sûre », la dernière en écrivant le nom
  FIG_GOAL_EXAM = 45,
  FIG_GOAL_TRAPS = 14,
  FIG_REVIEW = 3; // leçons par révision
const FIG_LEVELS = { 1: "Essentielles", 2: "Avancées", 3: "Rares" };
const FIG_LOGS = { entr: "fsq", piege: "fsp", revision: "fsr", test: "fst", examen: "fsx" },
  FIG_SILENT = ["test", "examen"];
let FQS = null,
  figTimer = null,
  figSearch = "";
const figKnown = () => figureLessons.filter((x) => lessonUnit(x.key));
const figDue = () => figKnown().filter((x) => lessonUnit(x.key)[1] <= today());
const figStreak = (id) => S.pref.v.fsm?.[id] || 0;
const figSure = () => FIGURES.filter((f) => figStreak(f.id) >= FIG_SURE);
const figLearned = (f) => !!lessonUnit("fs." + f.les);
const figCount = (d) => S.log.filter((e) => !e.x && e.d === d);

/* ---------- questions ---------- */
const figQuote = (e) => `« ${e.t} »`;
/* Le nom écrit : accents, article et majuscules ne comptent pas, la figure seule est notée. */
const figSame = (given, f) => {
  const clean = (s) => slug(s.trim().replace(/^(une?|la|le|les)\s+|^l['’]\s*/i, ""));
  return [f.n, ...f.also].some((x) => clean(x) === clean(given));
};
const askFigure = (f, e, typed) => ({
  fig: f.id,
  ask: figQuote(e),
  hint: typed ? `Commence par « ${f.n[0]} »` : "",
  good: f.n,
  typed,
  choices: typed
    ? null
    : shuf([
        f.n,
        ...shuf(figLures(f).slice(0, 8))
          .slice(0, 3)
          .map((o) => o.n),
      ]),
  why: figWhy(f, e),
});
const askDefinition = (f) => ({
  fig: f.id,
  ask: f.d,
  good: f.n,
  choices: shuf([
    f.n,
    ...shuf(figLures(f).slice(0, 8))
      .slice(0, 3)
      .map((o) => o.n),
  ]),
  why: f.ex[0].t,
});
const askExample = (f) => {
  const e = pick(f.ex);
  return {
    fig: f.id,
    ask: `Où est ${figWith(f)} ?`,
    good: figQuote(e),
    choices: shuf([
      figQuote(e),
      ...shuf(figLures(f).slice(0, 10))
        .slice(0, 3)
        .map((o) => figQuote(pick(o.ex))),
    ]),
    why: f.d,
  };
};
const figWith = (f) => (/^[aeiouhyéèêà]/i.test(f.n) ? `l'${f.n}` : `${f.sex === "m" ? "le" : "la"} ${f.n}`);
const allTraps = () =>
  Object.entries(PIEGES).flatMap(([les, rows]) =>
    rows
      .trim()
      .split("\n")
      .map((r) => {
        const q = frQuestion(r);
        return { ...q, ask: `« ${q.ask} »`, choices: shuf([q.good, ...q.bad]), les, fig: slug(q.good) };
      }),
  );
/* Figures à travailler : celles des leçons acquises, complétées par les plus courantes ; les moins sûres d'abord. */
function figPool(n) {
  const known = FIGURES.filter(figLearned),
    rest = FIGURES.filter((f) => !figLearned(f)); // déjà rangées de la plus courante à la plus rare
  return [...known, ...rest.slice(0, Math.max(0, n - known.length))];
}
function trainingQuestions(n = FIG_SERIES) {
  return shuf(
    shuf(figPool(n * 2))
      .sort((a, b) => figStreak(a.id) - figStreak(b.id))
      .slice(0, n),
  ).map((f) => askFigure(f, pick(f.ex), figStreak(f.id) >= FIG_SURE - 1));
}
const trapQuestions = (n) => {
  const all = shuf(allTraps()),
    known = all.filter((q) => lessonUnit("fs." + q.les));
  return shuf(
    [...known, ...all.filter((q) => !known.includes(q)).sort((a, b) => lesLevel(a) - lesLevel(b))].slice(
      0,
      n,
    ),
  );
};
const lesLevel = (q) => FIG_LESSONS.find((x) => x.id === q.les).level;
const testFigures = () =>
  [1, 2, 3].flatMap((lv) =>
    shuf(FIGURES.filter((f) => f.lv === lv))
      .slice(0, FIG_TEST_EACH)
      .map((f) => askFigure(f, pick(f.ex), false)),
  );
/* Cinquante questions, chaque figure une seule fois. */
function examFigures() {
  const traps = shuf(allTraps()),
    used = new Set(),
    keep = [];
  for (const q of traps)
    if (keep.length < FIG_EXAM.traps && !used.has(q.fig)) {
      keep.push(q);
      used.add(q.fig);
    }
  const rest = shuf(FIGURES.filter((f) => !used.has(f.id))),
    take = (n) => rest.splice(0, n);
  return shuf([
    ...keep,
    ...take(FIG_EXAM.typed).map((f) => askFigure(f, pick(f.ex), true)),
    ...take(FIG_EXAM.defs).map(askDefinition),
    ...take(FIG_EXAM.pick).map(askExample),
  ]);
}
const reviewFigures = () =>
  figDue()
    .slice(0, FIG_REVIEW)
    .flatMap((x) =>
      shuf(x.l.items)
        .slice(0, 4)
        .map((q) => ({
          ...q,
          key: x.key,
          fig: FIG[slug(q.good)] ? slug(q.good) : "",
          choices: q.bad.length ? shuf([q.good, ...q.bad]) : null,
          typed: !q.bad.length,
        })),
    );

/* ---------- série ---------- */
function openFigures(mode, qs) {
  FQS = { mode, qs, n: 0, ok: 0, given: null, results: [], shownAt: Date.now() };
  if (mode === "examen") Object.assign(FQS, { limit: FIG_EXAM_LIMIT, t0: Date.now() });
  LE = null;
  goTo("cours/fs-serie");
  render();
  scrollTo(0, 0);
  clearInterval(figTimer);
  if (FQS.limit) figTimer = setInterval(figTick, 500);
  $("#fsw")?.focus({ preventScroll: true });
}
const figLeft = () => Math.max(0, FQS.limit - Math.floor((Date.now() - FQS.t0) / 1000));
const figClock = () => `${Math.floor(figLeft() / 60)}:${pad(figLeft() % 60)}`;
function figTick() {
  if (!FQS?.limit || FQS.n >= FQS.qs.length) return clearInterval(figTimer);
  if ($("#fsclock")) $("#fsclock").textContent = figClock();
  if (figLeft()) return;
  FQS.n = FQS.qs.length;
  finishFigures();
  render();
}
/* Une figure devient sûre après trois réussites de suite. La troisième demande d'écrire le nom. */
function markFigure(q, right) {
  if (!FIG[q.fig]) return;
  const old = figStreak(q.fig),
    now = right ? Math.min(FIG_SURE, q.typed ? FIG_SURE : Math.min(old + 1, Math.max(old, FIG_SURE - 1))) : 0;
  if (now !== old) save("pref", { ...S.pref.v, fsm: { ...S.pref.v.fsm, [q.fig]: now } });
}
const figRight = (q, given) =>
  q.choices ? given === q.good : FIG[q.fig] ? figSame(given, FIG[q.fig]) : frSame(given, q.good, q.also);
function answerFigure(given) {
  const q = FQS.qs[FQS.n],
    right = figRight(q, given);
  Object.assign(FQS, { given, right });
  FQS.ok += +right;
  FQS.results.push({ q, right, given });
  markFigure(q, right);
  if (FIG_SILENT.includes(FQS.mode)) return nextFigure();
  render();
  $('[data-a="fsnext"]')?.focus({ preventScroll: true });
}
function nextFigure() {
  FQS.n++;
  FQS.given = null;
  FQS.shownAt = Date.now();
  if (FQS.n >= FQS.qs.length) finishFigures();
  render();
  scrollTo(0, 0);
  $("#fsw")?.focus({ preventScroll: true });
}
function finishFigures() {
  const { mode, ok, qs, results } = FQS;
  clearInterval(figTimer);
  logPractice(FIG_LOGS[mode], ok, qs.length);
  if (mode !== "revision") return;
  for (const key of new Set(qs.map((q) => q.key))) {
    const mine = results.filter((r) => r.q.key === key),
      ratio = mine.filter((r) => r.right).length / mine.length,
      old = lessonUnit(key);
    setUnit("cours", key, [...graded(old, ratio === 1 ? 2 : ratio >= QUIZ_HALF ? 1 : 0), old[3] || 0]);
  }
}
const figLink = (q) =>
  FIG[q.fig]
    ? `<p><a href="#cours/fs.${FIG[q.fig].les}">Relire « ${findLesson("fs." + FIG[q.fig].les).l.t} »</a></p>`
    : "";
function figSeriesV() {
  const { mode, qs, n, given, right } = FQS;
  if (n >= qs.length) return figSeriesEndV();
  const q = qs[n],
    asks = q.good.startsWith("«") ? "" : "Quelle figure de style ?";
  const form = q.choices
    ? `<div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="fspick:${i}">${esc(c)}</button>`).join("")}</div>`
    : `<label class="free wide">Écris son nom<input type="text" id="fsw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>${q.hint ? `<p class="m">${q.hint}. Les accents ne comptent pas.</p>` : ""}<div><button class="b p" data-a="fsok">Valider</button></div>`;
  const reply = `<div role="status" class="st"><p><b>${right ? "Juste." : "Pas encore."}</b> Réponse : <b>${esc(q.good)}</b>. ${esc(q.why || "")}</p>${right ? "" : `<p>Tu as répondu : ${esc(given || "rien")}</p>`}${FIG[q.fig] ? `<p class="lieu"><b>Astuce.</b> ${frBold(esc(FIG[q.fig].m))}</p>` : ""}${right ? "" : figLink(q)}</div><div><button class="b p" data-a="fsnext">${n + 1 === qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
  return `<div class="bar"><b>${n + 1} / ${qs.length}</b><span class="tr"><i style="width:${(n / qs.length) * 100}%"></i></span>${FQS.limit ? `<b id="fsclock">${figClock()}</b>` : ""}<button class="b" data-a="fsquit">Arrêter</button></div><p class="m">${FIG_SILENT.includes(mode) ? "Correction à la fin" : asks}</p><div class="box st"><div class="big calc ask">${esc(q.ask)}</div>${given === null ? form : reply}</div>`;
}
function figSeriesEndV() {
  const { mode, ok, qs, results } = FQS,
    missed = results.filter((r) => !r.right),
    byLevel =
      mode === "test"
        ? `<table><tbody>${[1, 2, 3]
            .map((lv) => {
              const mine = results.filter((r) => FIG[r.q.fig].lv === lv);
              return `<tr><td>${FIG_LEVELS[lv]}</td><td>${mine.filter((r) => r.right).length} / ${mine.length}</td></tr>`;
            })
            .join("")}</tbody></table>`
        : "",
    text = {
      entr: "Une figure est sûre après trois réussites de suite. La dernière fois, tu écris son nom.",
      piege: `Objectif : ${FIG_GOAL_TRAPS} sur ${FIG_TRAPS}, trois fois de suite.`,
      revision: "Les leçons réussies reviennent plus tard, les autres reviennent vite.",
      test: "Commence par le niveau le plus bas. Refais ce test chaque mois.",
      examen: `${results.length < qs.length ? "Temps écoulé. " : ""}${ok >= FIG_GOAL_EXAM ? "Niveau expert atteint pour cet examen." : `Il faut ${FIG_GOAL_EXAM} sur ${qs.length} pour le niveau expert.`}`,
    }[mode];
  return `<div class="box st"><h1>${ok === qs.length ? "Sans faute" : "Terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>${byLevel}<div class="r">${missed.length ? '<button class="b p" data-a="fsagain">Refaire mes erreurs</button>' : ""}<button class="b ${missed.length ? "" : "p"}" data-a="fsquit">Terminer</button></div></div>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ q, given }) => `<li><p>${esc(q.ask)}</p><p><b>${esc(q.good)}</b></p><p class="m">Tu as répondu : ${esc(given || "rien")}. ${esc(q.why || "")}</p>${figLink(q)}</li>`).join("")}</ol></section>` : ""}`;
}

/* ---------- pages ---------- */
const isFigures = () => /^fs(-|$)/.test(sub());
function figuresRoute(v, s) {
  if (v !== "cours" || s !== "fs-serie") {
    clearInterval(figTimer);
    FQS = null;
  }
  if (v !== "cours" || !FJ || s !== FJ.f + "-jeu") quitFigGame();
}
function figuresV() {
  const s = sub();
  if (s === "fs-serie" && FQS) return `<div class="st lesson">${figSeriesV()}</div>`;
  if (s === "fs-jeu" && FJ) return figGameV();
  if (s === "fs-prog") return figPlansV();
  if (s === "fs-dico") return figDicoV();
  if (s === "fs-objectif") return figGoalV();
  return figHomeV();
}
const figuresTile = () =>
  tile({
    go: "#cours/fs",
    c: famColor("fs"),
    glyph: "«»",
    t: "Figures de style",
    d: `${figSure().length} sur ${FIGURES.length} figures sûres`,
    bar: figSure().length / FIGURES.length,
  });
const figLessonRows = (list) =>
  `<ol class="less">${list
    .map((x) => {
      const state = lessonState(x.key),
        done = state && state !== "À revoir";
      return `<li><a href="#cours/${x.key}" class="${done ? "ok" : ""}"><i class="num">${done ? "✓" : figureLessons.indexOf(x) + 1}</i><span>${x.l.t}</span><small>${state}</small></a></li>`;
    })
    .join("")}</ol>`;
function figHomeV() {
  const p = figPlan(),
    test = figCount("fst").at(-1),
    due = figDue().length,
    next = figureLessons.find((x) => !lessonUnit(x.key)),
    level = (x) => x.l.level || (["noms", "textes"].includes(x.l.id) ? 3 : 1);
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "Figures de style", `${plural(figSure().length, "figure sûre", "figures sûres")} sur ${FIGURES.length}`)}
  ${memoBox("fs")}
  ${
    p
      ? `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${figPlanState(p)}</p><div class="tasks" style="--c:${colorOf("cours")}">${taskButtons(figTasks(p))}</div><div><a class="b" href="#cours/fs-prog">Mon programme et mon calendrier</a></div></section>`
      : `<section class="st"><h2>Mon programme</h2><p>Trente jours ou trois mois : tu choisis.</p><div class="r"><a class="b p big1" href="#cours/fs-prog">Choisir mon programme</a>${next ? `<a class="b" href="#cours/${next.key}">Leçon suivante</a>` : ""}</div></section>`
  }
  ${turboBox("fs")}
  <section class="st"><h2>Défis d'une minute</h2><p>Mémorise des figures et leurs exemples, puis remets tout à sa place.</p><div class="menu">${FJ_KEYS.map(
    (k) => {
      const lv = figGameLevel(k),
        best = figGameBest(k);
      return tile({
        go: "#seance/fs-" + k,
        glyph: FIG_GAMES[k].glyph,
        t: FIG_GAMES[k].n,
        d: `Niveau ${Math.min(10, lv + 1)}${best ? `. Record : ${best.s} sur ${best.n}` : ""}`,
        bar: lv / 10,
      });
    },
  ).join("")}</div></section>
  <section class="st"><h2>Reconnaître</h2><div class="menu">${tile({ go: "fstrain", glyph: "?", t: "Reconnaître une figure", d: "Les moins sûres passent d'abord." })}${tile({ go: "fstrap", glyph: "≠", t: "Figures que l'on confond", d: `${FIG_TRAPS} pièges : litote ou euphémisme ?` })}${due ? tile({ go: "fsreview", glyph: "↻", t: "Réviser", d: `${plural(due, "leçon")} à revoir.` }) : ""}${tile({ go: "#cours/fs-dico", glyph: "A–Z", t: "Dictionnaire", d: `Les ${FIGURES.length} figures, avec leurs exemples.` })}</div></section>
  <section class="st"><h2>Mon niveau</h2><p>${test ? `Dernier test : <b>${test.s} sur ${test.n}</b>, le ${frDate(Math.floor(test.h / 864e5))}.` : `${FIG_TEST_EACH * 3} questions, des plus courantes aux plus rares. Fais-le avant de commencer.`}</p><div class="r"><button class="b ${test ? "" : "p"}" data-a="fstest">${test ? "Refaire le test" : "Tester mon niveau"}</button><a class="b" href="#cours/fs-objectif">Mes preuves : ${figGoals().filter((x) => x.now >= x.to).length} sur 6</a></div></section>
  <section class="st"><h2>Les ${figureLessons.length} leçons</h2>${[1, 2, 3].map((lv) => `<h3>${FIG_LEVELS[lv]}</h3>${figLessonRows(figureLessons.filter((x) => level(x) === lv))}`).join("")}<p class="m">${figuresCourse.from}, réécrit avec d'autres mots.</p></section></div>`;
}
/* Dictionnaire : une ligne par figure, la fiche s'ouvre au toucher. */
const figCard = (f) =>
  `<details class="stage fig" data-find="${esc([f.n, ...f.also, f.d].map(norm).join(" "))}"><summary>${f.n[0].toUpperCase() + f.n.slice(1)}<small>${figStreak(f.id) >= FIG_SURE ? "Sûre. " : ""}${FIG_LEVELS[f.lv]} : ${esc(f.art)}</small></summary><p>${f.d}</p><p><b>Effet.</b> ${f.e}</p><ul>${f.ex.map((e) => `<li>${figQuote(e)}${e.by ? ` <span class="m">${e.by}</span>` : ""}</li>`).join("")}</ul><p class="lieu"><b>Astuce.</b> ${frBold(f.m)}</p>${f.also.length ? `<p>Aussi : ${f.also.join(", ")}.</p>` : ""}${f.note ? `<p class="m">${f.note}</p>` : ""}<p><a href="#cours/fs.${f.les}">Voir la leçon</a></p></details>`;
function figDicoV() {
  const list = [...FIGURES].sort((a, b) => (slug(a.n) < slug(b.n) ? -1 : 1));
  return `<div class="st">${back("cours/fs", "Figures de style")}${pageHead("cours", "Dictionnaire", `${FIGURES.length} figures, ${FIGURES.reduce((a, f) => a + f.ex.length, 0)} exemples`)}<label class="free wide">Chercher un nom ou une idée<input type="text" id="fsfind" value="${esc(figSearch)}" placeholder="répéter, litote, contraire…" autocomplete="off"></label><p class="m" id="fsnone" role="status"></p>${list.map(figCard).join("")}</div>`;
}
function filterFigures() {
  const words = figSearch.split(/\s+/).map(norm).filter(Boolean);
  let shown = 0;
  document.querySelectorAll(".fig").forEach((x) => {
    x.hidden = !words.every((w) => x.dataset.find.includes(w));
    shown += !x.hidden;
  });
  $("#fsnone").textContent = shown ? "" : "Aucune figure. Essaie un mot plus court.";
}

/* ---------- objectif ---------- */
const figGoals = () => [
  {
    t: "Leçons acquises",
    d: "Huit réponses justes sur dix à chaque leçon.",
    now: figKnown().length,
    to: figureLessons.length,
    go: "#cours/fs",
  },
  {
    t: "Leçons maîtrisées",
    d: "Encore réussies après 1, 7 et 30 jours.",
    now: figKnown().filter((x) => lessonUnit(x.key)[0] >= MASTERED).length,
    to: figureLessons.length,
    go: "#cours/fs",
  },
  {
    t: "Figures sûres",
    d: "Reconnues trois fois de suite, nom écrit sans choix.",
    now: figSure().length,
    to: FIGURES.length,
    go: "fstrain",
  },
  {
    t: "Examen",
    d: `Au moins ${FIG_GOAL_EXAM} sur 50, trois fois de suite.`,
    now: Math.min(
      STREAK,
      streakOf("fsx", (e) => e.s >= FIG_GOAL_EXAM),
    ),
    to: STREAK,
    go: "fsexam",
  },
  {
    t: "Figures que l'on confond",
    d: `Au moins ${FIG_GOAL_TRAPS} sur ${FIG_TRAPS}, trois fois de suite.`,
    now: Math.min(
      STREAK,
      streakOf("fsp", (e) => e.s >= FIG_GOAL_TRAPS && e.n === FIG_TRAPS),
    ),
    to: STREAK,
    go: "fstrap",
  },
  {
    t: "Défis d'une minute",
    d: `Niveau ${GOAL_LEVEL} dans les ${FJ_KEYS.length} défis.`,
    now: FJ_KEYS.filter((k) => figGameLevel(k) >= GOAL_LEVEL).length,
    to: FJ_KEYS.length,
    go: "#cours/fs",
  },
];
function figGoalV() {
  const goals = figGoals(),
    won = goals.filter((x) => x.now >= x.to).length,
    exams = figCount("fsx").slice(-10);
  return `<div class="st" style="gap:44px">${back("cours/fs", "Figures de style")}${pageHead("cours", "Expert en figures", `${plural(won, "preuve")} sur ${goals.length}`)}
  <section class="st"><h2>Mes six preuves</h2><p>${won === goals.length ? "<b>Les six sont réunies.</b> Garde-les avec les révisions." : "Chacune se mesure toute seule, à partir de tes résultats."}</p><div class="menu">${goals.map((x) => tile({ go: x.go, glyph: x.now >= x.to ? "✓" : `${Math.floor((x.now / x.to) * 100)}%`, t: x.t, d: `${x.d} ${x.now} sur ${x.to}.`, bar: x.now / x.to })).join("")}</div></section>
  <section class="st"><h2>Examen</h2><p>Cinquante questions en trente minutes : 20 noms à écrire, 15 pièges, 10 définitions, 5 exemples à trouver. La correction vient à la fin.</p><div><button class="b p big1" data-a="fsexam">Passer l'examen</button></div>${exams.length ? `<div class="ch">${exams.map((e) => `<i class="${e.s >= FIG_GOAL_EXAM ? "f" : ""}" style="height:${(e.s / e.n) * 100}%" title="${e.j} : ${e.s} sur ${e.n}"></i>`).join("")}</div>` : ""}</section>
  <section class="st"><h2>Ce que cela prouve</h2><p>Les six preuves montrent que tu reconnais et nommes les ${FIGURES.length} figures de ce cours. Expliquer leur effet dans un vrai texte demande aussi d'écrire : fais lire un commentaire à un enseignant.</p></section></div>`;
}
Object.assign(act, {
  fshome() {
    goTo("cours/fs");
  },
  fstrain() {
    openFigures("entr", trainingQuestions());
  },
  fstrap() {
    openFigures("piege", trapQuestions(FIG_TRAPS));
  },
  fstest() {
    openFigures("test", testFigures());
  },
  fsexam() {
    openFigures("examen", examFigures());
  },
  fsreview() {
    if (figDue().length) openFigures("revision", reviewFigures());
  },
  fspick(i, button) {
    if (FQS.given !== null || (button && Date.now() - FQS.shownAt < DOUBLE_PICK_MS)) return;
    answerFigure(FQS.qs[FQS.n].choices[+i]);
  },
  fsok() {
    if (FQS.given !== null) return;
    const given = $("#fsw").value.trim();
    if (given || FIG_SILENT.includes(FQS.mode)) answerFigure(given);
  },
  fsnext() {
    if (FQS.given !== null) nextFigure();
  },
  fsagain() {
    openFigures(
      "entr",
      FQS.results.filter((r) => !r.right).map(({ q }) => ({ ...q, choices: q.choices && shuf(q.choices) })),
    );
  },
  fsquit() {
    const from = FJ?.from || "cours/" + (FJ?.f || "fs");
    quitFigGame();
    FQS = null;
    goTo(from);
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.target.id !== "fsw") return;
  e.preventDefault();
  act.fsok();
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "fsfind") return;
  figSearch = e.target.value;
  filterFigures();
});
