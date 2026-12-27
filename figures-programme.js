/* Figures de style, 6e partie : deux programmes, tâches du jour, calendrier.
   Choix gardé dans S.pref.v.fsp = { p: programme, s: jour de départ, at: heure }. */
/* days : leçons nouvelles du lundi au dimanche. weeks : durée totale, consolidation comprise. */
const FIG_PLANS = {
  1: {
    n: "Trois mois",
    min: 20,
    weeks: 13,
    days: [1, 0, 1, 0, 1, 0, 0],
    aim: "Trois leçons par semaine et un défi par jour. Puis un mois d'examens.",
    best: true,
  },
  2: {
    n: "Trente jours",
    min: 35,
    weeks: 5,
    days: [1, 1, 1, 1, 1, 2, 0],
    aim: "Une leçon et un défi chaque jour. Pour aller vite.",
  },
};
const figPref = () => S.pref.v.fsp || {};
function figPlan() {
  const p = FIG_PLANS[figPref().p];
  return p ? { ...p, start: figPref().s } : null;
}
const figNewToday = () =>
  figKnown().filter((x) => lessonUnit(x.key)[0] === 0 && lessonUnit(x.key)[2] === today());
const figLeftLessons = () => figureLessons.filter((x) => !lessonUnit(x.key));
const figUpcoming = (p) => frSchedule(p, figNewToday().length ? today() + 1 : today(), figLeftLessons());
function figPlanState(p) {
  if (!figLeftLessons().length)
    return "Toutes les leçons sont acquises : garde-les avec les révisions, les défis et l'examen du samedi.";
  const last = figUpcoming(p)
    .filter((x) => x.lessons.length)
    .pop().d;
  return `${plural(figKnown().length, "leçon")} sur ${figureLessons.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
/* Leçons, révisions, défi du jour, puis le samedi : pièges, ou examen quand toutes les leçons sont vues. */
function figTasks(p) {
  const s = "fs",
    wd = weekday(today()),
    done = figNewToday(),
    fresh = figLeftLessons().slice(0, Math.max(0, frQuota(p, today()) - done.length)),
    due = figDue().length,
    out = [
      ...done.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: false, s })),
    ];
  if (figKnown().length)
    out.push({
      t: due ? `Réviser ${plural(due, "leçon")} de figures` : "Leçons de figures révisées",
      a: due ? "fsreview" : "fshome",
      ok: !due,
      s,
    });
  if (wd < FJ_KEYS.length) {
    const ep = FJ_KEYS[wd];
    out.push({
      t: `Défi « ${FIG_GAMES[ep].n} », ${figGameSize(ep)} en une minute`,
      a: "fjgo:" + ep,
      ok: doneToday("fs" + ep),
      s,
    });
  }
  if (wd < 6) out.push({ t: "Reconnaître douze figures", a: "fstrain", ok: doneToday("fsq"), s });
  if (wd === 5)
    out.push(
      figLeftLessons().length
        ? { t: "Figures que l'on confond", a: "fstrap", ok: doneToday("fsp"), s }
        : { t: "Examen, trente minutes", a: "fsexam", ok: doneToday("fsx"), s },
    );
  return out.length
    ? out
    : [{ t: "Jour libre : ouvre le dictionnaire si tu veux", a: "fshome", ok: true, s }];
}
function figCards() {
  const now = figPref().p;
  return `<div class="plans">${Object.entries(FIG_PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="fsplan:${k}" aria-pressed="${+k === now}">${p.best ? "<small>Conseillé</small>" : ""}<b>${p.n}</b><span>${p.aim}</span><small>${p.weeks} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
const figDayText = (d, lessons) => [
  ...lessons.map((x) => x.l.t),
  ...(FJ_KEYS[weekday(d)]
    ? [`défi « ${FIG_GAMES[FJ_KEYS[weekday(d)]].n} »`]
    : weekday(d) === 5
      ? ["pièges ou examen"]
      : ["révisions seulement"]),
];
const figTime = () => figPref().at || "19:30";
function figPlansV() {
  const p = figPlan(),
    head = (text) =>
      `${back("cours/fs", "Figures de style")}${pageHead("cours", "Programme de figures", text)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans rien perdre.")}${figCards()}</div>`;
  const days = figUpcoming(p),
    coming = days.filter((x) => x.lessons.length);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${figPlanState(p)}</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days
    .slice(0, 7)
    .map(
      ({ d, lessons }) =>
        `<li style="--c:${colorOf("cours")}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${figDayText(d, lessons).join(" ; ")}</p></li>`,
    )
    .join("")}</ol></section>
  ${coming.length ? `<section class="st"><h2>Toutes les leçons à venir</h2><details class="stage"><summary>${plural(figLeftLessons().length, "leçon")}<small>du ${frDate(coming[0].d)} au ${frDate(coming.at(-1).d)}</small></summary><ol class="less">${coming.flatMap(({ d, lessons }) => lessons.map((x) => frLessonRow(x, fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })))).join("")}</ol></details></section>` : ""}
  <section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="fstime" value="${figTime()}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque séance et un rappel 10 minutes avant.</p><div><button class="b p" data-a="fsics">Télécharger pour mon calendrier</button></div><p class="m" id="fsicsmsg" role="status">Règle l\'heure avant.</p>' : `<p>Le fichier du calendrier se télécharge depuis l'<a href="${INSTALL_URL}#cours/fs-prog" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>
  <section class="st"><h2>Changer de programme</h2><p>Tes leçons acquises restent.</p>${figCards()}<div class="r"><button class="b" data-a="fsrestart">Repartir d'aujourd'hui</button><button class="b" data-a="fsplanstop">Arrêter ce programme</button></div></section></div>`;
}
const figEvents = (p) =>
  frSchedule(p, today(), figLeftLessons()).map(({ d, lessons }) => ({
    id: `palais-figures-${d}`,
    title: lessons.length
      ? `Figures de style : ${lessons.map((x) => x.l.t).join(" ; ")}`
      : "Figures de style : défi et révisions",
    day: d,
    min: weekday(d) === 6 ? FR_SUNDAY_MIN : p.min,
    text: `${figDayText(d, lessons)
      .map((t) => "- " + t)
      .join("\n")}\nPuis les révisions du jour.`,
  }));
const saveFig = (o) => save("pref", { ...S.pref.v, fsp: { ...figPref(), ...o } });
Object.assign(act, {
  fsplan(k) {
    saveFig({ p: +k, s: figPref().s || today() });
    goTo("cours/fs-prog");
    render();
    scrollTo(0, 0);
  },
  fsrestart() {
    saveFig({ s: today() });
    render();
    scrollTo(0, 0);
  },
  fsplanstop() {
    saveFig({ p: 0, s: 0 });
    render();
    scrollTo(0, 0);
  },
  fsics() {
    downloadIcs(planIcs(figEvents(figPlan()), figTime()), "figures-de-style.ics");
    $("#fsicsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "fstime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  saveFig({ at: e.target.value });
});
