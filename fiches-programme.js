/* Fiches à apprendre, 4e partie : programmes, tâches du jour, calendrier. « b » est un livre de fiches.
   Choix gardé dans S.pref.v.cgp = { p: programme, s: jour de départ, at: heure }.
   Un programme : days = leçons nouvelles du lundi au dimanche ; weeks = durée totale, consolidation comprise. */
const planPref = (b) => sheetPref(b, "p") || {};
function sheetPlan(b) {
  const p = b.plans[planPref(b).p];
  return p ? { ...p, start: planPref(b).s } : null;
}
/* La méthode d'abord, puis les domaines avancent ensemble et finissent ensemble. */
const entryOrder = (b) =>
  (b.order ??= b.entries
    .map((x) => {
      const mine = b.entries.filter((y) => y.l.dom === x.l.dom);
      return { x, at: x.l.dom ? (mine.indexOf(x) + 0.5) / mine.length : 0 };
    })
    .sort((x, y) => x.at - y.at)
    .map((y) => y.x));
const newSheetsToday = (b) =>
  sheetsKnownIn(b).filter((x) => lessonUnit(x.key)[0] === 0 && lessonUnit(x.key)[2] === today());
const entriesLeft = (b) => entryOrder(b).filter((x) => !lessonUnit(x.key));
const sheetUpcoming = (b, p) =>
  frSchedule(p, newSheetsToday(b).length ? today() + 1 : today(), entriesLeft(b));
function sheetPlanState(b, p) {
  if (!entriesLeft(b).length)
    return "Toutes les leçons sont acquises : garde-les avec les révisions, les tours du samedi et l'examen du mois.";
  const last = sheetUpcoming(b, p)
    .filter((x) => x.lessons.length)
    .pop().d;
  return `${plural(sheetsKnownIn(b).length, "leçon")} sur ${b.entries.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
const examDay = (d) => weekday(d) === 6 && fromDay(d).getDate() <= 7; // premier dimanche du mois
/* Leçons, révisions, défi du jour, quinze fiches ; le samedi, un tour ; le premier dimanche du mois, l'examen. */
function sheetTasks(b, p) {
  const s = b.id,
    games = Object.keys(b.games),
    wd = weekday(today()),
    done = newSheetsToday(b),
    fresh = entriesLeft(b).slice(0, Math.max(0, frQuota(p, today()) - done.length)),
    due = sheetsDueIn(b).length,
    out = [
      ...done.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({ t: x.l.t, a: "cropen:" + x.key, ok: false, s })),
    ];
  if (sheetsKnownIn(b).length)
    out.push({
      t: due ? `Réviser ${plural(due, "leçon")} de ${b.short}` : `Leçons de ${b.short} révisées`,
      a: (due ? "shreview:" : "shhome:") + s,
      ok: !due,
      s,
    });
  if (wd < games.length) {
    const ep = games[wd];
    out.push(
      {
        t: `Défi « ${b.games[ep].n} », ${figGameSize(ep, s)} en une minute`,
        a: `shgo:${s}-${ep}`,
        ok: doneToday(s + ep),
        s,
      },
      {
        t: `Quinze ${wd % 2 ? b.secondName.short : "fiches"}`,
        a: `shtrain:${s}-${wd % 2 ? "d" : "n"}`,
        ok: doneToday(s + "q"),
        s,
      },
    );
  }
  if (wd === 5)
    out.push({
      t: `Tour : ${domainName(b, tourOf(b)?.z || nextTour(b))}`,
      a: "shtourgo:" + s,
      ok: doneToday(s + "t"),
      s,
    });
  if (examDay(today()))
    out.push({ t: `Examen du mois, ${SHEET_EXAM} questions`, a: "shexam:" + s, ok: doneToday(s + "x"), s });
  return out.length
    ? out
    : [{ t: "Jour libre : cherche une fiche au hasard", a: "shhome:" + s, ok: true, s }];
}
function sheetPlanCards(b) {
  const now = planPref(b).p;
  return `<div class="plans">${Object.entries(b.plans)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="shplan:${b.id}-${k}" aria-pressed="${+k === now}">${p.best ? "<small>Conseillé</small>" : ""}<b>${p.n}</b><span>${p.aim}</span><small>${p.weeks} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
function sheetDayExtra(b, d) {
  const wd = weekday(d),
    game = Object.values(b.games)[wd];
  if (game) return `défi « ${game.n} », quinze ${wd % 2 ? b.secondName.short : "fiches"}`;
  if (wd === 5) return "tour d'un domaine";
  return examDay(d) ? "examen du mois" : "révisions seulement";
}
const sheetTime = (b) => planPref(b).at || b.time;
function sheetCalendarV(b) {
  return `<section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="shtime" data-book="${b.id}" value="${sheetTime(b)}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque leçon, le rendez-vous des autres jours et un rappel 10 minutes avant.</p><div><button class="b p" data-a="shics:' + b.id + '">Télécharger pour mon calendrier</button></div><p class="m" id="shicsmsg" role="status">Règle l\'heure avant.</p>' : `<p>Le fichier du calendrier se télécharge depuis l'<a href="${INSTALL_URL}#cours/${b.id}-prog" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>`;
}
function sheetPlansV(b) {
  const p = sheetPlan(b),
    head = (text) => `${back("cours/" + b.id, b.t)}${pageHead("cours", `Programme de ${b.short}`, text)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans rien perdre.")}${sheetPlanCards(b)}</div>`;
  const days = sheetUpcoming(b, p),
    coming = days.filter((x) => x.lessons.length);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${sheetPlanState(b, p)} Fin du programme : ${frDate(p.start + p.weeks * 7 - 1)}.</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days
    .slice(0, 7)
    .map(
      ({ d, lessons }) =>
        `<li style="--c:${colorOf("cours")}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${[...lessons.map((x) => x.l.t), sheetDayExtra(b, d)].join(" ; ")}</p></li>`,
    )
    .join("")}</ol></section>
  ${coming.length ? `<section class="st"><h2>Toutes les leçons à venir</h2><details class="stage"><summary>${plural(entriesLeft(b).length, "leçon")}<small>du ${frDate(coming[0].d)} au ${frDate(coming.at(-1).d)}</small></summary><ol class="less">${coming.flatMap(({ d, lessons }) => lessons.map((x) => frLessonRow(x, fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "2-digit" })))).join("")}</ol></details></section>` : ""}
  ${sheetCalendarV(b)}
  <section class="st"><h2>Changer de programme</h2><p>Tes leçons acquises restent.</p>${sheetPlanCards(b)}<div class="r"><button class="b" data-a="shrestart:${b.id}">Repartir d'aujourd'hui</button><button class="b" data-a="shplanstop:${b.id}">Arrêter ce programme</button></div></section></div>`;
}
/* Trois ans font plus de mille séances : une ligne par leçon, et un rendez-vous répété pour les autres jours. */
function sheetEvents(b, p) {
  const all = frSchedule(p, today(), entriesLeft(b)),
    last = all.at(-1)?.d ?? today(),
    lessons = all
      .filter((x) => x.lessons.length)
      .map(({ d, lessons }) => ({
        id: `palais-${b.uid}-${d}`,
        title: `${b.t} : ${lessons.map((x) => x.l.t).join(" ; ")}`,
        day: d,
        min: p.min,
        text: `${[...lessons.map((x) => x.l.t), sheetDayExtra(b, d)].map((t) => "- " + t).join("\n")}\nPuis les révisions du jour.`,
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
            id: `palais-${b.uid}-sem-${i}`,
            title: `${b.t} : défi et révisions`,
            day: start,
            wd: fromDay(start).getDay(),
            last,
            min: i === 6 ? FR_SUNDAY_MIN : p.min,
            text: `- ${i === 6 ? "révisions ; le premier dimanche du mois, examen" : sheetDayExtra(b, start)}\nPuis les révisions du jour.`,
          },
        ];
  });
  return [...lessons, ...repeated];
}
const savePlan = (b, o) => savePref(b, "p", { ...planPref(b), ...o });
function planChanged(b, o) {
  savePlan(b, o);
  render();
  scrollTo(0, 0);
}
Object.assign(act, {
  shplan(x) {
    const [b, k] = bookAnd(x);
    goTo(`cours/${b.id}-prog`);
    planChanged(b, { p: +k, s: planPref(b).s || today() });
  },
  shrestart(id) {
    planChanged(SHEET_BOOKS[id], { s: today() });
  },
  shplanstop(id) {
    planChanged(SHEET_BOOKS[id], { p: 0, s: 0 });
  },
  shics(id) {
    const b = SHEET_BOOKS[id];
    downloadIcs(planIcs(sheetEvents(b, sheetPlan(b)), sheetTime(b)), b.file);
    $("#shicsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "shtime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  savePlan(SHEET_BOOKS[e.target.dataset.book], { at: e.target.value });
});

/* ---------- ouverture des livres ---------- */
/* Branche un livre dans l'appli : leçons, défis, noms du journal et des rubriques. */
function openBook(b) {
  SHEET_BOOKS[b.id] = b;
  b.entries = allLessons.filter((x) => x.c.g === b.id);
  for (const game of Object.values(b.games)) game.L = FIG_STEPS;
  TAG_FAMILIES[b.id] = { games: b.games, draw: (ep, n) => drawSheetItems(b, ep, n) };
  GROUPS[b.id] = b.t;
  const names = { q: "entraînement", r: "révision", e: "test", x: "examen", t: "tour d'un domaine" };
  for (const [k, n] of Object.entries(names)) PRACTICE[b.id + k] = `${b.t}, ${n}`;
  for (const [k, game] of Object.entries(b.games)) PRACTICE[b.id + k] = `Défi « ${game.n} »`;
}
[CULTURE, MYTHS].forEach(openBook);
/* Livres dont un programme est choisi. */
const plannedBooks = () => Object.values(SHEET_BOOKS).filter(sheetPlan);
