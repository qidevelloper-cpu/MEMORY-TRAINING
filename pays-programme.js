/* Pays du monde, 5e partie : trois programmes, tâches du jour, calendrier.
   Choix gardé dans S.pref.v.pmp = { p: programme, s: jour de départ, at: heure }. */
/* days : leçons nouvelles du lundi au dimanche. weeks : durée totale, consolidation comprise. */
const WORLD_PLANS = {
  1: {
    n: "Dix semaines",
    min: 25,
    weeks: 10,
    days: [1, 1, 1, 1, 1, 0, 0],
    aim: "Une région par jour, cinq jours sur sept. Puis des tours du monde.",
    best: true,
  },
  2: {
    n: "Six semaines",
    min: 45,
    weeks: 6,
    days: [2, 1, 1, 2, 1, 2, 0],
    aim: "Neuf régions par semaine. Pour aller vite.",
  },
  3: {
    n: "Quatre mois",
    min: 15,
    weeks: 17,
    days: [1, 0, 1, 0, 1, 0, 0],
    aim: "Trois régions par semaine, un défi par jour. Tranquille.",
  },
};
const worldPref = () => S.pref.v.pmp || {};
function worldPlan() {
  const p = WORLD_PLANS[worldPref().p];
  return p ? { ...p, start: worldPref().s } : null;
}
const worldNewToday = () =>
  worldKnown().filter((x) => lessonUnit(x.key)[0] === 0 && lessonUnit(x.key)[2] === today());
const worldLeft = () => worldLessons.filter((x) => !lessonUnit(x.key));
const worldUpcoming = (p) => frSchedule(p, worldNewToday().length ? today() + 1 : today(), worldLeft());
function worldPlanState(p) {
  if (!worldLeft().length)
    return "Toutes les leçons sont acquises : garde-les avec les révisions, les défis et le tour du samedi.";
  const last = worldUpcoming(p)
    .filter((x) => x.lessons.length)
    .pop().d;
  return `${plural(worldKnown().length, "leçon")} sur ${worldLessons.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
/* Leçons, révisions, défi du jour, capitales ; le samedi, un tour ou des drapeaux. */
function worldTasks(p) {
  const s = "pm",
    wd = weekday(today()),
    done = worldNewToday(),
    fresh = worldLeft().slice(0, Math.max(0, frQuota(p, today()) - done.length)),
    due = worldDue().length,
    out = [
      ...done.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: false, s })),
    ];
  if (worldKnown().length)
    out.push({
      t: due ? `Réviser ${plural(due, "leçon")} de pays` : "Leçons de pays révisées",
      a: due ? "pmreview" : "pmhome",
      ok: !due,
      s,
    });
  if (wd < WG_KEYS.length) {
    const ep = WG_KEYS[wd];
    out.push({
      t: `Défi « ${WORLD_GAMES[ep].n} », ${figGameSize(ep, "pm")} en une minute`,
      a: "pmgo:" + ep,
      ok: doneToday("pm" + ep),
      s,
    });
  }
  if (wd < 6)
    out.push({
      t: wd % 2 ? "Quinze drapeaux" : "Quinze capitales",
      a: wd % 2 ? "pmtrain:flag" : "pmtrain:cap",
      ok: doneToday("pmq"),
      s,
    });
  if (wd === 5) out.push({ t: "Tour du monde", a: "pmtourgo", ok: doneToday("pmt"), s });
  return out.length ? out : [{ t: "Jour libre : ouvre l'atlas si tu veux", a: "pmhome", ok: true, s }];
}
function worldCards() {
  const now = worldPref().p;
  return `<div class="plans">${Object.entries(WORLD_PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="pmplan:${k}" aria-pressed="${+k === now}">${p.best ? "<small>Conseillé</small>" : ""}<b>${p.n}</b><span>${p.aim}</span><small>${p.weeks} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
const worldDayText = (d, lessons) => [
  ...lessons.map((x) => x.l.t),
  ...(WG_KEYS[weekday(d)]
    ? [`défi « ${WORLD_GAMES[WG_KEYS[weekday(d)]].n} »`]
    : weekday(d) === 5
      ? ["tour du monde des capitales"]
      : ["révisions seulement"]),
];
const worldTime = () => worldPref().at || "18:30";
function worldPlansV() {
  const p = worldPlan(),
    head = (text) => `${back("cours/pm", "Pays du monde")}${pageHead("cours", "Programme des pays", text)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans rien perdre.")}${worldCards()}</div>`;
  const days = worldUpcoming(p),
    coming = days.filter((x) => x.lessons.length);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${worldPlanState(p)}</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days
    .slice(0, 7)
    .map(
      ({ d, lessons }) =>
        `<li style="--c:${colorOf("cours")}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${worldDayText(d, lessons).join(" ; ")}</p></li>`,
    )
    .join("")}</ol></section>
  ${coming.length ? `<section class="st"><h2>Toutes les leçons à venir</h2><details class="stage"><summary>${plural(worldLeft().length, "leçon")}<small>du ${frDate(coming[0].d)} au ${frDate(coming.at(-1).d)}</small></summary><ol class="less">${coming.flatMap(({ d, lessons }) => lessons.map((x) => frLessonRow(x, fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })))).join("")}</ol></details></section>` : ""}
  <section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="pmtime" value="${worldTime()}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque séance et un rappel 10 minutes avant.</p><div><button class="b p" data-a="pmics">Télécharger pour mon calendrier</button></div><p class="m" id="pmicsmsg" role="status">Règle l\'heure avant.</p>' : `<p>Le fichier du calendrier se télécharge depuis l'<a href="${INSTALL_URL}#cours/pm-prog" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>
  <section class="st"><h2>Changer de programme</h2><p>Tes leçons acquises restent.</p>${worldCards()}<div class="r"><button class="b" data-a="pmrestart">Repartir d'aujourd'hui</button><button class="b" data-a="pmplanstop">Arrêter ce programme</button></div></section></div>`;
}
const worldEvents = (p) =>
  frSchedule(p, today(), worldLeft()).map(({ d, lessons }) => ({
    id: `palais-pays-${d}`,
    title: lessons.length
      ? `Pays du monde : ${lessons.map((x) => x.l.t).join(" ; ")}`
      : "Pays du monde : défi et révisions",
    day: d,
    min: weekday(d) === 6 ? FR_SUNDAY_MIN : p.min,
    text: `${worldDayText(d, lessons)
      .map((t) => "- " + t)
      .join("\n")}\nPuis les révisions du jour.`,
  }));
const saveWorld = (o) => save("pref", { ...S.pref.v, pmp: { ...worldPref(), ...o } });
Object.assign(act, {
  pmplan(k) {
    saveWorld({ p: +k, s: worldPref().s || today() });
    goTo("cours/pm-prog");
    render();
    scrollTo(0, 0);
  },
  pmrestart() {
    saveWorld({ s: today() });
    render();
    scrollTo(0, 0);
  },
  pmplanstop() {
    saveWorld({ p: 0, s: 0 });
    render();
    scrollTo(0, 0);
  },
  pmics() {
    downloadIcs(planIcs(worldEvents(worldPlan()), worldTime()), "pays-du-monde.ics");
    $("#pmicsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "pmtime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  saveWorld({ at: e.target.value });
});
