/* Culture générale, 5e partie : trois programmes, tâches du jour, calendrier.
   Choix gardé dans S.pref.v.cgp = { p: programme, s: jour de départ, at: heure }. */
/* days : leçons nouvelles du lundi au dimanche. weeks : durée totale, consolidation comprise. */
const CULTURE_PLANS = {
  1: {
    n: "Trois ans",
    min: 15,
    weeks: 156,
    days: [1, 0, 0, 1, 0, 0, 0],
    aim: "Deux leçons par semaine pendant un an et demi. Puis un an et demi pour tout fixer.",
    best: true,
  },
  2: {
    n: "Deux ans",
    min: 20,
    weeks: 104,
    days: [1, 0, 1, 0, 1, 0, 0],
    aim: "Trois leçons par semaine pendant un an. Puis un an pour tout fixer.",
  },
  3: {
    n: "Un an",
    min: 35,
    weeks: 52,
    days: [1, 1, 1, 1, 1, 0, 0],
    aim: "Cinq leçons par semaine pendant sept mois. Pour aller vite.",
  },
};
const culturePref = () => S.pref.v.cgp || {};
function culturePlan() {
  const p = CULTURE_PLANS[culturePref().p];
  return p ? { ...p, start: culturePref().s } : null;
}
/* La méthode d'abord, puis les domaines avancent ensemble et finissent ensemble. */
const CULTURE_ORDER = cultureLessons
  .map((x) => {
    const mine = cultureLessons.filter((y) => y.l.dom === x.l.dom);
    return { x, at: x.l.dom ? (mine.indexOf(x) + 0.5) / mine.length : 0 };
  })
  .sort((a, b) => a.at - b.at)
  .map((y) => y.x);
const cultureOrder = () => CULTURE_ORDER;
const cultureNewToday = () =>
  cultureKnown().filter((x) => lessonUnit(x.key)[0] === 0 && lessonUnit(x.key)[2] === today());
const cultureLeft = () => CULTURE_ORDER.filter((x) => !lessonUnit(x.key));
const cultureUpcoming = (p) => frSchedule(p, cultureNewToday().length ? today() + 1 : today(), cultureLeft());
function culturePlanState(p) {
  if (!cultureLeft().length)
    return "Toutes les leçons sont acquises : garde-les avec les révisions, les tours du samedi et l'examen du mois.";
  const last = cultureUpcoming(p)
    .filter((x) => x.lessons.length)
    .pop().d;
  return `${plural(cultureKnown().length, "leçon")} sur ${cultureLessons.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
const examDay = (d) => weekday(d) === 6 && fromDay(d).getDate() <= 7; // premier dimanche du mois
/* Leçons, révisions, défi du jour, quinze fiches ; le samedi, un tour ; le premier dimanche du mois, l'examen. */
function cultureTasks(p) {
  const s = "cg",
    wd = weekday(today()),
    done = cultureNewToday(),
    fresh = cultureLeft().slice(0, Math.max(0, frQuota(p, today()) - done.length)),
    due = cultureDue().length,
    out = [
      ...done.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: false, s })),
    ];
  if (cultureKnown().length)
    out.push({
      t: due ? `Réviser ${plural(due, "leçon")} de culture` : "Leçons de culture révisées",
      a: due ? "cgreview" : "cghome",
      ok: !due,
      s,
    });
  if (wd < CG_KEYS.length) {
    const ep = CG_KEYS[wd];
    out.push(
      {
        t: `Défi « ${CULTURE_GAMES[ep].n} », ${figGameSize(ep, "cg")} en une minute`,
        a: "cggo:" + ep,
        ok: doneToday("cg" + ep),
        s,
      },
      {
        t: wd % 2 ? "Quinze dates" : "Quinze fiches",
        a: wd % 2 ? "cgtrain:d" : "cgtrain:n",
        ok: doneToday("cgq"),
        s,
      },
    );
  }
  if (wd === 5)
    out.push({
      t: `Tour : ${domainName(cultureTour()?.z || nextTour())}`,
      a: "cgtourgo",
      ok: doneToday("cgt"),
      s,
    });
  if (examDay(today()))
    out.push({ t: `Examen du mois, ${CULTURE_EXAM} questions`, a: "cgexam", ok: doneToday("cgx"), s });
  return out.length ? out : [{ t: "Jour libre : cherche une fiche au hasard", a: "cghome", ok: true, s }];
}
function cultureCards() {
  const now = culturePref().p;
  return `<div class="plans">${Object.entries(CULTURE_PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="cgplan:${k}" aria-pressed="${+k === now}">${p.best ? "<small>Conseillé</small>" : ""}<b>${p.n}</b><span>${p.aim}</span><small>${p.weeks} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
const cultureDayExtra = (d) =>
  CG_KEYS[weekday(d)]
    ? `défi « ${CULTURE_GAMES[CG_KEYS[weekday(d)]].n} », quinze ${weekday(d) % 2 ? "dates" : "fiches"}`
    : weekday(d) === 5
      ? "tour d'un domaine"
      : examDay(d)
        ? "examen du mois"
        : "révisions seulement";
const cultureTime = () => culturePref().at || "19:00";
function cultureCalendarV() {
  return `<section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="cgtime" value="${cultureTime()}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque leçon, le rendez-vous des autres jours et un rappel 10 minutes avant.</p><div><button class="b p" data-a="cgics">Télécharger pour mon calendrier</button></div><p class="m" id="cgicsmsg" role="status">Règle l\'heure avant.</p>' : `<p>Le fichier du calendrier se télécharge depuis l'<a href="${INSTALL_URL}#cours/cg-prog" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>`;
}
function culturePlansV() {
  const p = culturePlan(),
    head = (text) =>
      `${back("cours/cg", "Culture générale")}${pageHead("cours", "Programme de culture", text)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans rien perdre.")}${cultureCards()}</div>`;
  const days = cultureUpcoming(p),
    coming = days.filter((x) => x.lessons.length);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${culturePlanState(p)} Fin du programme : ${frDate(p.start + p.weeks * 7 - 1)}.</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days
    .slice(0, 7)
    .map(
      ({ d, lessons }) =>
        `<li style="--c:${SEC.cours}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${[...lessons.map((x) => x.l.t), cultureDayExtra(d)].join(" ; ")}</p></li>`,
    )
    .join("")}</ol></section>
  ${coming.length ? `<section class="st"><h2>Toutes les leçons à venir</h2><details class="stage"><summary>${plural(cultureLeft().length, "leçon")}<small>du ${frDate(coming[0].d)} au ${frDate(coming.at(-1).d)}</small></summary><ol class="less">${coming.flatMap(({ d, lessons }) => lessons.map((x) => frLessonRow(x, fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "2-digit" })))).join("")}</ol></details></section>` : ""}
  ${cultureCalendarV()}
  <section class="st"><h2>Changer de programme</h2><p>Tes leçons acquises restent.</p>${cultureCards()}<div class="r"><button class="b" data-a="cgrestart">Repartir d'aujourd'hui</button><button class="b" data-a="cgplanstop">Arrêter ce programme</button></div></section></div>`;
}
/* Trois ans font plus de mille séances : une ligne par leçon, et un rendez-vous répété pour les autres jours. */
function cultureEvents(p) {
  const all = frSchedule(p, today(), cultureLeft()),
    last = all.at(-1)?.d ?? today(),
    lessons = all
      .filter((x) => x.lessons.length)
      .map(({ d, lessons }) => ({
        id: `palais-culture-${d}`,
        title: `Culture générale : ${lessons.map((x) => x.l.t).join(" ; ")}`,
        day: d,
        min: p.min,
        text: `${[...lessons.map((x) => x.l.t), cultureDayExtra(d)].map((t) => "- " + t).join("\n")}\nPuis les révisions du jour.`,
      })),
    busy = new Set(lessons.map((e) => e.day));
  const repeated = range(7).flatMap((i) => {
    const free = all.filter((x) => weekday(x.d) === i).map((x) => x.d),
      // Ce jour de la semaine se répète à partir du moment où il n'a plus de leçon.
      start = free.find((d) => !free.some((o) => o >= d && busy.has(o)));
    return start === undefined
      ? []
      : [
          {
            id: `palais-culture-sem-${i}`,
            title: "Culture générale : défi et révisions",
            day: start,
            wd: fromDay(start).getDay(),
            last,
            min: i === 6 ? FR_SUNDAY_MIN : p.min,
            text: `- ${i === 6 ? "révisions ; le premier dimanche du mois, examen" : cultureDayExtra(start)}\nPuis les révisions du jour.`,
          },
        ];
  });
  return [...lessons, ...repeated];
}
const saveCulture = (o) => save("pref", { ...S.pref.v, cgp: { ...culturePref(), ...o } });
Object.assign(act, {
  cgplan(k) {
    saveCulture({ p: +k, s: culturePref().s || today() });
    goTo("cours/cg-prog");
    render();
    scrollTo(0, 0);
  },
  cgrestart() {
    saveCulture({ s: today() });
    render();
    scrollTo(0, 0);
  },
  cgplanstop() {
    saveCulture({ p: 0, s: 0 });
    render();
    scrollTo(0, 0);
  },
  cgics() {
    downloadIcs(planIcs(cultureEvents(culturePlan()), cultureTime()), "culture-generale.ics");
    $("#cgicsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "cgtime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  saveCulture({ at: e.target.value });
});
