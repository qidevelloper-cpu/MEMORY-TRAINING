/* Français, 5e partie : programmes, tâches du jour et calendrier.
   Choix gardé dans S.pref.v.fr = { p: programme, s: jour de départ, at: heure }. */
/* days : leçons nouvelles du lundi au dimanche. weeks : durée totale, consolidation comprise. */
const FR_PLANS = {
  1: {
    n: "Un an",
    min: 25,
    weeks: 52,
    days: [1, 1, 0, 1, 1, 0, 0],
    aim: "Quatre leçons par semaine, une épreuve par jour. Puis trois mois pour viser les six preuves.",
    best: true,
  },
  2: {
    n: "Six mois",
    min: 40,
    weeks: 26,
    days: [2, 1, 1, 2, 1, 0, 0],
    aim: "Sept leçons par semaine, puis un mois d'examens blancs.",
  },
  3: {
    n: "Cent jours",
    min: 60,
    weeks: 16,
    days: [2, 2, 2, 2, 2, 2, 0],
    intense: 15,
    aim: "Deux leçons par jour et une séance intense de 15 minutes.",
  },
  4: {
    n: "Intensif",
    min: 110,
    weeks: 10,
    days: [3, 3, 3, 3, 3, 3, 0],
    intense: 30,
    aim: "Trois leçons par jour et une séance intense de 30 minutes. Pour des vacances.",
  },
};
const FR_SUNDAY_MIN = 10,
  DICTATION_DAY = 2; // mercredi
const frPref = () => S.pref.v.fr || {};
function frPlan() {
  const p = FR_PLANS[frPref().p];
  return p ? { ...p, start: frPref().s } : null;
}
/* Les trois cours avancent ensemble et finissent ensemble. */
const FR_ORDER = frenchLessons
  .map((x) => ({ x, at: (x.c.l.indexOf(x.l) + 0.5) / x.c.l.length }))
  .sort((a, b) => a.at - b.at)
  .map((y) => y.x);
const frLeftLessons = () => FR_ORDER.filter((x) => !lessonUnit(x.key));
/* Leçon apprise aujourd'hui : première étape, dernier passage aujourd'hui. */
const frNewToday = () =>
  frKnown().filter((x) => lessonUnit(x.key)[0] === 0 && lessonUnit(x.key)[2] === today());
/* Leçons nouvelles prévues un jour donné. Le premier jour en a toujours une : on commence tout de suite. */
const frQuota = (p, d) => Math.max(p.days[weekday(d)], d === p.start ? 1 : 0);
/* Séances à venir. Le programme glisse avec toi : il repart de ce qui reste. */
function frSchedule(p, from, lessons) {
  const out = [],
    left = [...lessons],
    last = p.start + p.weeks * 7 - 1;
  for (let d = from; left.length || d <= last; d++) out.push({ d, lessons: left.splice(0, frQuota(p, d)) });
  return out;
}
function frPlanState(p) {
  const left = frLeftLessons();
  if (!left.length)
    return "Toutes les leçons sont acquises : garde-les avec les révisions, les épreuves et le test du mois.";
  const last = frSchedule(p, today(), left)
    .filter((x) => x.lessons.length)
    .pop().d;
  return `${plural(frKnown().length, "leçon")} sur ${frenchLessons.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
/* Tâches du jour : leçons, révisions, épreuve du jour, test du samedi. */
function frTasks(p) {
  const s = "fr",
    wd = weekday(today()),
    done = frNewToday(),
    fresh = frLeftLessons().slice(0, Math.max(0, frQuota(p, today()) - done.length)),
    due = frDue().length,
    out = [
      ...done.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({ t: `${x.c.t} : ${x.l.t}`, a: "cropen:" + x.key, ok: false, s })),
    ];
  if (frKnown().length)
    out.push({
      t: due ? `Réviser ${plural(due, "leçon")} de français` : "Leçons de français révisées",
      a: due ? "frreview" : "frhome",
      ok: !due,
      s,
    });
  if (wd < FR_KEYS.length) {
    const ep = FR_KEYS[wd];
    out.push({
      t: `${FR_GAMES[ep].n} : ${frSize(ep)} en une minute`,
      a: "frgo:" + ep,
      ok: doneToday("fr" + ep),
      s,
    });
  }
  if (wd === DICTATION_DAY && frKnown().length)
    out.push({ t: "Grande dictée", a: "frbig", ok: doneToday("frg"), s });
  if (wd === 5) out.push({ t: "Chasse aux fautes", a: "frhunt", ok: doneToday("frc"), s });
  // Le premier samedi du mois, l'examen dès que la moitié du programme est vue ; sinon des questions mêlées.
  if (wd === 5)
    out.push(
      new Date().getDate() <= 7 && frKnown().length >= frenchLessons.length / 2
        ? { t: "Examen expert, une heure", a: "frexpert", ok: doneToday("frx"), s }
        : { t: "Questions mêlées", a: "frquiz", ok: doneToday("frq"), s },
    );
  if (p.intense && wd < 6)
    out.push({
      t: `Séance intense, ${p.intense} minutes`,
      a: "frintense:" + p.intense,
      ok: doneToday("fri"),
      s,
    });
  return out.length ? out : [{ t: "Jour libre : relis une leçon si tu veux", a: "frhome", ok: true, s }];
}
function frCards() {
  const now = frPref().p;
  return `<div class="plans">${Object.entries(FR_PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="frplan:${k}" aria-pressed="${+k === now}">${p.best ? "<small>Conseillé</small>" : ""}<b>${p.n}</b><span>${p.aim}</span><small>${p.weeks} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
function frPlansV() {
  const p = frPlan(),
    head = (sub) => `${back("cours/fr", "Français")}${pageHead("cours", "Programme de français", sub)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans rien perdre.")}${frCards()}</div>`;
  const next = frSchedule(p, frNewToday().length ? today() + 1 : today(), frLeftLessons()).slice(0, 7);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${frPlanState(p)}</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${next.map(({ d, lessons }) => `<li style="--c:${colorOf("cours")}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${frDayText(d, lessons).join(" ; ")}</p></li>`).join("")}</ol></section>
  <section class="st"><h2>Tout le programme</h2><p>Les ${frenchLessons.length} leçons, par étape de quatre semaines. Touche une étape pour l'ouvrir, une leçon pour la lire.</p>${frWholeV(p)}</section>
  <section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="frtime" value="${frTime()}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque séance et un rappel 10 minutes avant.</p><div><button class="b p" data-a="frics">Télécharger pour mon calendrier</button></div><p class="m" id="fricsmsg" role="status">Règle l\'heure avant.</p>' : `<p>Le fichier du calendrier se télécharge depuis l'<a href="${INSTALL_URL}#cours/fr-prog" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>
  <section class="st"><h2>Changer de programme</h2><p>Tes leçons acquises restent.</p>${frCards()}<div class="r"><button class="b" data-a="frrestart">Repartir d'aujourd'hui</button><button class="b" data-a="frplanstop">Arrêter ce programme</button></div></section></div>`;
}
const STAGE_DAYS = 28; // une étape : quatre semaines
const frLessonRow = (x, when) =>
  `<li><a href="#cours/${x.key}" class="${lessonUnit(x.key) ? "ok" : ""}"><i class="num">${lessonUnit(x.key) ? "✓" : x.c.t[0]}</i><span>${x.l.t}</span><small>${when}</small></a></li>`;
/* Programme entier : les leçons déjà acquises, puis les étapes à venir, avec la date de chaque leçon. */
function frWholeV(p) {
  const known = frKnown(),
    days = frSchedule(p, frNewToday().length ? today() + 1 : today(), frLeftLessons()),
    stages = range(Math.ceil(days.length / STAGE_DAYS)).map((i) =>
      days.slice(i * STAGE_DAYS, (i + 1) * STAGE_DAYS),
    ),
    shortDate = (d) => fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }),
    stage = (list, i) => {
      const n = list.reduce((a, x) => a + x.lessons.length, 0);
      return `<details class="stage" ${i ? "" : "open"}><summary>Étape ${i + 1} : ${n ? plural(n, "leçon") : "consolidation"}<small>du ${frDate(list[0].d)} au ${frDate(list.at(-1).d)}</small></summary>${n ? `<ol class="less">${list.flatMap(({ d, lessons }) => lessons.map((x) => frLessonRow(x, shortDate(d)))).join("")}</ol>` : "<p>Plus de leçon nouvelle : révisions, chasse aux fautes, grandes dictées et examen expert le premier samedi du mois.</p>"}</details>`;
    };
  return `${known.length ? `<details class="stage"><summary>Déjà fait : ${plural(known.length, "leçon")}</summary><ol class="less">${known.map((x) => frLessonRow(x, lessonState(x.key))).join("")}</ol></details>` : ""}${stages.map(stage).join("")}`;
}
/* Ce qui est prévu un jour donné, en mots. */
const frDayText = (d, lessons) => [
  ...lessons.map((x) => `${x.c.t} : ${x.l.t}`),
  ...(FR_KEYS[weekday(d)]
    ? [`épreuve « ${FR_GAMES[FR_KEYS[weekday(d)]].n} »`]
    : weekday(d) === 5
      ? ["chasse aux fautes et questions mêlées"]
      : ["révisions seulement"]),
  ...(weekday(d) === DICTATION_DAY ? ["grande dictée"] : []),
  ...(frPlan()?.intense && weekday(d) < 6 ? [`séance intense de ${frPlan().intense} minutes`] : []),
];
const frTime = () => frPref().at || "20:30";
const frEvents = (p) =>
  frSchedule(p, today(), frLeftLessons()).map(({ d, lessons }) => ({
    id: `palais-francais-${d}`,
    title: lessons.length
      ? `Français : ${lessons.map((x) => x.l.t).join(" ; ")}`
      : "Français : épreuve et révisions",
    day: d,
    min: weekday(d) === 6 ? FR_SUNDAY_MIN : p.min,
    text: `${frDayText(d, lessons)
      .map((t) => "- " + t)
      .join("\n")}\nPuis les révisions du jour.`,
  }));
const saveFr = (o) => save("pref", { ...S.pref.v, fr: { ...frPref(), ...o } });
Object.assign(act, {
  frplan(k) {
    saveFr({ p: +k, s: frPref().s || today() });
    goTo("cours/fr-prog");
    render();
    scrollTo(0, 0);
  },
  frrestart() {
    saveFr({ s: today() });
    render();
    scrollTo(0, 0);
  },
  frplanstop() {
    saveFr({ p: 0, s: 0 });
    render();
    scrollTo(0, 0);
  },
  frics() {
    downloadIcs(planIcs(frEvents(frPlan()), frTime()), "francais.ics");
    $("#fricsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "frtime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  saveFr({ at: e.target.value });
});
