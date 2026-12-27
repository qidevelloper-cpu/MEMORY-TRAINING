/* Culture générale, 3e partie : page, séries, tour d'un domaine, examen, dictionnaire et preuves.
   Série en cours : KQ = { mode, qs, n, ok, given, results }. Une question :
   { f: code de la fiche, k: "n" (nom) | "d" (date) | "", ask, good, choices, typed, why }.
   Suivi : S.pref.v.cgm = { univers: "0123…" }, un chiffre par fiche de la leçon : réussites de suite pour le nom.
   S.pref.v.cgd : pareil pour les dates. S.pref.v.cgz : domaine choisi. S.pref.v.cgt : tour commencé { z, l: codes, n, ok, miss }.
   Journal : cgq = entraînement, cgr = révision, cge = test, cgx = examen, cgt = tour d'un domaine, cgqu… = défis. */
const cultureLessons = allLessons.filter((x) => x.c.g === "cg");
const ALL_DOMAINS = "tout",
  CULTURE_STORE = { n: "cgm", d: "cgd" },
  CULTURE_SURE = 3, // réussites de suite, la dernière en écrivant le nom quand il est court
  CULTURE_SERIES = 15,
  CULTURE_REVIEW = 3, // leçons par série de révision
  CULTURE_TEST = 40,
  CULTURE_EXAM = 100,
  EXAM_DATES = 0.25, // part de dates dans le test et l'examen
  EXAM_GOAL = 90,
  TOUR_PASS = 0.9,
  FOUND_MAX = 40; // fiches montrées par recherche
const CULTURE_LOGS = { entr: "cgq", revision: "cgr", test: "cge", examen: "cgx" };
const SILENT_CULTURE = ["test", "examen"]; // la correction vient à la fin
let KQ = null,
  cultureSearch = "";
const cultureKnown = () => cultureLessons.filter((x) => lessonUnit(x.key));
const cultureDue = () => cultureKnown().filter((x) => lessonUnit(x.key)[1] <= today());
const cultureZone = () => (CULTURE.some((d) => d.id === S.pref.v.cgz) ? S.pref.v.cgz : ALL_DOMAINS);
const domainSheets = (z = cultureZone()) => SHEETS.filter((f) => z === ALL_DOMAINS || f.dom.id === z);
const sheetRank = (f) => +f.id.split(":")[1];
const sheetStreak = (f, k) => +(S.pref.v[CULTURE_STORE[k]]?.[f.les.id]?.[sheetRank(f)] || 0);
const sheetSure = (k, list = SHEETS) => list.filter((f) => sheetStreak(f, k) >= CULTURE_SURE).length;
const sheetLearned = (f) => !!lessonUnit("cg." + f.les.id);
const datedSheets = (list = SHEETS) => list.filter(hasDate);

/* ---------- questions ---------- */
function askSheet(f, k, typed) {
  const byName = k === "n",
    good = byName ? f.n : f.date,
    hint = typed && f.k !== "P" ? `Commence par « ${capital(f.n)[0]} »` : "";
  return {
    f: f.id,
    k,
    typed,
    hint,
    ask: byName ? nameAsk(f) : dateAsk(f),
    good,
    choices: typed ? null : shuf([good, ...shuf(byName ? nameLures(f) : dateLures(f)).slice(0, 3)]),
    why: sheetWhy(f),
  };
}
/* Les moins sûres d'abord ; les fiches des leçons acquises passent avant les autres. */
function trainCulture(k, n = CULTURE_SERIES) {
  const pool = k === "d" ? datedSheets(domainSheets()) : domainSheets(),
    list = shuf(pool).sort(
      (a, b) =>
        (sheetStreak(a, k) >= CULTURE_SURE) - (sheetStreak(b, k) >= CULTURE_SURE) ||
        sheetLearned(b) - sheetLearned(a) ||
        sheetStreak(a, k) - sheetStreak(b, k),
    );
  return shuf(list.slice(0, n)).map((f) =>
    askSheet(f, k, k === "n" && canType(f) && sheetStreak(f, k) >= CULTURE_SURE - 1),
  );
}
/* Chaque domaine à son tour, pour qu'aucun ne manque. À l'examen, les noms courts s'écrivent. */
function mixedCulture(total, exam) {
  const dates = Math.round(total * EXAM_DATES),
    piles = shuf(CULTURE).map((d) => shuf(domainSheets(d.id))),
    out = [];
  for (let i = 0; out.length < total; i++) {
    const asksDate = out.length < dates,
      pile = piles[i % piles.length],
      at = pile.findIndex((f) => !asksDate || hasDate(f));
    if (at < 0) continue;
    const [f] = pile.splice(at, 1);
    out.push(askSheet(f, asksDate ? "d" : "n", exam && !asksDate && canType(f)));
  }
  return shuf(out);
}
const reviewCulture = () =>
  cultureDue()
    .slice(0, CULTURE_REVIEW)
    .flatMap((x) =>
      x.l.list
        ? shuf(x.l.list)
            .slice(0, 5)
            .map((f) => ({ ...askSheet(f, "n", canType(f) && sheetStreak(f, "n") > 0), key: x.key }))
        : shuf(x.l.items)
            .slice(0, 5)
            .map((q) => ({ ...q, f: "", k: "", key: x.key, choices: shuf([q.good, ...q.bad]) })),
    );

/* ---------- série ---------- */
function openCulture(mode, qs) {
  KQ = { mode, qs, n: 0, ok: 0, given: null, results: [], shownAt: Date.now() };
  LE = null;
  goTo("cours/cg-serie");
  showCulture();
}
function showCulture() {
  render();
  scrollTo(0, 0);
  $("#cgw")?.focus({ preventScroll: true });
}
function markSheet(q, right) {
  const f = SHEET[q.f];
  if (!f) return;
  const old = sheetStreak(f, q.k),
    byHand = q.k === "n" && canType(f),
    top = byHand && !q.typed ? Math.max(old, CULTURE_SURE - 1) : CULTURE_SURE,
    now = !right ? 0 : q.typed ? CULTURE_SURE : Math.min(old + 1, top);
  if (now === old) return;
  const store = CULTURE_STORE[q.k],
    all = [...(S.pref.v[store]?.[f.les.id] || "").padEnd(f.les.list.length, "0")];
  all[sheetRank(f)] = now;
  save("pref", { ...S.pref.v, [store]: { ...S.pref.v[store], [f.les.id]: all.join("") } });
}
const cultureRight = (q, given) => (q.choices ? given === q.good : cultureSame(given, SHEET[q.f]));
function answerCulture(given) {
  const q = KQ.qs[KQ.n],
    right = cultureRight(q, given);
  Object.assign(KQ, { given, right });
  KQ.ok += +right;
  KQ.results.push({ q, right, given });
  markSheet(q, right);
  if (KQ.mode === "tour") saveCultureTour(q, right);
  if (SILENT_CULTURE.includes(KQ.mode)) return nextCulture();
  render();
  $('[data-a="cgnext"]')?.focus({ preventScroll: true });
}
function nextCulture() {
  Object.assign(KQ, { n: KQ.n + 1, given: null, shownAt: Date.now() });
  if (KQ.n >= KQ.qs.length) finishCulture();
  showCulture();
}
function finishCulture() {
  const { mode, ok, qs, results } = KQ;
  if (mode === "tour") return finishCultureTour();
  logPractice(CULTURE_LOGS[mode], ok, qs.length);
  if (mode !== "revision") return;
  for (const key of new Set(qs.map((q) => q.key))) {
    const mine = results.filter((r) => r.q.key === key),
      ratio = mine.filter((r) => r.right).length / mine.length,
      old = lessonUnit(key);
    setUnit("cours", key, [...graded(old, ratio === 1 ? 2 : ratio >= QUIZ_HALF ? 1 : 0), old[3] || 0]);
  }
}

/* ---------- tour d'un domaine ---------- */
/* Toutes les fiches du domaine, une fois chacune ; les noms courts s'écrivent. On peut s'arrêter et reprendre. */
const cultureTour = () => S.pref.v.cgt;
const domainName = (z) => CULTURE.find((d) => d.id === z)?.t || "Tout";
function saveCultureTour(q, right) {
  const t = cultureTour();
  save("pref", {
    ...S.pref.v,
    cgt: { ...t, n: t.n + 1, ok: t.ok + right, miss: right ? t.miss : [...t.miss, q.f] },
  });
}
function openCultureTour() {
  const { l, n } = cultureTour(),
    left = l
      .slice(n)
      .map((id) => SHEET[id])
      .filter(Boolean);
  openCulture(
    "tour",
    left.map((f) => askSheet(f, "n", canType(f))),
  );
}
function startCultureTour(z) {
  save("pref", { ...S.pref.v, cgt: { z, l: shuf(domainSheets(z)).map((f) => f.id), n: 0, ok: 0, miss: [] } });
  openCultureTour();
}
function finishCultureTour() {
  const t = cultureTour();
  logEntry({ d: "cgt", s: t.ok, n: t.l.length, t: 0, l: 0, z: t.z });
  KQ.tour = t;
  save("pref", { ...S.pref.v, cgt: null });
}
const bestTour = (z) =>
  Math.max(0, ...S.log.filter((e) => !e.x && e.d === "cgt" && e.z === z).map((e) => e.s / e.n));
const wonDomains = () => CULTURE.filter((d) => bestTour(d.id) >= TOUR_PASS);
/* Le domaine à faire maintenant : le moins bien réussi parmi les plus avancés. */
const nextTour = () =>
  [...CULTURE].sort(
    (a, b) =>
      (bestTour(a.id) >= TOUR_PASS) - (bestTour(b.id) >= TOUR_PASS) ||
      domainSheets(b.id).filter(sheetLearned).length / domainSheets(b.id).length -
        domainSheets(a.id).filter(sheetLearned).length / domainSheets(a.id).length,
  )[0].id;

/* ---------- écrans de série ---------- */
const sheetLink = (id) =>
  SHEET[id]
    ? `<p><a href="#cours/cg.${SHEET[id].les.id}">Revoir la leçon « ${SHEET[id].les.t} »</a></p>`
    : "";
function cultureSeriesV() {
  const { mode, qs, n, given, right } = KQ;
  if (n >= qs.length) return mode === "tour" ? cultureTourEndV() : cultureSeriesEndV();
  const q = qs[n],
    t = cultureTour(),
    [at, total] = mode === "tour" ? [t.n + (given === null ? 1 : 0), t.l.length] : [n + 1, qs.length];
  const form = q.choices
    ? `<div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="cgpick:${i}">${esc(capital(c))}</button>`).join("")}</div>`
    : `<label class="free wide">Écris le nom<input type="text" id="cgw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><p class="m">${q.hint ? `${q.hint}. ` : "Le nom de famille suffit. "}Les accents ne comptent pas.</p><div class="r"><button class="b p" data-a="cgok">Valider</button><button class="b" data-a="cgskip">Je ne sais pas</button></div>`;
  const reply = `<div role="status" class="st"><p><b>${right ? "Juste." : "Pas encore."}</b> Réponse : <b>${esc(capital(q.good))}</b>.</p>${q.why ? `<p>${esc(q.why)}</p>` : ""}${right ? "" : `<p>Tu as répondu : ${esc(given || "rien")}</p>${sheetLink(q.f)}`}</div><div><button class="b p" data-a="cgnext">${n + 1 === qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
  const note = SILENT_CULTURE.includes(mode)
    ? '<p class="m">Correction à la fin</p>'
    : mode === "tour"
      ? `<p class="m">Tour : ${domainName(t.z)}. ${plural(t.ok, "juste")}. Tu peux arrêter et reprendre.</p>`
      : "";
  return `<div class="bar"><b>${at} / ${total}</b><span class="tr"><i style="width:${((at - 1) / total) * 100}%"></i></span><button class="b" data-a="cgquit">Arrêter</button></div>${note}<div class="box st"><div class="big calc ask">${esc(q.ask)}</div>${given === null ? form : reply}</div>`;
}
const cultureMissed = (rows) =>
  rows.length
    ? `<section class="st"><h2>À revoir</h2><ol class="miss">${rows.map(({ q, given }) => `<li><p>${esc(q.ask)}</p><p><b>${esc(capital(q.good))}</b></p>${given === undefined ? "" : `<p class="m">Tu as répondu : ${esc(given || "rien")}.</p>`}${sheetLink(q.f)}</li>`).join("")}</ol></section>`
    : "";
function cultureSeriesEndV() {
  const { mode, ok, qs, results } = KQ,
    missed = results.filter((r) => !r.right),
    byDomain = SILENT_CULTURE.includes(mode)
      ? `<table><tbody>${CULTURE.map((d) => {
          const mine = results.filter((r) => SHEET[r.q.f].dom === d);
          return `<tr><td>${d.t}</td><td>${mine.filter((r) => r.right).length} / ${mine.length}</td></tr>`;
        }).join("")}</tbody></table>`
      : "",
    text = {
      entr: "Une fiche est sûre après trois réussites de suite. La dernière fois, tu écris le nom s'il est court.",
      revision: "Les leçons réussies reviennent plus tard, les autres reviennent vite.",
      test: "Commence par le domaine le plus bas. Refais ce test chaque mois.",
      examen:
        ok >= EXAM_GOAL
          ? "Examen réussi. Il en faut trois de suite pour la preuve."
          : `Il faut ${EXAM_GOAL} sur ${CULTURE_EXAM}. Travaille d'abord les domaines les plus bas.`,
    }[mode];
  return `<div class="box st"><h1>${ok === qs.length ? "Sans faute" : "Terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>${byDomain}<div class="r">${missed.length ? '<button class="b p" data-a="cgagain">Refaire mes erreurs</button>' : ""}<button class="b ${missed.length ? "" : "p"}" data-a="cgquit">Terminer</button></div></div>${cultureMissed(missed)}`;
}
function cultureTourEndV() {
  const { z, ok, l, miss } = KQ.tour,
    list = miss.filter((id) => SHEET[id]);
  return `<div class="box st"><h1>${ok === l.length ? "Tour parfait" : "Tour terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${l.length}</span></div><p>${domainName(z)}. ${ok / l.length >= TOUR_PASS ? "Domaine réussi." : `Il faut ${Math.ceil(TOUR_PASS * l.length)} sur ${l.length} pour réussir ce domaine.`}</p><div class="r">${list.length ? '<button class="b p" data-a="cgmiss">Refaire les fiches ratées</button>' : ""}<button class="b ${list.length ? "" : "p"}" data-a="cgquit">Terminer</button></div></div>${cultureMissed(list.map((id) => ({ q: askSheet(SHEET[id], "n", true) })))}`;
}

/* ---------- pages ---------- */
const isCulture = () => /^cg(-|$)/.test(sub());
function cultureRoute(v, s) {
  if (v !== "cours" || s !== "cg-serie") KQ = null;
}
function cultureV() {
  const s = sub();
  if (s === "cg-serie" && KQ) return `<div class="st lesson">${cultureSeriesV()}</div>`;
  if (s === "cg-jeu" && FJ) return figGameV();
  if (s === "cg-prog") return culturePlansV();
  if (s === "cg-dico") return cultureDicoV();
  if (s === "cg-objectif") return cultureGoalV();
  return cultureHomeV();
}
const cultureTile = () =>
  tile({
    go: "#cours/cg",
    glyph: "✦",
    t: "Culture générale",
    d: `${sheetSure("n")} sur ${SHEETS.length} fiches sûres`,
    bar: sheetSure("n") / SHEETS.length,
  });
const cultureSeg = () =>
  `<label class="free wide">Domaine<select id="cgzone">${[[ALL_DOMAINS, "Tous les domaines"], ...CULTURE.map((d) => [d.id, d.t])].map(([id, t]) => `<option value="${id}" ${id === cultureZone() ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
const cultureRow = (x) => {
  const state = lessonState(x.key),
    done = state && state !== "À revoir";
  return `<li><a href="#cours/${x.key}" class="${done ? "ok" : ""}"><i class="num">${done ? "✓" : x.l.list?.length || "★"}</i><span>${x.l.t}</span><small>${state}</small></a></li>`;
};
function domainV(d) {
  const mine = cultureLessons.filter((x) => x.l.dom === d),
    list = domainSheets(d.id),
    best = bestTour(d.id);
  return `<details class="stage"><summary>${d.t}<small>${list.length} fiches, ${sheetSure("n", list)} sûres${best ? `, meilleur tour : ${Math.floor(best * 100)} %` : ""}</small></summary><ol class="less">${mine.map(cultureRow).join("")}</ol><div><button class="b" data-a="cgtour:${d.id}">Faire le tour de ce domaine</button></div></details>`;
}
function cultureTodayV(p) {
  const next = cultureOrder().find((x) => !lessonUnit(x.key));
  return p
    ? `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${culturePlanState(p)}</p><div class="tasks" style="--c:${SEC.cours}">${taskButtons(cultureTasks(p))}</div><div><a class="b" href="#cours/cg-prog">Mon programme et mon calendrier</a></div></section>`
    : `<section class="st"><h2>Mon programme</h2><p>Trois ans, deux ans ou un an : tu choisis.</p><div class="r"><a class="b p big1" href="#cours/cg-prog">Choisir mon programme</a>${next ? `<a class="b" href="#cours/${next.key}">Leçon suivante</a>` : ""}</div></section>`;
}
function cultureTrainV() {
  const zone = domainSheets(),
    dated = datedSheets(zone),
    due = cultureDue().length;
  return `<section class="st"><h2>M'entraîner</h2>${cultureSeg()}<div class="menu">${tile({ go: "cgtrain:n", glyph: "?", t: "Trouver le nom", d: `${sheetSure("n", zone)} sûres sur ${zone.length}`, bar: sheetSure("n", zone) / zone.length })}${tile({ go: "cgtrain:d", glyph: "1515", t: "Trouver la date", d: `${sheetSure("d", dated)} sûres sur ${dated.length}`, bar: sheetSure("d", dated) / dated.length })}${due ? tile({ go: "cgreview", glyph: "↻", t: "Réviser", d: `${plural(due, "leçon")} à revoir.` }) : ""}${tile({ go: "#cours/cg-dico", glyph: "A–Z", t: "Chercher une fiche", d: "Un nom, un mot ou une date." })}</div></section>`;
}
function cultureHomeV() {
  const test = S.log.filter((e) => !e.x && e.d === "cge").at(-1),
    t = cultureTour(),
    won = cultureGoals().filter((x) => x.now >= x.to).length;
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "Culture générale", `${plural(sheetSure("n"), "fiche sûre", "fiches sûres")} sur ${SHEETS.length}`)}
  ${cultureTodayV(culturePlan())}${cultureTrainV()}
  ${t ? `<section class="st"><h2>Tour commencé</h2><p>${domainName(t.z)} : ${t.n} sur ${t.l.length}.</p><div class="r"><button class="b p" data-a="cgtourgo">Reprendre mon tour</button><button class="b" data-a="cgtourstop">Abandonner ce tour</button></div></section>` : ""}
  <section class="st"><h2>Défis d'une minute</h2><p>Mémorise, puis remets chaque étiquette à sa place.</p><div class="menu">${CG_KEYS.map(
    (k) => {
      const lv = figGameLevel(k, "cg"),
        best = figGameBest(k, "cg");
      return tile({
        go: "#seance/cg-" + k,
        glyph: CULTURE_GAMES[k].glyph,
        t: CULTURE_GAMES[k].n,
        d: `Niveau ${Math.min(10, lv + 1)}${best ? `. Record : ${best.s} sur ${best.n}` : ""}`,
        bar: lv / 10,
      });
    },
  ).join("")}</div></section>
  <section class="st"><h2>Mon niveau</h2><p>${test ? `Dernier test : <b>${test.s} sur ${test.n}</b>, le ${frDate(Math.floor(test.h / 864e5))}.` : `${CULTURE_TEST} questions sur les ${CULTURE.length} domaines. Fais-le avant de commencer.`}</p><div class="r"><button class="b ${test ? "" : "p"}" data-a="cgtest">${test ? "Refaire le test" : "Tester mon niveau"}</button><button class="b" data-a="cgexam">Examen de ${CULTURE_EXAM} questions</button><a class="b" href="#cours/cg-objectif">Mes preuves : ${won} sur ${cultureGoals().length}</a></div></section>
  <section class="st"><h2>Les ${CULTURE.length} domaines</h2><ol class="less">${cultureRow(cultureLessons[0])}</ol>${CULTURE.map(domainV).join("")}<p class="m">D'après « La Culture générale pour les Nuls » (2009), réécrit avec d'autres mots. Les faits qui ont changé sont mis à jour et signalés sur la fiche.</p></section></div>`;
}
/* Dictionnaire : seules les fiches trouvées sont dessinées. */
function findSheets() {
  const words = cultureSearch.split(/\s+/).map(norm).filter(Boolean);
  if (!words.length) return [];
  const found = SHEETS.filter((f) => {
    f.find ??= norm([f.names.join(" "), f.clue, f.date, f.more].join(" "));
    return words.every((w) => f.find.includes(w));
  });
  const first = (f) => f.names.some((n) => norm(n).includes(words[0]));
  return found.sort((a, b) => first(b) - first(a));
}
function foundV() {
  const list = findSheets(),
    count = !cultureSearch.trim()
      ? "Écris au moins un mot."
      : list.length
        ? `${plural(list.length, "fiche")}${list.length > FOUND_MAX ? `, les ${FOUND_MAX} premières` : ""}`
        : "Rien trouvé. Essaie un mot plus court.";
  return `<p class="m" role="status">${count}</p>${list
    .slice(0, FOUND_MAX)
    .map((f) => sheetCard(f) + sheetLink(f.id))
    .join("")}`;
}
const cultureDicoV = () =>
  `<div class="st">${back("cours/cg", "Culture générale")}${pageHead("cours", "Chercher une fiche", `${SHEETS.length} fiches`)}<label class="free wide">Un nom, un mot, une date<input type="text" id="cgfind" value="${esc(cultureSearch)}" placeholder="Molière, volcan, 1492…" autocomplete="off"></label><div class="st" id="cgfound">${foundV()}</div></div>`;

/* ---------- objectif ---------- */
const examStreak = () => {
  const list = S.log.filter((e) => !e.x && e.d === "cgx" && e.n === CULTURE_EXAM).reverse(),
    stop = list.findIndex((e) => e.s < EXAM_GOAL);
  return Math.min(STREAK, stop < 0 ? list.length : stop);
};
const cultureGoals = () => [
  {
    t: "Leçons acquises",
    d: "Huit réponses justes sur dix.",
    now: cultureKnown().length,
    to: cultureLessons.length,
    go: "#cours/cg",
  },
  {
    t: "Leçons maîtrisées",
    d: "Encore réussies après 1, 7 et 30 jours.",
    now: cultureKnown().filter((x) => lessonUnit(x.key)[0] >= MASTERED).length,
    to: cultureLessons.length,
    go: "#cours/cg",
  },
  {
    t: "Fiches sûres",
    d: "Trois réussites de suite, nom écrit s'il est court.",
    now: sheetSure("n"),
    to: SHEETS.length,
    go: "cgtrain:n",
  },
  {
    t: "Dates sûres",
    d: "Trois réussites de suite.",
    now: sheetSure("d"),
    to: datedSheets().length,
    go: "cgtrain:d",
  },
  {
    t: "Tours des domaines",
    d: "Toutes les fiches du domaine, 90 % justes.",
    now: wonDomains().length,
    to: CULTURE.length,
    go: "cgtourgo",
  },
  {
    t: "Grand examen",
    d: `${EXAM_GOAL} sur ${CULTURE_EXAM}, trois fois de suite.`,
    now: examStreak(),
    to: STREAK,
    go: "cgexam",
  },
  {
    t: "Défis d'une minute",
    d: `Niveau ${GOAL_LEVEL} dans les ${CG_KEYS.length} défis.`,
    now: CG_KEYS.filter((k) => figGameLevel(k, "cg") >= GOAL_LEVEL).length,
    to: CG_KEYS.length,
    go: "#cours/cg",
  },
];
function cultureGoalV() {
  const goals = cultureGoals(),
    won = goals.filter((x) => x.now >= x.to).length;
  return `<div class="st" style="gap:44px">${back("cours/cg", "Culture générale")}${pageHead("cours", "Mes preuves", `${plural(won, "preuve")} sur ${goals.length}`)}
  <section class="st"><h2>Les sept preuves</h2><p>${won === goals.length ? "<b>Les sept sont réunies.</b> Garde-les avec les révisions." : "Chacune se mesure toute seule, à partir de tes résultats."}</p><div class="menu">${goals.map((x) => tile({ go: x.go, glyph: x.now >= x.to ? "✓" : `${Math.floor((x.now / x.to) * 100)}%`, t: x.t, d: `${x.d} ${x.now} sur ${x.to}.`, bar: x.now / x.to })).join("")}</div></section>
  <section class="st"><h2>Par domaine</h2><div class="grid2"><table><tr><th>Domaine</th><th>Fiches sûres</th><th>Meilleur tour</th></tr>${CULTURE.map((d) => `<tr><td>${d.t}</td><td>${sheetSure("n", domainSheets(d.id))} / ${domainSheets(d.id).length}</td><td>${bestTour(d.id) ? Math.floor(bestTour(d.id) * 100) + " %" : "à faire"}</td></tr>`).join("")}</table></div></section>
  <section class="st"><h2>Ce que cela prouve</h2><p>Le tour d'un domaine demande chaque fiche, une fois : rien n'est oublié. L'examen tire ${CULTURE_EXAM} fiches au hasard dans les ${CULTURE.length} domaines. Réussi trois fois de suite, il ne doit plus rien à la chance.</p></section></div>`;
}
Object.assign(act, {
  cghome() {
    goTo("cours/cg");
  },
  cgtrain(k) {
    openCulture("entr", trainCulture(k));
  },
  cgtest() {
    openCulture("test", mixedCulture(CULTURE_TEST, false));
  },
  cgexam() {
    openCulture("examen", mixedCulture(CULTURE_EXAM, true));
  },
  cgreview() {
    if (cultureDue().length) openCulture("revision", reviewCulture());
  },
  /* Un autre tour est commencé : il faut un second appui pour l'effacer. */
  cgtour(z, b) {
    const t = cultureTour();
    if (t?.z === z) return openCultureTour();
    if (t && b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = `Effacer le tour « ${domainName(t.z)} » ?`;
      return;
    }
    startCultureTour(z);
  },
  cgtourgo() {
    if (cultureTour()) openCultureTour();
    else startCultureTour(nextTour());
  },
  cgtourstop(_, b) {
    if (b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Effacer ce tour ?";
      return;
    }
    save("pref", { ...S.pref.v, cgt: null });
    render();
  },
  cgmiss() {
    openCulture(
      "entr",
      KQ.tour.miss
        .map((id) => SHEET[id])
        .filter(Boolean)
        .map((f) => askSheet(f, "n", canType(f))),
    );
  },
  cgpick(i, button) {
    if (KQ.given !== null || (button && Date.now() - KQ.shownAt < DOUBLE_PICK_MS)) return;
    answerCulture(KQ.qs[KQ.n].choices[+i]);
  },
  cgok() {
    if (KQ.given !== null) return;
    const given = $("#cgw").value.trim();
    if (given) answerCulture(given);
  },
  cgskip() {
    if (KQ.given === null) answerCulture("");
  },
  cgnext() {
    if (KQ.given !== null) nextCulture();
  },
  cgagain() {
    openCulture(
      "entr",
      KQ.results.filter((r) => !r.right).map(({ q }) => ({ ...q, choices: q.choices && shuf(q.choices) })),
    );
  },
  cgquit() {
    KQ = null;
    goTo("cours/cg");
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.target.id !== "cgw") return;
  e.preventDefault();
  act.cgok();
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "cgfind") return;
  cultureSearch = e.target.value;
  $("#cgfound").innerHTML = foundV();
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "cgzone") return;
  save("pref", { ...S.pref.v, cgz: e.target.value });
  const y = scrollY;
  render();
  scrollTo(0, y);
});
