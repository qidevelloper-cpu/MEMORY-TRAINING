/* Pays du monde, 3e partie : page, séries, tour du monde, atlas et preuves.
   Série en cours : WQ = { mode, qs, n, ok, given, results }. Une question :
   { c: code, k: "cap" | "flag" | "area" | "pop" | "", ask, flag, good, choices, typed, why }.
   Suivi par pays : S.pref.v.pmm = { CI: "3210" } : réussites de suite pour capitale, drapeau, superficie, population.
   S.pref.v.pmz : zone choisie. S.pref.v.pmt : tour du monde commencé { z, l: codes, n, ok, miss }.
   Journal : pmq = entraînement, pmc = comparer, pmr = révision, pme = test, pmt = tour, pmdr… = défis. */
const worldLessons = allLessons.filter((x) => x.c.g === "pm");
const WORLD = "Monde",
  WORLD_KINDS = ["cap", "flag", "area", "pop"],
  KIND_NAMES = { cap: "Capitales", flag: "Drapeaux", area: "Superficies", pop: "Populations" },
  WORLD_SURE = 3, // réussites de suite ; pour la capitale et le drapeau, la dernière en écrivant le nom
  WORLD_SERIES = 15,
  WORLD_TEST = { cap: 12, flag: 12, area: 8, pop: 8 },
  TOUR_GOAL = 187, // sur 197, trois fois de suite
  WORLD_REVIEW = 3;
const WORLD_LOGS = { entr: "pmq", comparer: "pmc", revision: "pmr", test: "pme" };
let WQ = null,
  worldSearch = "",
  worldSort = "nom";
const worldKnown = () => worldLessons.filter((x) => lessonUnit(x.key));
const worldDue = () => worldKnown().filter((x) => lessonUnit(x.key)[1] <= today());
const worldZone = () => (CONTINENTS.includes(S.pref.v.pmz) ? S.pref.v.pmz : WORLD);
const inZone = (z = worldZone()) => STATES.filter((x) => z === WORLD || x.cont === z);
const worldStreak = (c, k) => +(S.pref.v.pmm?.[c]?.[WORLD_KINDS.indexOf(k)] || 0);
const sureCount = (k, list = STATES) => list.filter((x) => worldStreak(x.c, k) >= WORLD_SURE).length;
const learned = (x) => !!lessonUnit("pm." + x.reg);

/* ---------- questions ---------- */
function askWorld(x, k, typed) {
  const base = { c: x.c, k, typed };
  if (k === "cap")
    return {
      ...base,
      ask: `Capitale ${countryOf(x)} ?`,
      good: x.cap,
      choices: typed
        ? null
        : shuf([
            x.cap,
            ...shuf(countryLures(x).slice(0, 8))
              .slice(0, 3)
              .map((o) => o.cap),
          ]),
      why: plainTip(x),
    };
  if (k === "flag")
    return {
      ...base,
      ask: "À qui est ce drapeau ?",
      flag: x.c,
      hint: LOOKALIKE[x.c] ? `Commence par « ${x.n[0]} »` : "",
      good: x.n,
      choices: typed
        ? null
        : shuf([
            x.n,
            ...shuf(countryLures(x, { flag: true }).slice(0, 10))
              .slice(0, 3)
              .map((o) => o.n),
          ]),
      why: `Capitale : ${x.cap}.`,
    };
  const q = asksNumber(x, k === "area");
  return { ...base, typed: false, ask: q.ask, good: q.good, choices: shuf([q.good, ...q.bad]), why: "" };
}
/* Les moins sûrs d'abord ; les pays des leçons acquises passent avant les autres. */
function trainWorld(k, n = WORLD_SERIES) {
  const list = shuf(inZone()).sort(
    (a, b) =>
      (worldStreak(a.c, k) >= WORLD_SURE) - (worldStreak(b.c, k) >= WORLD_SURE) ||
      learned(b) - learned(a) ||
      worldStreak(a.c, k) - worldStreak(b.c, k),
  );
  return shuf(list.slice(0, n)).map((x) => askWorld(x, k, worldStreak(x.c, k) >= WORLD_SURE - 1));
}
const testWorld = () => {
  const list = shuf(STATES);
  return shuf(WORLD_KINDS.flatMap((k) => list.splice(0, WORLD_TEST[k]).map((x) => askWorld(x, k, false))));
};
/* Deux pays, une question : lequel est le plus grand, ou le plus peuplé ? */
function compareWorld(n = WORLD_SERIES) {
  const list = inZone(),
    out = [];
  while (out.length < n) {
    const [a, b] = shuf(list),
      area = out.length % 2 === 0,
      value = area ? areaOf : peopleOf,
      text = area ? (c) => areaText(c) : peopleText,
      [big, small] = value(a.c) > value(b.c) ? [a, b] : [b, a];
    if (value(big.c) / value(small.c) < 1.15) continue; // trop proches : une année changerait la réponse
    out.push({
      c: "",
      k: "",
      ask: area ? "Lequel est le plus grand ?" : "Lequel est le plus peuplé ?",
      good: big.n,
      choices: shuf([big.n, small.n]),
      why: `${big.n} : ${text(big.c)}. ${small.n} : ${text(small.c)}.`,
    });
  }
  return out;
}
const reviewWorld = () =>
  worldDue()
    .slice(0, WORLD_REVIEW)
    .flatMap((x) =>
      shuf(x.l.items)
        .slice(0, 5)
        .map((q) => ({
          ...q,
          key: x.key,
          c: q.place || q.flag || "",
          k: q.place ? "cap" : q.flag ? "flag" : "",
          typed: !q.bad.length,
          choices: q.bad.length ? shuf([q.good, ...q.bad]) : null,
        })),
    );

/* ---------- série ---------- */
function openWorld(mode, qs) {
  WQ = { mode, qs, n: 0, ok: 0, given: null, results: [], shownAt: Date.now() };
  LE = null;
  goTo("cours/pm-serie");
  render();
  scrollTo(0, 0);
  $("#pmw")?.focus({ preventScroll: true });
}
function markWorld(q, right) {
  if (!q.k || !COUNTRY[q.c] || COUNTRY[q.c].cont === "Territoires") return;
  const old = worldStreak(q.c, q.k),
    byHand = q.k === "cap" || q.k === "flag",
    top = byHand && !q.typed ? Math.max(old, WORLD_SURE - 1) : WORLD_SURE,
    now = !right ? 0 : byHand && q.typed ? WORLD_SURE : Math.min(old + 1, top);
  if (now === old) return;
  const all = [...(S.pref.v.pmm?.[q.c] || "0000")];
  all[WORLD_KINDS.indexOf(q.k)] = now;
  save("pref", { ...S.pref.v, pmm: { ...S.pref.v.pmm, [q.c]: all.join("") } });
}
const worldRight = (q, given) => {
  if (q.choices) return given === q.good;
  if (!q.c) return frSame(given, q.good, q.also);
  return q.k === "flag" ? countrySame(given, COUNTRY[q.c]) : capitalSame(given, COUNTRY[q.c]);
};
function answerWorld(given) {
  const q = WQ.qs[WQ.n],
    right = worldRight(q, given);
  Object.assign(WQ, { given, right });
  WQ.ok += +right;
  WQ.results.push({ q, right, given });
  markWorld(q, right);
  if (WQ.mode === "tour") saveTour(q, right);
  if (WQ.mode === "test") return nextWorld();
  render();
  $('[data-a="pmnext"]')?.focus({ preventScroll: true });
}
function nextWorld() {
  WQ.n++;
  WQ.given = null;
  WQ.shownAt = Date.now();
  if (WQ.n >= WQ.qs.length) finishWorld();
  render();
  scrollTo(0, 0);
  $("#pmw")?.focus({ preventScroll: true });
}
function finishWorld() {
  const { mode, ok, qs, results } = WQ;
  if (mode === "tour") return finishTour();
  logPractice(WORLD_LOGS[mode], ok, qs.length);
  if (mode !== "revision") return;
  for (const key of new Set(qs.map((q) => q.key))) {
    const mine = results.filter((r) => r.q.key === key),
      ratio = mine.filter((r) => r.right).length / mine.length,
      old = lessonUnit(key);
    setUnit("cours", key, [...graded(old, ratio === 1 ? 2 : ratio >= QUIZ_HALF ? 1 : 0), old[3] || 0]);
  }
}

/* ---------- tour du monde ---------- */
/* Toutes les capitales de la zone, une fois chacune, à écrire. On peut s'arrêter et reprendre. */
const tourNow = () => S.pref.v.pmt;
function saveTour(q, right) {
  const t = tourNow();
  save("pref", {
    ...S.pref.v,
    pmt: { ...t, n: t.n + 1, ok: t.ok + right, miss: right ? t.miss : [...t.miss, q.c] },
  });
}
function openTour() {
  const { l, n } = tourNow(),
    left = l.slice(n).filter((c) => COUNTRY[c]);
  openWorld(
    "tour",
    left.map((c) => askWorld(COUNTRY[c], "cap", true)),
  );
}
function finishTour() {
  const t = tourNow();
  logEntry({ d: "pmt", s: t.ok, n: t.l.length, t: 0, l: 0, z: t.z });
  WQ.tour = t;
  save("pref", { ...S.pref.v, pmt: null });
}
const tours = (z) => S.log.filter((e) => !e.x && e.d === "pmt" && e.z === z);
const tourStreak = () => {
  const list = tours(WORLD).reverse(),
    stop = list.findIndex((e) => e.s < TOUR_GOAL);
  return Math.min(STREAK, stop < 0 ? list.length : stop);
};

/* ---------- écrans de série ---------- */
const worldLink = (c) =>
  COUNTRY[c]
    ? `<p><a href="#cours/pm.${COUNTRY[c].reg}">Revoir la fiche ${countryOf(COUNTRY[c])}</a></p>`
    : "";
function worldSeriesV() {
  const { mode, qs, n, given, right } = WQ;
  if (n >= qs.length) return mode === "tour" ? worldTourEndV() : worldSeriesEndV();
  const q = qs[n],
    t = tourNow(),
    [at, total] = mode === "tour" ? [t.n + (given === null ? 1 : 0), t.l.length] : [n + 1, qs.length];
  const form = q.choices
    ? `<div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="pmpick:${i}">${esc(c)}</button>`).join("")}</div>`
    : `<label class="free wide">${q.k === "flag" ? "Écris le pays" : "Écris la réponse"}<input type="text" id="pmw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><p class="m">${q.hint ? `${q.hint}. ` : ""}Les accents ne comptent pas.</p><div class="r"><button class="b p" data-a="pmok">Valider</button><button class="b" data-a="pmskip">Je ne sais pas</button></div>`;
  const x = COUNTRY[q.c],
    reply = `<div role="status" class="st"><p><b>${right ? "Juste." : "Pas encore."}</b> Réponse : <b>${esc(q.good)}</b>.</p>${q.why ? `<p class="${q.k === "cap" ? "lieu" : ""}">${q.k === "cap" ? "<b>Astuce.</b> " : ""}${esc(q.why)}</p>` : ""}${x?.note && q.k === "cap" ? `<p class="m">${x.note}</p>` : ""}${right ? "" : `<p>Tu as répondu : ${esc(given || "rien")}</p>${worldLink(q.c)}`}</div><div><button class="b p" data-a="pmnext">${n + 1 === qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
  return `<div class="bar"><b>${at} / ${total}</b><span class="tr"><i style="width:${((at - 1) / total) * 100}%"></i></span><button class="b" data-a="pmquit">Arrêter</button></div>${mode === "test" ? '<p class="m">Correction à la fin</p>' : mode === "tour" ? `<p class="m">Tour : ${t.z}. ${plural(t.ok, "juste")}. Tu peux arrêter et reprendre.</p>` : ""}<div class="box st">${q.flag ? flagV(q.flag, "big") : q.k === "cap" && given !== null ? flagV(q.c, "big") : ""}<div class="big calc ask">${esc(q.ask)}</div>${given === null ? form : reply}</div>`;
}
const missedList = (missed) =>
  missed.length
    ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ q, given }) => `<li>${q.flag ? flagV(q.flag) : ""}<p>${esc(q.ask)}</p><p><b>${esc(q.good)}</b></p><p class="m">Tu as répondu : ${esc(given || "rien")}. ${esc(q.why || "")}</p></li>`).join("")}</ol></section>`
    : "";
function worldSeriesEndV() {
  const { mode, ok, qs, results } = WQ,
    missed = results.filter((r) => !r.right),
    byKind =
      mode === "test"
        ? `<table><tbody>${WORLD_KINDS.map((k) => {
            const mine = results.filter((r) => r.q.k === k);
            return `<tr><td>${KIND_NAMES[k]}</td><td>${mine.filter((r) => r.right).length} / ${mine.length}</td></tr>`;
          }).join("")}</tbody></table>`
        : "",
    text = {
      entr: "Une réponse est sûre après trois réussites de suite. Pour les capitales et les drapeaux, tu écris le nom la dernière fois.",
      comparer: "Compare toujours à un pays que tu connais bien.",
      revision: "Les leçons réussies reviennent plus tard, les autres reviennent vite.",
      test: "Commence par la ligne la plus basse. Refais ce test chaque mois.",
    }[mode];
  return `<div class="box st"><h1>${ok === qs.length ? "Sans faute" : "Terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>${byKind}<div class="r">${missed.length ? '<button class="b p" data-a="pmagain">Refaire mes erreurs</button>' : ""}<button class="b ${missed.length ? "" : "p"}" data-a="pmquit">Terminer</button></div></div>${missedList(missed)}`;
}
function worldTourEndV() {
  const { z, ok, l, miss } = WQ.tour,
    list = miss.filter((c) => COUNTRY[c]);
  return `<div class="box st"><h1>${ok === l.length ? "Tour parfait" : "Tour terminé"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${l.length}</span></div><p>${z === WORLD ? (ok >= TOUR_GOAL ? "Objectif atteint pour ce tour." : `Objectif : ${TOUR_GOAL} sur ${l.length}.`) : `Zone : ${z}. Le tour qui compte est celui du monde entier.`}</p><div class="r">${list.length ? '<button class="b p" data-a="pmmiss">Refaire les capitales ratées</button>' : ""}<button class="b ${list.length ? "" : "p"}" data-a="pmquit">Terminer</button></div></div>${list.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${list.map((c) => `<li>${flagV(c)}<p>${COUNTRY[c].n}</p><p><b>${COUNTRY[c].cap}</b></p><p class="m">${plainTip(COUNTRY[c])}</p></li>`).join("")}</ol></section>` : ""}`;
}

/* ---------- pages ---------- */
const isWorld = () => /^pm(-|$)/.test(sub());
function worldRoute(v, s) {
  if (v !== "cours" || s !== "pm-serie") WQ = null;
}
function worldV() {
  const s = sub();
  if (s === "pm-serie" && WQ) return `<div class="st lesson">${worldSeriesV()}</div>`;
  if (s === "pm-jeu" && FJ) return figGameV();
  if (s === "pm-prog") return worldPlansV();
  if (s === "pm-atlas") return atlasV();
  if (s === "pm-objectif") return worldGoalV();
  return worldHomeV();
}
const worldTile = () =>
  tile({
    go: "#cours/pm",
    c: famColor("pm"),
    glyph: "◍",
    t: "Pays du monde",
    d: `${sureCount("cap")} sur ${STATES.length} capitales sûres`,
    bar: sureCount("cap") / STATES.length,
  });
const zoneSeg = () =>
  `<div class="seg">${[WORLD, ...CONTINENTS].map((z) => `<button data-a="pmzone:${z}" aria-pressed="${z === worldZone()}">${z}</button>`).join("")}</div>`;
const worldRows = (list) =>
  `<ol class="less">${list
    .map((x) => {
      const state = lessonState(x.key),
        done = state && state !== "À revoir";
      return `<li><a href="#cours/${x.key}" class="${done ? "ok" : ""}"><i class="num">${done ? "✓" : worldLessons.indexOf(x) + 1}</i><span>${x.l.t}</span><small>${state}</small></a></li>`;
    })
    .join("")}</ol>`;
function worldHomeV() {
  const p = worldPlan(),
    z = worldZone(),
    zone = inZone(),
    test = S.log.filter((e) => !e.x && e.d === "pme").at(-1),
    t = tourNow(),
    due = worldDue().length,
    next = worldLessons.find((x) => !lessonUnit(x.key)),
    won = worldGoals().filter((x) => x.now >= x.to).length;
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "Pays du monde", `${plural(sureCount("cap"), "capitale sûre", "capitales sûres")} sur ${STATES.length}`)}
  ${memoBox("pm")}
  ${
    p
      ? `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${worldPlanState(p)}</p><div class="tasks" style="--c:${colorOf("cours")}">${taskButtons(worldTasks(p))}</div><div><a class="b" href="#cours/pm-prog">Mon programme et mon calendrier</a></div></section>`
      : `<section class="st"><h2>Mon programme</h2><p>Six semaines, dix semaines ou quatre mois : tu choisis.</p><div class="r"><a class="b p big1" href="#cours/pm-prog">Choisir mon programme</a>${next ? `<a class="b" href="#cours/${next.key}">Leçon suivante</a>` : ""}</div></section>`
  }
  <section class="st"><h2>M'entraîner</h2><p>Choisis d'abord la zone.</p>${zoneSeg()}<div class="menu">${WORLD_KINDS.map(
    (k) =>
      tile({
        go: "pmtrain:" + k,
        glyph: { cap: "★", flag: "⚑", area: "km²", pop: "#" }[k],
        t: KIND_NAMES[k] + " seulement",
        d: `${sureCount(k, zone)} sûres sur ${zone.length}`.replace("sûres", k === "flag" ? "sûrs" : "sûres"),
        bar: sureCount(k, zone) / zone.length,
      }),
  ).join(
    "",
  )}${tile({ go: "pmcompare", glyph: "&lt;&gt;", t: "Comparer deux pays", d: "Le plus grand ? Le plus peuplé ?" })}${due ? tile({ go: "pmreview", glyph: "↻", t: "Réviser", d: `${plural(due, "leçon")} à revoir.` }) : ""}${tile({ go: "#cours/pm-atlas", glyph: "A–Z", t: "Atlas", d: `${COUNTRIES.length} fiches, avec recherche et classement.` })}</div></section>
  ${turboBox("pm")}
  <section class="st"><h2>Tour du monde</h2><p>${t ? `Tour commencé (${t.z}) : ${t.n} sur ${t.l.length}.` : `Écris les ${zone.length} capitales${z === WORLD ? "" : ` (${z})`}, sans choix. Aucun pays n'est oublié. Tu peux t'arrêter et reprendre.`}</p><div class="r">${t ? '<button class="b p" data-a="pmtourgo">Reprendre mon tour</button><button class="b" data-a="pmtourstop">Abandonner ce tour</button>' : '<button class="b p" data-a="pmtour">Commencer le tour</button>'}</div></section>
  <section class="st"><h2>Défis d'une minute</h2><p>Mémorise, puis remets chaque étiquette à sa place.</p><div class="menu">${WG_KEYS.map(
    (k) => {
      const lv = figGameLevel(k, "pm"),
        best = figGameBest(k, "pm");
      return tile({
        go: "#seance/pm-" + k,
        glyph: WORLD_GAMES[k].glyph,
        t: WORLD_GAMES[k].n,
        d: `Niveau ${Math.min(10, lv + 1)}${best ? `. Record : ${best.s} sur ${best.n}` : ""}`,
        bar: lv / 10,
      });
    },
  ).join("")}</div></section>
  <section class="st"><h2>Mon niveau</h2><p>${test ? `Dernier test : <b>${test.s} sur ${test.n}</b>, le ${frDate(Math.floor(test.h / 864e5))}.` : "Quarante questions sur le monde entier. Fais-le avant de commencer."}</p><div class="r"><button class="b ${test ? "" : "p"}" data-a="pmtest">${test ? "Refaire le test" : "Tester mon niveau"}</button><a class="b" href="#cours/pm-objectif">Mes preuves : ${won} sur ${worldGoals().length}</a></div></section>
  <section class="st"><h2>Les ${worldLessons.length} leçons</h2>${[...CONTINENTS.map((c) => [c, (x) => x.l.continent === c]), ["Pièges, records et méthode", (x) => !x.l.continent], ["Territoires, en plus", (x) => x.l.continent === "Territoires"]].map(([title, mine]) => `<h3>${title}</h3>${worldRows(worldLessons.filter(mine))}`).join("")}<p class="m">Populations : Banque mondiale, 2025. Superficies : CIA World Factbook et ONU. Capitales et noms vérifiés le 25 décembre 2026.</p></section></div>`;
}
/* Atlas : toutes les fiches, avec recherche et classement. */
const SORTS = {
  nom: ["Nom", (a, b) => (norm(a.n) < norm(b.n) ? -1 : 1), (x) => x.cap],
  area: ["Superficie", (a, b) => areaOf(b.c) - areaOf(a.c), (x) => areaText(x.c)],
  pop: ["Population", (a, b) => peopleOf(b.c) - peopleOf(a.c), (x) => peopleText(x.c)],
};
function atlasV() {
  const [, order, small] = SORTS[worldSort],
    list = [...COUNTRIES].sort(order);
  return `<div class="st">${back("cours/pm", "Pays du monde")}${pageHead("cours", "Atlas", `${STATES.length} pays et ${COUNTRIES.length - STATES.length} territoires`)}<label class="free wide">Chercher un pays, une capitale, un continent<input type="text" id="pmfind" value="${esc(worldSearch)}" placeholder="Togo, Lomé, Océanie…" autocomplete="off"></label><h3>Classer par</h3><div class="seg">${Object.entries(
    SORTS,
  )
    .map(([k, [t]]) => `<button data-a="pmsort:${k}" aria-pressed="${k === worldSort}">${t}</button>`)
    .join(
      "",
    )}</div><p class="m" id="pmnone" role="status"></p>${list.map((x, i) => `<details class="stage atlas" data-find="${esc([x.n, x.cap, x.cont, ...x.caps, ...x.names].map(norm).join(" "))}"><summary>${flagV(x.c)}<span>${worldSort === "nom" ? "" : `${i + 1}. `}${x.n}<small>${small(x)}</small></span></summary></details>`).join("")}</div>`;
}
function filterAtlas() {
  const words = worldSearch.split(/\s+/).map(norm).filter(Boolean);
  let shown = 0;
  document.querySelectorAll(".atlas").forEach((x) => {
    x.hidden = !words.every((w) => x.dataset.find.includes(w));
    shown += !x.hidden;
  });
  $("#pmnone").textContent = shown ? "" : "Rien trouvé. Essaie un mot plus court.";
}

/* ---------- objectif ---------- */
const worldGoals = () => {
  const all = STATES.length,
    level = (n, of) => ({ now: n, to: of });
  return [
    {
      t: "Leçons acquises",
      d: "Huit réponses justes sur dix.",
      ...level(worldKnown().length, worldLessons.length),
      go: "#cours/pm",
    },
    {
      t: "Leçons maîtrisées",
      d: "Encore réussies après 1, 7 et 30 jours.",
      ...level(worldKnown().filter((x) => lessonUnit(x.key)[0] >= MASTERED).length, worldLessons.length),
      go: "#cours/pm",
    },
    {
      t: "Capitales sûres",
      d: "Trois réussites de suite, nom écrit.",
      ...level(sureCount("cap"), all),
      go: "pmtrain:cap",
    },
    {
      t: "Drapeaux sûrs",
      d: "Trois réussites de suite, pays écrit.",
      ...level(sureCount("flag"), all),
      go: "pmtrain:flag",
    },
    {
      t: "Superficies et populations",
      d: "Trois réussites de suite pour chacune.",
      ...level(sureCount("area") + sureCount("pop"), all * 2),
      go: "pmtrain:area",
    },
    {
      t: "Tour du monde",
      d: `Au moins ${TOUR_GOAL} capitales écrites sur ${all}, trois fois de suite.`,
      ...level(tourStreak(), STREAK),
      go: "pmtourgo",
    },
    {
      t: "Défis d'une minute",
      d: `Niveau ${GOAL_LEVEL} dans les ${WG_KEYS.length} défis.`,
      ...level(WG_KEYS.filter((k) => figGameLevel(k, "pm") >= GOAL_LEVEL).length, WG_KEYS.length),
      go: "#cours/pm",
    },
  ];
};
function worldGoalV() {
  const goals = worldGoals(),
    won = goals.filter((x) => x.now >= x.to).length,
    done = tours(WORLD).slice(-10);
  return `<div class="st" style="gap:44px">${back("cours/pm", "Pays du monde")}${pageHead("cours", "Maître des capitales", `${plural(won, "preuve")} sur ${goals.length}`)}
  <section class="st"><h2>Mes sept preuves</h2><p>${won === goals.length ? "<b>Les sept sont réunies.</b> Garde-les avec les révisions." : "Chacune se mesure toute seule, à partir de tes résultats."}</p><div class="menu">${goals.map((x) => tile({ go: x.go, glyph: x.now >= x.to ? "✓" : `${Math.floor((x.now / x.to) * 100)}%`, t: x.t, d: `${x.d} ${x.now} sur ${x.to}.`, bar: x.now / x.to })).join("")}</div>${done.length ? `<h3>Mes derniers tours du monde</h3><div class="ch">${done.map((e) => `<i class="${e.s >= TOUR_GOAL ? "f" : ""}" style="height:${(e.s / e.n) * 100}%" title="${e.j} : ${e.s} sur ${e.n}"></i>`).join("")}</div>` : ""}</section>
  <section class="st"><h2>Par continent</h2><div class="grid2"><table><tr><th>Continent</th><th>Capitales</th><th>Drapeaux</th></tr>${CONTINENTS.map((c) => `<tr><td>${c}</td><td>${sureCount("cap", inZone(c))} / ${inZone(c).length}</td><td>${sureCount("flag", inZone(c))} / ${inZone(c).length}</td></tr>`).join("")}</table></div></section>
  <section class="st"><h2>Ce que cela prouve</h2><p>Le tour du monde demande chaque pays, une fois, sans choix. Trois tours réussis prouvent que tu connais les capitales du monde entier. Les populations changent chaque année : retiens l'ordre de grandeur.</p></section></div>`;
}
Object.assign(act, {
  pmhome() {
    goTo("cours/pm");
  },
  pmzone(z) {
    save("pref", { ...S.pref.v, pmz: z });
    render();
  },
  pmtrain(k) {
    openWorld("entr", trainWorld(k));
  },
  pmcompare() {
    openWorld("comparer", compareWorld());
  },
  pmtest() {
    openWorld("test", testWorld());
  },
  pmreview() {
    if (worldDue().length) openWorld("revision", reviewWorld());
  },
  pmtour() {
    save("pref", {
      ...S.pref.v,
      pmt: { z: worldZone(), l: shuf(inZone()).map((x) => x.c), n: 0, ok: 0, miss: [] },
    });
    openTour();
  },
  /* Depuis les preuves : reprend le tour, ou commence celui du monde entier. */
  pmtourgo() {
    if (tourNow()) return openTour();
    save("pref", { ...S.pref.v, pmz: WORLD });
    act.pmtour();
  },
  pmtourstop(_, b) {
    if (b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Effacer ce tour ?";
      return;
    }
    save("pref", { ...S.pref.v, pmt: null });
    render();
  },
  pmmiss() {
    openWorld(
      "entr",
      WQ.tour.miss.filter((c) => COUNTRY[c]).map((c) => askWorld(COUNTRY[c], "cap", true)),
    );
  },
  pmpick(i, button) {
    if (WQ.given !== null || (button && Date.now() - WQ.shownAt < DOUBLE_PICK_MS)) return;
    answerWorld(WQ.qs[WQ.n].choices[+i]);
  },
  pmok() {
    if (WQ.given !== null) return;
    const given = $("#pmw").value.trim();
    if (given) answerWorld(given);
  },
  pmskip() {
    if (WQ.given === null) answerWorld("");
  },
  pmnext() {
    if (WQ.given !== null) nextWorld();
  },
  pmagain() {
    openWorld(
      "entr",
      WQ.results.filter((r) => !r.right).map(({ q }) => ({ ...q, choices: q.choices && shuf(q.choices) })),
    );
  },
  pmquit() {
    WQ = null;
    goTo("cours/pm");
    render();
    scrollTo(0, 0);
  },
  pmsort(k) {
    worldSort = k;
    render();
    filterAtlas();
  },
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || e.target.id !== "pmw") return;
  e.preventDefault();
  act.pmok();
});
document.addEventListener("input", (e) => {
  if (e.target.id !== "pmfind") return;
  worldSearch = e.target.value;
  filterAtlas();
});
/* La fiche se remplit quand on l'ouvre : 243 fiches d'un coup seraient lourdes. */
document.addEventListener(
  "toggle",
  (e) => {
    if (!e.target.classList?.contains("atlas") || !e.target.open || e.target.children.length > 1) return;
    const name = e.target.querySelector("summary span:last-child").firstChild.data.replace(/^\d+\. /, "");
    e.target.insertAdjacentHTML(
      "beforeend",
      landCard(COUNTRIES.find((x) => x.n === name.replace(/\u00a0/g, " "))),
    );
  },
  true,
);
