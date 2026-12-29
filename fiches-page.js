/* Fiches à apprendre, 2e partie : page d'un livre, séries, tour d'un domaine, examen, recherche et preuves.
   « b » est toujours un livre de fiches (fiches-lecture.js). Série en cours : KQ = { b, mode, qs, n, ok, given, results }.
   Une question : { f: code de la fiche, k: "n" (nom) | "d" (seconde question) | "", ask, good, choices, typed, why }.
   Suivi, avec le code du livre devant (cg, my) : S.pref.v.cgm = { univers: "0123…" }, un chiffre par fiche de la leçon,
   réussites de suite pour le nom ; cgd, pareil pour la seconde question ; cgz, domaine choisi ; cgt, tour commencé { z, l: codes, n, ok, miss }.
   Journal : cgq = entraînement, cgr = révision, cge = test, cgx = examen, cgt = tour d'un domaine, cgqu… = défis. */
const SHEET_BOOKS = {}; // livres ouverts, par code
const ALL_DOMAINS = "tout",
  SHEET_STORE = { n: "m", d: "d" }, // fin de la clé dans les préférences
  SHEET_SURE = 3, // réussites de suite, la dernière en écrivant le nom quand il est court
  SHEET_SERIES = 15,
  SHEET_REVIEW = 3, // leçons par série de révision
  SHEET_TEST = 40,
  SHEET_EXAM = 100,
  EXAM_SECOND = 0.25, // part de secondes questions dans le test et l'examen
  EXAM_GOAL = 90,
  TOUR_PASS = 0.9,
  FOUND_MAX = 40; // fiches montrées par recherche
const SHEET_LOGS = { entr: "q", revision: "r", test: "e", examen: "x" };
const SILENT_SHEETS = ["test", "examen"]; // la correction vient à la fin
let KQ = null,
  sheetSearch = "";
const sheetPref = (b, key) => S.pref.v[b.id + key];
const savePref = (b, key, v) => save("pref", { ...S.pref.v, [b.id + key]: v });
const sheetsKnownIn = (b) => b.entries.filter((x) => lessonUnit(x.key));
const sheetsDueIn = (b) => sheetsKnownIn(b).filter((x) => lessonUnit(x.key)[1] <= today());
const sheetZone = (b) =>
  b.domains.some((d) => d.id === sheetPref(b, "z")) ? sheetPref(b, "z") : ALL_DOMAINS;
const domainSheets = (b, z = sheetZone(b)) => b.sheets.filter((f) => z === ALL_DOMAINS || f.dom.id === z);
const sheetRank = (f) => +f.id.split(":")[1];
const sheetStreak = (f, k) => +(sheetPref(f.book, SHEET_STORE[k])?.[f.les.id]?.[sheetRank(f)] || 0);
const sheetSure = (k, list) => list.filter((f) => sheetStreak(f, k) >= SHEET_SURE).length;
const sheetLearned = (f) => !!lessonUnit(`${f.book.id}.${f.les.id}`);
const secondOf = (b) => SECOND[b.second];
const secondSheets = (b, list = b.sheets) => list.filter(secondOf(b).has);
const sheetLogs = (b, key) => S.log.filter((e) => !e.x && e.d === b.id + key);

/* ---------- questions ---------- */
function askSheet(f, k, typed) {
  const second = secondOf(f.book),
    byName = k === "n",
    good = byName ? f.n : second.good(f);
  return {
    f: f.id,
    k,
    typed,
    hint: typed && f.k !== "P" ? `Commence par « ${capital(f.n)[0]} »` : "",
    ask: byName ? nameAsk(f) : second.ask(f),
    good,
    choices: typed ? null : shuf([good, ...shuf(byName ? nameLures(f) : second.lures(f)).slice(0, 3)]),
    why: sheetWhy(f),
  };
}
/* Les moins sûres d'abord ; les fiches des leçons acquises passent avant les autres. */
function trainSheets(b, k, n = SHEET_SERIES) {
  const zone = domainSheets(b),
    list = shuf(k === "d" ? secondSheets(b, zone) : zone).sort(
      (x, y) =>
        (sheetStreak(x, k) >= SHEET_SURE) - (sheetStreak(y, k) >= SHEET_SURE) ||
        sheetLearned(y) - sheetLearned(x) ||
        sheetStreak(x, k) - sheetStreak(y, k),
    );
  return shuf(list.slice(0, n)).map((f) =>
    askSheet(f, k, k === "n" && canType(f) && sheetStreak(f, k) >= SHEET_SURE - 1),
  );
}
/* Chaque domaine à son tour, pour qu'aucun ne manque. À l'examen, les noms courts s'écrivent. */
function mixedSheets(b, total, exam) {
  const seconds = Math.round(total * EXAM_SECOND),
    piles = shuf(b.domains).map((d) => shuf(domainSheets(b, d.id))),
    out = [];
  for (let i = 0; out.length < total; i++) {
    const asksSecond = out.length < seconds,
      pile = piles[i % piles.length],
      at = pile.findIndex((f) => !asksSecond || secondOf(b).has(f));
    if (at < 0) continue;
    const [f] = pile.splice(at, 1);
    out.push(askSheet(f, asksSecond ? "d" : "n", exam && !asksSecond && canType(f)));
  }
  return shuf(out);
}
function reviewSheets(b) {
  const fromSheet = (f) => askSheet(f, "n", canType(f) && sheetStreak(f, "n") > 0),
    fromItem = (q) => ({ ...q, f: "", k: "", choices: shuf([q.good, ...q.bad]) });
  return sheetsDueIn(b)
    .slice(0, SHEET_REVIEW)
    .flatMap((x) =>
      shuf(x.l.list || x.l.items)
        .slice(0, 5)
        .map((q) => ({ ...(x.l.list ? fromSheet(q) : fromItem(q)), key: x.key })),
    );
}

/* ---------- série ---------- */
function openSheets(b, mode, qs) {
  KQ = { b, mode, qs, n: 0, ok: 0, given: null, results: [], shownAt: Date.now() };
  LE = null;
  goTo(`cours/${b.id}-serie`);
  showSheets();
}
function showSheets() {
  render();
  scrollTo(0, 0);
  $("#shw")?.focus({ preventScroll: true });
}
function markSheet(q, right) {
  const f = KQ.b.byId[q.f];
  if (!f) return;
  const old = sheetStreak(f, q.k),
    byHand = q.k === "n" && canType(f),
    top = byHand && !q.typed ? Math.max(old, SHEET_SURE - 1) : SHEET_SURE,
    now = !right ? 0 : q.typed ? SHEET_SURE : Math.min(old + 1, top);
  if (now === old) return;
  const store = SHEET_STORE[q.k],
    kept = sheetPref(f.book, store),
    all = [...(kept?.[f.les.id] || "").padEnd(f.les.list.length, "0")];
  all[sheetRank(f)] = now;
  savePref(f.book, store, { ...kept, [f.les.id]: all.join("") });
}
const sheetRight = (q, given) => (q.choices ? given === q.good : sheetSame(given, KQ.b.byId[q.f]));
function answerSheet(given) {
  const q = KQ.qs[KQ.n],
    right = sheetRight(q, given);
  Object.assign(KQ, { given, right });
  KQ.ok += +right;
  KQ.results.push({ q, right, given });
  markSheet(q, right);
  if (KQ.mode === "tour") saveSheetTour(q, right);
  if (SILENT_SHEETS.includes(KQ.mode)) return nextSheet();
  render();
  $('[data-a="shnext"]')?.focus({ preventScroll: true });
}
function nextSheet() {
  Object.assign(KQ, { n: KQ.n + 1, given: null, shownAt: Date.now() });
  if (KQ.n >= KQ.qs.length) finishSheets();
  showSheets();
}
function finishSheets() {
  const { b, mode, ok, qs, results } = KQ;
  if (mode === "tour") return finishSheetTour();
  logPractice(b.id + SHEET_LOGS[mode], ok, qs.length);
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
const tourOf = (b) => sheetPref(b, "t");
const domainName = (b, z) => b.domains.find((d) => d.id === z)?.t || "Tout";
function saveSheetTour(q, right) {
  const t = tourOf(KQ.b);
  savePref(KQ.b, "t", { ...t, n: t.n + 1, ok: t.ok + right, miss: right ? t.miss : [...t.miss, q.f] });
}
const askSheets = (b, ids) =>
  ids
    .map((id) => b.byId[id])
    .filter(Boolean)
    .map((f) => askSheet(f, "n", canType(f)));
function openSheetTour(b) {
  const { l, n } = tourOf(b);
  openSheets(b, "tour", askSheets(b, l.slice(n)));
}
function startSheetTour(b, z) {
  savePref(b, "t", { z, l: shuf(domainSheets(b, z)).map((f) => f.id), n: 0, ok: 0, miss: [] });
  openSheetTour(b);
}
function finishSheetTour() {
  const t = tourOf(KQ.b);
  logEntry({ d: KQ.b.id + "t", s: t.ok, n: t.l.length, t: 0, l: 0, z: t.z });
  KQ.tour = t;
  savePref(KQ.b, "t", null);
}
const bestTour = (b, z) =>
  Math.max(
    0,
    ...sheetLogs(b, "t")
      .filter((e) => e.z === z)
      .map((e) => e.s / e.n),
  );
const wonDomains = (b) => b.domains.filter((d) => bestTour(b, d.id) >= TOUR_PASS);
const learnedPart = (list) => list.filter(sheetLearned).length / list.length;
/* Le domaine à faire maintenant : pas encore réussi, et le plus avancé dans les leçons. */
const nextTour = (b) =>
  [...b.domains].sort(
    (x, y) =>
      (bestTour(b, x.id) >= TOUR_PASS) - (bestTour(b, y.id) >= TOUR_PASS) ||
      learnedPart(domainSheets(b, y.id)) - learnedPart(domainSheets(b, x.id)),
  )[0].id;

/* ---------- écrans de série ---------- */
const sheetLink = (f) =>
  f ? `<p><a href="#cours/${f.book.id}.${f.les.id}">Revoir la leçon « ${f.les.t} »</a></p>` : "";
function sheetSeriesV() {
  const { b, mode, qs, n, given, right } = KQ;
  if (n >= qs.length) return mode === "tour" ? sheetTourEndV() : sheetSeriesEndV();
  const q = qs[n],
    t = tourOf(b),
    [at, total] = mode === "tour" ? [t.n + (given === null ? 1 : 0), t.l.length] : [n + 1, qs.length];
  const form = q.choices
    ? `<div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="shpick:${i}">${esc(capital(c))}</button>`).join("")}</div>`
    : `<label class="free wide">Écris le nom<input type="text" id="shw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><p class="m">${q.hint ? `${q.hint}. ` : "Le nom de famille suffit. "}Les accents ne comptent pas.</p><div class="r"><button class="b p" data-a="shok">Valider</button><button class="b" data-a="shskip">Je ne sais pas</button></div>`;
  const reply = `<div role="status" class="st"><p><b>${right ? "Juste." : "Pas encore."}</b> Réponse : <b>${esc(capital(q.good))}</b>.</p>${q.why ? `<p>${esc(q.why)}</p>` : ""}${right ? "" : `<p>Tu as répondu : ${esc(given || "rien")}</p>${sheetLink(b.byId[q.f])}`}</div><div><button class="b p" data-a="shnext">${n + 1 === qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
  const note = SILENT_SHEETS.includes(mode)
    ? '<p class="m">Correction à la fin</p>'
    : mode === "tour"
      ? `<p class="m">Tour : ${domainName(b, t.z)}. ${plural(t.ok, "juste")}. Tu peux arrêter et reprendre.</p>`
      : "";
  return `<div class="bar"><b>${at} / ${total}</b><span class="tr"><i style="width:${((at - 1) / total) * 100}%"></i></span><button class="b" data-a="shquit">Arrêter</button></div>${note}<div class="box st"><div class="big calc ask">${esc(q.ask)}</div>${given === null ? form : reply}</div>`;
}
const sheetsMissed = (b, rows) =>
  rows.length
    ? `<section class="st"><h2>À revoir</h2><ol class="miss">${rows.map(({ q, given }) => `<li><p>${esc(q.ask)}</p><p><b>${esc(capital(q.good))}</b></p>${given === undefined ? "" : `<p class="m">Tu as répondu : ${esc(given || "rien")}.</p>`}${sheetLink(b.byId[q.f])}</li>`).join("")}</ol></section>`
    : "";
function sheetSeriesEndV() {
  const { b, mode, ok, qs, results } = KQ,
    missed = results.filter((r) => !r.right),
    byDomain = SILENT_SHEETS.includes(mode)
      ? `<table><tbody>${b.domains
          .map((d) => {
            const mine = results.filter((r) => b.byId[r.q.f].dom === d);
            return `<tr><td>${d.t}</td><td>${mine.filter((r) => r.right).length} / ${mine.length}</td></tr>`;
          })
          .join("")}</tbody></table>`
      : "",
    text = {
      entr: "Une fiche est sûre après trois réussites de suite. La dernière fois, tu écris le nom s'il est court.",
      revision: "Les leçons réussies reviennent plus tard, les autres reviennent vite.",
      test: "Commence par le domaine le plus bas. Refais ce test chaque mois.",
      examen:
        ok >= EXAM_GOAL
          ? "Examen réussi. Il en faut trois de suite pour la preuve."
          : `Il faut ${EXAM_GOAL} sur ${SHEET_EXAM}. Travaille d'abord les domaines les plus bas.`,
    }[mode];
  return `<div class="box st"><h1>${ok === qs.length ? "Sans faute" : "Terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>${byDomain}<div class="r">${missed.length ? '<button class="b p" data-a="shagain">Refaire mes erreurs</button>' : ""}<button class="b ${missed.length ? "" : "p"}" data-a="shquit">Terminer</button></div></div>${sheetsMissed(b, missed)}`;
}
function sheetTourEndV() {
  const { b } = KQ,
    { z, ok, l, miss } = KQ.tour,
    list = miss.map((id) => b.byId[id]).filter(Boolean);
  return `<div class="box st"><h1>${ok === l.length ? "Tour parfait" : "Tour terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${l.length}</span></div><p>${domainName(b, z)}. ${ok / l.length >= TOUR_PASS ? "Domaine réussi." : `Il faut ${Math.ceil(TOUR_PASS * l.length)} sur ${l.length} pour réussir ce domaine.`}</p><div class="r">${list.length ? '<button class="b p" data-a="shmiss">Refaire les fiches ratées</button>' : ""}<button class="b ${list.length ? "" : "p"}" data-a="shquit">Terminer</button></div></div>${sheetsMissed(
    b,
    list.map((f) => ({ q: askSheet(f, "n", true) })),
  )}`;
}

/* ---------- pages ---------- */
const bookOf = (s) => SHEET_BOOKS[/^([a-z]+)(-|$)/.exec(s)?.[1]];
function sheetsRoute(v, s) {
  if (v !== "cours" || !KQ || s !== KQ.b.id + "-serie") KQ = null;
}
function sheetsV(b) {
  const page = sub().split("-")[1];
  if (page === "serie" && KQ) return `<div class="st lesson">${sheetSeriesV()}</div>`;
  if (page === "jeu" && FJ) return figGameV();
  return ({ prog: sheetPlansV, dico: sheetSearchV, objectif: sheetGoalV }[page] || sheetHomeV)(b);
}
const sheetTile = (b) => {
  const sure = sheetSure("n", b.sheets);
  return tile({
    go: "#cours/" + b.id,
    c: famColor(b.id),
    glyph: b.glyph,
    t: b.t,
    d: `${sure} sur ${b.sheets.length} fiches sûres`,
    bar: sure / b.sheets.length,
  });
};
const sheetZoneV = (b) =>
  `<label class="free wide">Domaine<select id="shzone" data-book="${b.id}">${[[ALL_DOMAINS, "Tous les domaines"], ...b.domains.map((d) => [d.id, d.t])].map(([id, t]) => `<option value="${id}" ${id === sheetZone(b) ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
const sheetRow = (x) => {
  const state = lessonState(x.key),
    done = state && state !== "À revoir";
  return `<li><a href="#cours/${x.key}" class="${done ? "ok" : ""}"><i class="num">${done ? "✓" : x.l.story ? "☰" : x.l.list?.length || "★"}</i><span>${x.l.t}</span><small>${state}</small></a></li>`;
};
function domainV(b, d) {
  const mine = b.entries.filter((x) => x.l.dom === d),
    list = domainSheets(b, d.id),
    best = bestTour(b, d.id);
  return `<details class="stage"><summary>${d.t}<small>${list.length} fiches, ${sheetSure("n", list)} sûres${best ? `, meilleur tour : ${Math.floor(best * 100)} %` : ""}</small></summary><ol class="less">${mine.map(sheetRow).join("")}</ol><div><button class="b" data-a="shtour:${b.id}-${d.id}">Faire le tour de ce domaine</button></div></details>`;
}
function sheetTodayV(b, p) {
  const next = entryOrder(b).find((x) => !lessonUnit(x.key));
  return p
    ? `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${sheetPlanState(b, p)}</p><div class="tasks" style="--c:${colorOf("cours")}">${taskButtons(sheetTasks(b, p))}</div><div><a class="b" href="#cours/${b.id}-prog">Mon programme et mon calendrier</a></div></section>`
    : `<section class="st"><h2>Mon programme</h2><p>Trois ans, deux ans ou un an : tu choisis.</p><div class="r"><a class="b p big1" href="#cours/${b.id}-prog">Choisir mon programme</a>${next ? `<a class="b" href="#cours/${next.key}">Leçon suivante</a>` : ""}</div></section>`;
}
function sheetTrainV(b) {
  const zone = domainSheets(b),
    seconds = secondSheets(b, zone),
    due = sheetsDueIn(b).length,
    row = (k, list, words) =>
      tile({
        go: `shtrain:${b.id}-${k}`,
        glyph: words.glyph,
        t: words.t,
        d: `${sheetSure(k, list)} sûres sur ${list.length}`,
        bar: sheetSure(k, list) / list.length,
      });
  return `<section class="st"><h2>M'entraîner</h2>${sheetZoneV(b)}<div class="menu">${row("n", zone, { glyph: "?", t: b.firstName })}${seconds.length ? row("d", seconds, b.secondName) : ""}${due ? tile({ go: "shreview:" + b.id, glyph: "↻", t: "Réviser", d: `${plural(due, "leçon")} à revoir.` }) : ""}${tile({ go: `#cours/${b.id}-dico`, glyph: "A–Z", t: "Chercher une fiche", d: b.searchHint })}</div></section>`;
}
const sheetGamesV = (b) =>
  `<section class="st"><h2>Défis d'une minute</h2><p>Mémorise, puis remets chaque étiquette à sa place.</p><div class="menu">${Object.entries(
    b.games,
  )
    .map(([k, d]) => {
      const lv = figGameLevel(k, b.id),
        best = figGameBest(k, b.id);
      return tile({
        go: `#seance/${b.id}-${k}`,
        glyph: d.glyph,
        t: d.n,
        d: `Niveau ${Math.min(10, lv + 1)}${best ? `. Record : ${best.s} sur ${best.n}` : ""}`,
        bar: lv / 10,
      });
    })
    .join("")}</div></section>`;
function sheetHomeV(b) {
  const test = sheetLogs(b, "e").at(-1),
    t = tourOf(b),
    goals = sheetGoals(b),
    won = goals.filter((x) => x.now >= x.to).length;
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", b.t, `${plural(sheetSure("n", b.sheets), "fiche sûre", "fiches sûres")} sur ${b.sheets.length}`)}
  ${memoBox(b.id)}
  ${sheetTodayV(b, sheetPlan(b))}${sheetTrainV(b)}
  ${turboBox(b.id)}
  ${t ? `<section class="st"><h2>Tour commencé</h2><p>${domainName(b, t.z)} : ${t.n} sur ${t.l.length}.</p><div class="r"><button class="b p" data-a="shtourgo:${b.id}">Reprendre mon tour</button><button class="b" data-a="shtourstop:${b.id}">Abandonner ce tour</button></div></section>` : ""}
  ${sheetGamesV(b)}
  <section class="st"><h2>Mon niveau</h2><p>${test ? `Dernier test : <b>${test.s} sur ${test.n}</b>, le ${frDate(Math.floor(test.h / 864e5))}.` : `${SHEET_TEST} questions sur les ${b.domains.length} domaines. Fais-le avant de commencer.`}</p><div class="r"><button class="b ${test ? "" : "p"}" data-a="shtest:${b.id}">${test ? "Refaire le test" : "Tester mon niveau"}</button><button class="b" data-a="shexam:${b.id}">Examen de ${SHEET_EXAM} questions</button><a class="b" href="#cours/${b.id}-objectif">Mes preuves : ${won} sur ${goals.length}</a></div></section>
  <section class="st"><h2>Les ${b.domains.length} domaines</h2><ol class="less">${sheetRow(b.entries[0])}</ol>${b.domains.map((d) => domainV(b, d)).join("")}<p class="m">${b.about}</p></section></div>`;
}
/* Recherche : seules les fiches trouvées sont dessinées. */
function findSheets(b) {
  const words = sheetSearch.split(/\s+/).map(norm).filter(Boolean);
  if (!words.length) return [];
  const found = b.sheets.filter((f) => {
    f.find ??= norm([f.names.join(" "), f.clue, f.date, f.more, f.les.story?.t].join(" "));
    return words.every((w) => f.find.includes(w));
  });
  const first = (f) => f.names.some((n) => norm(n).includes(words[0]));
  return found.sort((x, y) => first(y) - first(x));
}
function foundV(b) {
  const list = findSheets(b),
    more = list.length > FOUND_MAX ? `, les ${FOUND_MAX} premières` : "",
    count = list.length ? plural(list.length, "fiche") + more : "Rien trouvé. Essaie un mot plus court.";
  return `<p class="m" role="status">${sheetSearch.trim() ? count : "Écris au moins un mot."}</p>${list
    .slice(0, FOUND_MAX)
    .map((f) => sheetCard(f) + sheetLink(f))
    .join("")}`;
}
const sheetSearchV = (b) =>
  `<div class="st">${back("cours/" + b.id, b.t)}${pageHead("cours", "Chercher une fiche", `${b.sheets.length} fiches`)}<label class="free wide">${b.searchHint.replace(".", "")}<input type="text" id="shfind" data-book="${b.id}" value="${esc(sheetSearch)}" placeholder="${b.searchFor}" autocomplete="off"></label><div class="st" id="shfound">${foundV(b)}</div></div>`;

/* ---------- objectif ---------- */
const examStreak = (b) => {
  const list = sheetLogs(b, "x")
      .filter((e) => e.n === SHEET_EXAM)
      .reverse(),
    stop = list.findIndex((e) => e.s < EXAM_GOAL);
  return Math.min(STREAK, stop < 0 ? list.length : stop);
};
function sheetGoals(b) {
  const known = sheetsKnownIn(b),
    games = Object.keys(b.games),
    home = "#cours/" + b.id,
    goal = (t, d, now, to, go) => ({ t, d, now, to, go });
  return [
    goal("Leçons acquises", "Huit réponses justes sur dix.", known.length, b.entries.length, home),
    goal(
      "Leçons maîtrisées",
      "Encore réussies après 1, 7 et 30 jours.",
      known.filter((x) => lessonUnit(x.key)[0] >= MASTERED).length,
      b.entries.length,
      home,
    ),
    goal(
      "Fiches sûres",
      "Trois réussites de suite, nom écrit s'il est court.",
      sheetSure("n", b.sheets),
      b.sheets.length,
      `shtrain:${b.id}-n`,
    ),
    goal(
      b.secondName.goal,
      "Trois réussites de suite.",
      sheetSure("d", b.sheets),
      secondSheets(b).length,
      `shtrain:${b.id}-d`,
    ),
    goal(
      "Tours des domaines",
      "Toutes les fiches du domaine, 90 % justes.",
      wonDomains(b).length,
      b.domains.length,
      "shtourgo:" + b.id,
    ),
    goal(
      "Grand examen",
      `${EXAM_GOAL} sur ${SHEET_EXAM}, trois fois de suite.`,
      examStreak(b),
      STREAK,
      "shexam:" + b.id,
    ),
    goal(
      "Défis d'une minute",
      `Niveau ${GOAL_LEVEL} dans les ${games.length} défis.`,
      games.filter((k) => figGameLevel(k, b.id) >= GOAL_LEVEL).length,
      games.length,
      home,
    ),
  ];
}
function sheetGoalV(b) {
  const goals = sheetGoals(b),
    won = goals.filter((x) => x.now >= x.to).length,
    row = (d) => {
      const list = domainSheets(b, d.id),
        best = bestTour(b, d.id);
      return `<tr><td>${d.t}</td><td>${sheetSure("n", list)} / ${list.length}</td><td>${best ? Math.floor(best * 100) + " %" : "à faire"}</td></tr>`;
    };
  return `<div class="st" style="gap:44px">${back("cours/" + b.id, b.t)}${pageHead("cours", "Mes preuves", `${plural(won, "preuve")} sur ${goals.length}`)}
  <section class="st"><h2>Les sept preuves</h2><p>${won === goals.length ? "<b>Les sept sont réunies.</b> Garde-les avec les révisions." : "Chacune se mesure toute seule, à partir de tes résultats."}</p><div class="menu">${goals.map((x) => tile({ go: x.go, glyph: x.now >= x.to ? "✓" : `${Math.floor((x.now / x.to) * 100)}%`, t: x.t, d: `${x.d} ${x.now} sur ${x.to}.`, bar: x.now / x.to })).join("")}</div></section>
  <section class="st"><h2>Par domaine</h2><div class="grid2"><table><tr><th>Domaine</th><th>Fiches sûres</th><th>Meilleur tour</th></tr>${b.domains.map(row).join("")}</table></div></section>
  <section class="st"><h2>Ce que cela prouve</h2><p>Le tour d'un domaine demande chaque fiche, une fois : rien n'est oublié. L'examen tire ${SHEET_EXAM} fiches au hasard dans les ${b.domains.length} domaines. Réussi trois fois de suite, il ne doit plus rien à la chance.</p></section></div>`;
}
/* Une action reçoit « livre » ou « livre-détail ». */
const bookAnd = (x) => {
  const [id, detail] = x.split("-");
  return [SHEET_BOOKS[id], detail];
};
/* Vrai au second appui ; au premier, le bouton pose la question. */
function pressedTwice(button, question) {
  if (!button || button.dataset.c) return true;
  button.dataset.c = 1;
  button.textContent = question;
  return false;
}
Object.assign(act, {
  shhome(id) {
    goTo("cours/" + id);
  },
  shtrain(x) {
    const [b, k] = bookAnd(x);
    openSheets(b, "entr", trainSheets(b, k));
  },
  shtest(id) {
    openSheets(SHEET_BOOKS[id], "test", mixedSheets(SHEET_BOOKS[id], SHEET_TEST, false));
  },
  shexam(id) {
    openSheets(SHEET_BOOKS[id], "examen", mixedSheets(SHEET_BOOKS[id], SHEET_EXAM, true));
  },
  shreview(id) {
    const b = SHEET_BOOKS[id];
    if (sheetsDueIn(b).length) openSheets(b, "revision", reviewSheets(b));
  },
  /* Un autre tour est commencé : il faut un second appui pour l'effacer. */
  shtour(x, button) {
    const [b, z] = bookAnd(x),
      t = tourOf(b);
    if (t?.z === z) return openSheetTour(b);
    if (!t || pressedTwice(button, `Effacer le tour « ${domainName(b, t.z)} » ?`)) startSheetTour(b, z);
  },
  shtourgo(id) {
    const b = SHEET_BOOKS[id];
    if (tourOf(b)) openSheetTour(b);
    else startSheetTour(b, nextTour(b));
  },
  shtourstop(id, button) {
    if (!pressedTwice(button, "Effacer ce tour ?")) return;
    savePref(SHEET_BOOKS[id], "t", null);
    render();
  },
  shmiss() {
    openSheets(KQ.b, "entr", askSheets(KQ.b, KQ.tour.miss));
  },
  shpick(i, button) {
    if (KQ.given !== null || (button && Date.now() - KQ.shownAt < DOUBLE_PICK_MS)) return;
    answerSheet(KQ.qs[KQ.n].choices[+i]);
  },
  shok() {
    if (KQ.given !== null) return;
    const given = $("#shw").value.trim();
    if (given) answerSheet(given);
  },
  shskip() {
    if (KQ.given === null) answerSheet("");
  },
  shnext() {
    if (KQ.given !== null) nextSheet();
  },
  shagain() {
    openSheets(
      KQ.b,
      "entr",
      KQ.results.filter((r) => !r.right).map(({ q }) => ({ ...q, choices: q.choices && shuf(q.choices) })),
    );
  },
  shquit() {
    goTo("cours/" + KQ.b.id);
    KQ = null;
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.target.id !== "shw") return;
  e.preventDefault();
  act.shok();
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "shfind") return;
  sheetSearch = e.target.value;
  $("#shfound").innerHTML = foundV(SHEET_BOOKS[e.target.dataset.book]);
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "shzone") return;
  savePref(SHEET_BOOKS[e.target.dataset.book], "z", e.target.value);
  const y = scrollY;
  render();
  scrollTo(0, y);
});
