/* Français, 3e partie : la page, les questions mêlées, la dictée, le test de niveau et la séance intense.
   Leçons : dans COURSES (cours.js), progression S.docs.cours.u["fo.accents"].
   S.pref.v.fre = questions ratées, « leçon.rang » : elles repassent en premier jusqu'à la bonne réponse. */
const frenchLessons = allLessons.filter((x) => x.c.g === "fr");
const frKnown = () => frenchLessons.filter((x) => lessonUnit(x.key));
const frDue = () => frKnown().filter((x) => lessonUnit(x.key)[1] <= today());
const QUIZ_LENGTH = 10,
  TEST_LENGTH = 32, // autant de questions dans chacun des quatre cours
  DICTATION_LENGTH = 5,
  REVIEW_LESSONS = 6, // leçons par révision
  REVIEW_EACH = 3, // questions par leçon révisée
  MISSED_MAX = 80,
  QUIZ_HALF = 0.5, // sous ce score, une leçon révisée repart du début
  MIXED_FROM = 3; // leçons acquises avant de ne mêler que celles-là
// Série en cours : { mode: "mele" | "revision" | "test" | "dictee" | "chasse" | "examen", qs, n, ok, given, results }.
let FQ = null,
  // Séance intense : { end: heure de fin, min: durée, step: bloc, done: [résultats] }.
  FM = null;

/* ---------- adresses : #cours/fr, fr-serie, fr-jeu, fr-prog ---------- */
const isFrench = () => /^fr(-|$)/.test(sub());
function frenchRoute(v, s) {
  if (v !== "cours" || s !== "fr-serie") FQ = null;
  if (v !== "cours" || s !== "fr-jeu") quitFrGame();
  if (v !== "cours" || s !== "fr-dictee") FG = null;
  if (v !== "cours" || !["fr-serie", "fr-jeu"].includes(s)) FM = null;
}
function frenchV() {
  const s = sub();
  if (s === "fr-serie" && FQ) return `<div class="st lesson">${frSeriesV()}</div>`;
  if (s === "fr-jeu" && FE) return frGameV();
  if (s === "fr-prog") return frPlansV();
  if (s === "fr-objectif") return frGoalV();
  if (s === "fr-dictee" && FG) return bigDictationV();
  return frHomeV();
}
const frenchTile = () =>
  tile({
    go: "#cours/fr",
    c: famColor("fr"),
    glyph: "é",
    t: "Français",
    d: `${frKnown().length} sur ${frenchLessons.length} leçons`,
    bar: frKnown().length / frenchLessons.length,
  });
const frTests = () => S.log.filter((e) => !e.x && e.d === "frt");
const outOf20 = (ok, n) => String(Math.round((ok / n) * 40) / 2).replace(".", ",");
function frHomeV() {
  const p = frPlan(),
    test = frTests().at(-1),
    missed = frMissed().length;
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "Français", `${plural(frKnown().length, "leçon acquise", "leçons acquises")} sur ${frenchLessons.length}`)}
  ${memoBox("fr")}
  ${
    p
      ? `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${frPlanState(p)}</p><div class="tasks" style="--c:${colorOf("cours")}">${taskButtons(frTasks(p))}</div><div><a class="b" href="#cours/fr-prog">Mon programme et mon calendrier</a></div></section>`
      : '<section class="st"><h2>Mon programme</h2><p>Un an, six mois, cent jours ou intensif : tu choisis.</p><div><a class="b p big1" href="#cours/fr-prog">Choisir mon programme</a></div></section>'
  }
  <section class="st"><h2>Mon niveau</h2><p>${test ? `Dernier test : <b>${outOf20(test.s, test.n)} sur 20</b>, le ${frDate(Math.floor(test.h / 864e5))}. Refais-le chaque mois.` : `${TEST_LENGTH} questions sur tout le programme. Fais-le maintenant, puis chaque mois.`}</p><div><button class="b ${test ? "" : "p"}" data-a="frtest">${test ? "Refaire le test" : "Tester mon niveau"}</button></div></section>
  <section class="st"><h2>Objectif expert</h2><p>Six épreuves à réussir pour prouver ton niveau. ${plural(frGoals().filter((x) => x.now >= x.to).length, "réussie", "réussies")} sur ${frGoals().length}.</p><div><a class="b" href="#cours/fr-objectif">Voir mes preuves</a></div></section>
  <section class="st"><h2>Les quatre cours</h2><div class="menu">${FRENCH_COURSES.map((c, i) => {
    const n = c.l.filter((l) => lessonUnit(`${c.id}.${l.id}`)).length;
    return tile({
      go: "#cours/" + c.id,
      glyph: i + 1,
      t: c.t,
      d: `${n} sur ${c.l.length} leçons`,
      bar: n / c.l.length,
    });
  }).join("")}</div></section>
  ${turboBox("fr")}
  <section class="st"><h2>Épreuves rapides</h2><p>Une minute pour mémoriser, puis tu écris de mémoire.</p><div class="menu">${FR_KEYS.map(
    (k) => {
      const lv = frLevel(k),
        best = frBest(k);
      return tile({
        go: "#seance/fr-" + k,
        glyph: FR_GAMES[k].glyph,
        t: FR_GAMES[k].n,
        d: `Niveau ${Math.min(10, lv + 1)}${best ? `. Record : ${best.s} sur ${best.n}` : ""}`,
        bar: lv / 10,
      });
    },
  ).join("")}</div></section>
  <section class="st"><h2>Séance intense</h2><p>Des épreuves et des questions à la suite, sans pause, jusqu'à la fin du temps.</p><div class="r">${FR_INTENSE.map((m, i) => `<button class="b ${i ? "" : "p"}" data-a="frintense:${m}">${m} minutes</button>`).join("")}</div></section>
  <section class="st"><h2>S'entraîner autrement</h2><div class="menu">${tile({ go: "frhunt", glyph: "✗", t: "Chasse aux fautes", d: "Trouve l'erreur, puis corrige-la." })}${tile({ go: "frbig", glyph: "¶", t: "Grande dictée", d: "Un vrai texte, plein de pièges." })}${tile({ go: "frquiz", glyph: "?", t: "Questions mêlées", d: missed ? `${plural(missed, "erreur")} à corriger d'abord.` : "Dix questions, tous sujets." })}${CAN_SPEAK ? tile({ go: "frdict", glyph: "♪", t: "Dictée à la voix", d: "Cinq phrases lues par ton téléphone." }) : ""}${frDue().length ? tile({ go: "frreview", glyph: "↻", t: "Réviser", d: `${plural(frDue().length, "leçon")} à revoir.` }) : ""}</div></section></div>`;
}

/* ---------- questions ratées ---------- */
const frMissed = () => (S.pref.v.fre || []).filter(frFind);
function frRemember(id, right) {
  const old = S.pref.v.fre || [],
    now = old.filter((x) => x !== id);
  if (right && now.length === old.length) return;
  if (!right) now.unshift(id);
  save("pref", { ...S.pref.v, fre: now.slice(0, MISSED_MAX) });
}
/* « fo.accents.3 » : la question, avec sa leçon. */
function frFind(id) {
  const cut = id.lastIndexOf("."),
    x = findLesson(id.slice(0, cut)),
    q = x?.l.items?.[+id.slice(cut + 1)];
  return q && { ...q, id, key: x.key };
}

/* ---------- tirage ---------- */
const lessonQuestions = (x) => {
  const own = x.l.items.map((q, i) => ({ ...q, id: `${x.key}.${i}`, key: x.key }));
  return x.l.verbs
    ? [
        ...own,
        ...range(x.l.verbs.n).map(() => ({ ...verbQuestion(x.l.verbs.t, x.l.verbs.v), id: "", key: x.key })),
      ]
    : own;
};
/* Leçons où piocher : celles acquises ; au début, les premières de chaque cours. */
function mixedLessons() {
  const known = frKnown();
  return known.length >= MIXED_FROM
    ? known
    : [...known, ...FRENCH_COURSES.flatMap((c) => c.l.slice(0, 3).map((l) => findLesson(`${c.id}.${l.id}`)))];
}
function mixedQuestions(n) {
  const first = frMissed()
      .slice(0, Math.floor(n / 2))
      .map(frFind),
    seen = new Set(first.map((q) => q.id)),
    // Au plus deux questions par leçon : la série reste variée.
    rest = shuf(mixedLessons().flatMap((x) => shuf(lessonQuestions(x)).slice(0, 2))).filter(
      (q) => !seen.has(q.id),
    );
  let out = [...first, ...rest].slice(0, n);
  if (out.length < n)
    out = [
      ...out,
      ...shuf(mixedLessons().flatMap(lessonQuestions)).filter(
        (q) => !out.some((y) => y.id === q.id && y.ask === q.ask),
      ),
    ].slice(0, n);
  return shuf(out);
}
/* Test de niveau : autant de questions par cours, chacune d'une leçon différente. */
const testQuestions = () =>
  shuf(
    FRENCH_COURSES.flatMap((c) =>
      shuf(c.l)
        .slice(0, TEST_LENGTH / FRENCH_COURSES.length)
        .map((l) => pick(lessonQuestions(findLesson(`${c.id}.${l.id}`)))),
    ),
  );
const reviewQuestions = () =>
  frDue()
    .slice(0, REVIEW_LESSONS)
    .flatMap((x) => shuf(lessonQuestions(x)).slice(0, REVIEW_EACH));

/* ---------- série ---------- */
function openFrSeries(mode, qs) {
  FQ = {
    mode,
    qs: qs.map((q) => ({ ...q, choices: q.bad?.length ? shuf([q.good, ...q.bad]) : null })),
    n: 0,
    ok: 0,
    given: null,
    results: [],
    shownAt: Date.now(),
  };
  FE = LE = null;
  goTo("cours/fr-serie");
  render();
  scrollTo(0, 0);
  $("#frw")?.focus({ preventScroll: true });
}
const frBar = (n, total) =>
  `<div class="bar"><b>${n + 1} / ${total}</b><span class="tr"><i style="width:${(n / total) * 100}%"></i></span>${FM ? `<b>${frLeft()} min</b>` : FQ.limit ? `<b id="frexam">${frExamClock()}</b>` : ""}<button class="b" data-a="frquit">Arrêter</button></div>`;
function frSeriesV() {
  const { mode, qs, n, given } = FQ;
  if (n >= qs.length) return frSeriesEndV();
  const q = qs[n],
    answered = given !== null,
    right = answered && FQ.right,
    where =
      mode === "dictee"
        ? "Dictée"
        : SILENT_FR.includes(mode)
          ? "Correction à la fin"
          : mode === "chasse"
            ? "Chasse aux fautes"
            : findLesson(q.key).l.t,
    ask =
      mode === "dictee"
        ? '<p>Écoute, puis écris toute la phrase.</p><div class="r"><button class="b" data-a="frsay:1">Écouter</button><button class="b" data-a="frsay:0.6">Plus lentement</button></div>'
        : q.kind === "hunt"
          ? ""
          : `<div class="big calc ask">${frBold(esc(q.ask))}</div>`;
  let body;
  if (!answered)
    body =
      q.kind === "hunt"
        ? huntV(q)
        : q.choices
          ? `<div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="frpick:${i}">${esc(c)}</button>`).join("")}</div>`
          : `<label class="free wide">Ta réponse<input type="text" id="frw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><div><button class="b p" data-a="frok">Valider</button></div>`;
  else
    body = `<div role="status" class="st"><p><b>${right ? "Juste." : "Pas encore."}</b> ${mode === "dictee" ? "" : `Réponse : <b>${esc(q.good)}</b>.`} ${esc(q.why || "")}</p>${right ? "" : mode === "dictee" ? `<p class="speed">${wordsV(q.good, given)}</p>` : `<p>${huntNote(q)}Tu as ${q.choices ? "choisi" : "répondu"} : ${esc(given || "rien")}</p>`}${q.kind === "hunt" ? `<p class="verse">${esc(q.full)}</p>` : ""}${!right && q.key ? `<p><a href="#cours/${q.key}">Relire « ${findLesson(q.key).l.t} »</a></p>` : ""}</div><div><button class="b p" data-a="frnext">${n + 1 === qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
  return `${frBar(n, qs.length)}<p class="m">${where}</p><div class="box st">${ask}${body}</div>`;
}
/* Quand le mauvais mot a été touché, le dire : la forme écrite pouvait être bonne. */
const huntNote = (q) =>
  q.kind !== "hunt"
    ? ""
    : q.at < 0
      ? "La phrase était juste. "
      : FQ.spot === q.at
        ? "Bon mot, mauvaise correction. "
        : `Le mot faux était « ${esc(q.words[q.at])} ». `;
/* Chasse : il faut toucher le bon mot, puis bien l'écrire. */
const huntRight = (q, given) =>
  q.at < 0 ? given === q.good : FQ.spot === q.at && frSame(given, q.good, q.also);
function frAnswer(given) {
  const q = FQ.qs[FQ.n];
  FQ.right =
    q.kind === "hunt" ? huntRight(q, given) : q.choices ? given === q.good : frSame(given, q.good, q.also);
  FQ.given = given;
  FQ.ok += +FQ.right;
  FQ.results.push({ q, right: FQ.right, given });
  if (q.id) frRemember(q.id, FQ.right);
  if (SILENT_FR.includes(FQ.mode)) return frNextQuestion(); // comme à l'examen : la correction vient à la fin
  render();
  $('[data-a="frnext"]')?.focus({ preventScroll: true });
}
function frNextQuestion() {
  FQ.n++;
  FQ.given = null;
  delete FQ.spot;
  FQ.shownAt = Date.now();
  if (FQ.n >= FQ.qs.length) finishFrSeries();
  render();
  scrollTo(0, 0);
  $("#frw")?.focus({ preventScroll: true });
  if (FQ.mode === "dictee" && FQ.n < FQ.qs.length) speakFrench(FQ.qs[FQ.n].good, 1);
}
const FR_LOGS = { mele: "frq", revision: "frr", test: "frt", dictee: "frd", chasse: "frc", examen: "frx" };
function finishFrSeries() {
  const { mode, ok, qs, results } = FQ;
  logPractice(FR_LOGS[mode], ok, qs.length);
  FM?.done.push({
    t: { dictee: "Dictée", chasse: "Chasse aux fautes" }[mode] || "Questions",
    s: ok,
    n: qs.length,
  });
  if (mode !== "revision") return;
  for (const key of new Set(qs.map((q) => q.key))) {
    const mine = results.filter((r) => r.q.key === key),
      ratio = mine.filter((r) => r.right).length / mine.length,
      old = lessonUnit(key);
    setUnit("cours", key, [...graded(old, ratio === 1 ? 2 : ratio >= QUIZ_HALF ? 1 : 0), old[3] || 0]);
  }
}
function frSeriesEndV() {
  const { mode, ok, qs, results } = FQ,
    missed = results.filter((r) => !r.right),
    test = SILENT_FR.includes(mode),
    others = results.filter((r) => !r.q.key),
    byCourse = test
      ? `<table><tbody>${FRENCH_COURSES.map((c) => {
          const mine = results.filter((r) => r.q.key.startsWith(c.id + "."));
          return `<tr><td>${c.t}</td><td>${mine.filter((r) => r.right).length} / ${mine.length}</td></tr>`;
        }).join(
          "",
        )}${others.length ? `<tr><td>Phrases sans faute à reconnaître</td><td>${others.filter((r) => r.right).length} / ${others.length}</td></tr>` : ""}</tbody></table>`
      : "",
    text = {
      test: `Note : ${outOf20(ok, qs.length)} sur 20. Commence par le cours où la note est la plus basse.`,
      revision: "Les leçons réussies reviennent plus tard, les autres reviennent vite.",
      mele: missed.length ? "Tes erreurs repasseront en premier la prochaine fois." : "Aucune erreur.",
      chasse: `Objectif : ${GOAL_HUNT} sur ${HUNT_LENGTH}, trois fois de suite.`,
      examen: `${results.length < qs.length ? "Temps écoulé. " : ""}${ok >= GOAL_EXAM ? "Niveau expert atteint pour cet examen." : `Il faut ${GOAL_EXAM} pour le niveau expert.`} Commence par le cours le plus bas.`,
      dictee: missed.length ? "Relis chaque mot corrigé, puis écris-le une fois." : "Dictée sans faute.",
    }[mode];
  return `<div class="box st"><h1>${test ? "Test terminé" : ok === qs.length ? "Sans faute" : "Série terminée"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>${byCourse}<div class="r">${frAfterV(missed.length ? '<button class="b p" data-a="fragain">Refaire mes erreurs</button>' : "")}</div></div>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ q, given }) => `<li>${q.ask ? `<p>${frBold(esc(q.ask))}</p>` : ""}<p><b>${esc(q.full || q.good)}</b></p><p class="m">Tu as répondu : ${esc(given || "rien")}. ${esc(q.why || "")}</p>${q.key ? `<p><a href="#cours/${q.key}">Relire « ${findLesson(q.key).l.t} »</a></p>` : ""}</li>`).join("")}</ol></section>` : ""}`;
}

/* ---------- dictée ---------- */
const CAN_SPEAK = "speechSynthesis" in self;
function speakFrench(text, rate) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "fr-FR";
    u.rate = rate;
    speechSynthesis.speak(u);
  } catch {} // sans voix, la phrase reste jouable avec « Dictée flash »
}
const wordsOf = (t) =>
  t
    .replace(/[’]/g, "'")
    .replace(/[«».,;:!?]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
/* Mots justes, dans l'ordre : un mot oublié ne décale pas tous les suivants (plus longue suite commune). */
function rightWords(good, given) {
  const a = wordsOf(good),
    b = wordsOf(given).map(frClean),
    best = range(a.length + 1).map(() => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      best[i][j] = frClean(a[i]) === b[j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
  const ok = [];
  for (let i = 0, j = 0; i < a.length; i++) {
    while (j < b.length && best[i][j] === best[i][j + 1]) j++;
    ok.push(j < b.length && frClean(a[i]) === b[j] && best[i][j] === best[i + 1][j + 1] + 1);
    if (ok[i]) j++;
  }
  return a.map((w, i) => ({ w, ok: ok[i] }));
}
/* La phrase juste, avec les mots ratés en évidence. */
const wordsV = (good, given) =>
  rightWords(good, given)
    .map(({ w, ok }) => (ok ? esc(w) : `<b class="fix">${esc(w)}</b>`))
    .join(" ");

/* ---------- séance intense ---------- */
const FR_INTENSE = [15, 30, 60];
const frLeft = () => Math.max(0, Math.ceil((FM.end - Date.now()) / 60000));
/* Un tour : questions, deux épreuves, chasse aux fautes, questions, dictée flash, épreuve la plus faible. */
function nextFrBlock() {
  const weakest = [...FR_KEYS].sort((a, b) => frLevel(a) - frLevel(b)),
    turn = ["quiz", weakest[0], "chasse", weakest[1], "quiz", "di", weakest[2]],
    block = turn[FM.step++ % turn.length];
  if (block === "quiz")
    return frDue().length ? act.frreview() : openFrSeries("mele", mixedQuestions(QUIZ_LENGTH));
  if (block === "chasse") return act.frhunt();
  startFrGame(block, { tl: GAME_TIME });
}
/* Boutons de fin : la suite de la séance intense, ou les choix habituels. */
function frAfterV(more) {
  if (!FM) return `${more}<button class="b" data-a="frquit">Terminer</button>`;
  return frLeft()
    ? `<button class="b p" data-a="frmore">Continuer : encore ${frLeft()} min</button><button class="b" data-a="frstop">Finir la séance</button>`
    : '<button class="b p" data-a="frstop">Voir ma séance</button>';
}
function frIntenseEndV() {
  const { done, min, end } = FM,
    s = done.reduce((a, x) => a + x.s, 0),
    n = done.reduce((a, x) => a + x.n, 0),
    spent = Math.max(1, Math.round(min - Math.max(0, end - Date.now()) / 60000));
  return `<div class="box st"><h1>Séance terminée</h1><div class="big">${s}<span style="font-size:.45em"> / ${n} justes</span></div><p>${plural(done.length, "exercice")} en ${plural(spent, "minute")}. Fais maintenant une vraie pause : c'est là que la mémoire range.</p><table><tbody>${done.map((x) => `<tr><td>${x.t}</td><td>${x.s} / ${x.n}</td></tr>`).join("")}</tbody></table><div><button class="b p" data-a="frquit">Terminer</button></div></div>`;
}
Object.assign(act, {
  frhome() {
    goTo("cours/fr");
  },
  frquiz() {
    openFrSeries("mele", mixedQuestions(QUIZ_LENGTH));
  },
  frtest() {
    openFrSeries("test", testQuestions());
  },
  frreview() {
    if (frDue().length) openFrSeries("revision", reviewQuestions());
  },
  frdict() {
    openFrSeries(
      "dictee",
      shuf(DICTEES)
        .slice(0, DICTATION_LENGTH)
        .map((good) => ({ good, bad: [], also: [] })),
    );
    speakFrench(FQ.qs[0].good, 1);
  },
  frsay(rate) {
    speakFrench(FQ.qs[FQ.n].good, +rate);
  },
  frpick(i, button) {
    if (FQ.given !== null || (button && Date.now() - FQ.shownAt < DOUBLE_PICK_MS)) return;
    frAnswer(FQ.qs[FQ.n].choices[+i]);
  },
  frok() {
    if (FQ.given !== null) return;
    const given = $("#frw").value.trim();
    if (given || SILENT_FR.includes(FQ.mode)) frAnswer(given);
  },
  frnext() {
    if (FQ.given !== null) frNextQuestion();
  },
  fragain() {
    openFrSeries(
      "mele",
      FQ.results.filter((r) => !r.right).map((r) => r.q),
    );
  },
  frintense(m) {
    FM = { end: Date.now() + m * 60000, min: +m, step: 0, done: [] };
    nextFrBlock();
  },
  frmore() {
    nextFrBlock();
  },
  frstop() {
    logPractice(
      "fri",
      FM.done.reduce((a, x) => a + x.s, 0),
      FM.done.reduce((a, x) => a + x.n, 0),
    );
    clearInterval(frTimer);
    FE = { ph: "bilan" };
    FQ = null;
    goTo("cours/fr-jeu");
    render();
    scrollTo(0, 0);
  },
  frquit() {
    self.speechSynthesis?.cancel();
    const from = FE?.from || "cours/fr";
    quitFrGame();
    FQ = FM = null;
    goTo(from);
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("keydown", (e) => {
  if (e.target.id !== "frw" || e.key !== "Enter") return;
  e.preventDefault();
  act.frok();
});
