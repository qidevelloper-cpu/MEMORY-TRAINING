/* Soins infirmiers : dix programmes, tâches du jour et calendrier.
   Choix gardé dans S.pref.v.si = { p: programme, s: jour de départ, at: heure, pause: programme mémoire en pause }. */
const SHEET_ORDERS = {
  cours: () => allSheets,
  // Les six cours avancent ensemble et finissent ensemble.
  melange: () =>
    allSheets
      .map((x) => ({ x, at: (x.c.f.indexOf(x.f) + 0.5) / x.c.f.length }))
      .sort((a, b) => a.at - b.at)
      .map((y) => y.x),
  region: () => Object.keys(REGIONS).flatMap((r) => allSheets.filter((x) => x.f.r === r)),
};
/* days : nombre de fiches nouvelles du lundi au dimanche (une ou deux semaines qui se répètent).
   Le dimanche est toujours léger : révisions seulement. */
const NURSE_PLANS = {
  1: {
    n: "Express",
    min: 60,
    order: "cours",
    days: [3, 3, 3, 3, 3, 3, 0],
    aim: "Trois fiches par jour. Pour un examen très proche.",
  },
  2: {
    n: "Un cours par semaine",
    min: 50,
    order: "cours",
    weekly: true,
    days: [1, 1, 1, 1, 1, 1, 0],
    aim: "Dans l'ordre du prof : un cours entier chaque semaine, puis une semaine de bilan.",
  },
  3: {
    n: "Équilibré",
    min: 30,
    order: "melange",
    days: [2, 2, 2, 2, 2, 2, 0],
    aim: "Deux fiches par jour, six cours mélangés. Tu avances sans te lasser.",
  },
  4: {
    n: "Tranquille",
    min: 20,
    order: "melange",
    days: [1, 1, 1, 1, 1, 1, 0],
    aim: "Une fiche par jour. Pour un emploi du temps chargé.",
  },
  5: {
    n: "Par région du corps",
    min: 30,
    order: "region",
    days: [2, 1, 2, 1, 2, 1, 0],
    aim: "Os, articulations, muscles et nerfs d'une même région ensemble. Tu confonds moins.",
    best: true,
  },
  6: {
    n: "Palais géant",
    min: 35,
    order: "cours",
    days: [2, 1, 1, 1, 1, 1, 0],
    recite: true,
    aim: "Chaque fiche a son lieu. Tu récites une fiche entière chaque jour.",
  },
  7: {
    n: "Questions d'abord",
    min: 40,
    order: "melange",
    days: [3, 2, 3, 2, 3, 2, 0],
    test: true,
    aim: "Un test avant la lecture. Tu étudies seulement ce que tu rates.",
  },
  8: {
    n: "Trois jours par semaine",
    min: 45,
    order: "melange",
    days: [4, 0, 3, 0, 3, 0, 0],
    aim: "Lundi, mercredi et vendredi. Les autres jours restent libres.",
  },
  9: {
    n: "Longue durée",
    min: 10,
    order: "melange",
    days: [1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 0],
    aim: "Trois ou quatre fiches par semaine. Pour ne plus oublier.",
  },
  10: {
    n: "Tout en un",
    min: 45,
    order: "melange",
    days: [1, 1, 1, 1, 1, 0, 0],
    slim: true,
    aim: "Une fiche, une épreuve de mémoire et ta Bible dans une seule séance.",
  },
};
const REVIEW_MIN = 15, // durée du dimanche
  WEEKLY_LEARNING_DAYS = 6,
  EXAM_FROM = 5; // fiches apprises avant le premier examen de la semaine
const weekday = (d) => (fromDay(d).getDay() + 6) % 7; // 0 = lundi
const nursePref = () => S.pref.v.si || {};
function nursePlan() {
  const p = NURSE_PLANS[nursePref().p];
  return p ? { ...p, start: nursePref().s } : null;
}
/* Nombre de fiches nouvelles prévues un jour donné. */
function sheetQuota(p, d) {
  const wd = weekday(d);
  if (wd === 6) return 0;
  const week = Math.floor((d - (p.start - weekday(p.start))) / 7),
    fixed = p.days[(week * 7 + wd) % p.days.length];
  if (!p.weekly) return fixed;
  const block = Math.floor((d - p.start) / 7),
    course = SOINS[block];
  if (!course) return 3; // après les six semaines : rattrapage
  let rank = 0;
  for (let k = p.start + block * 7; k < d; k++) rank += +(weekday(k) !== 6);
  const upTo = (n) => Math.floor((n * course.f.length) / WEEKLY_LEARNING_DAYS);
  return upTo(rank + 1) - upTo(rank);
}
const sheetsLeft = (p) => SHEET_ORDERS[p.order]().filter((x) => !sheetUnit(x.key));
/* Les séances à venir : { d: jour, sheets: fiches nouvelles }. Le programme glisse avec toi : il repart de ce qui reste. */
function nurseSchedule(p, from, sheets) {
  const out = [],
    left = [...sheets];
  for (let d = from; left.length; d++) {
    const list = left.splice(0, sheetQuota(p, d));
    if (list.length || weekday(d) === 6) out.push({ d, sheets: list });
  }
  return out;
}
const planWeeksLong = (p) => {
  const all = nurseSchedule(p, p.start, allSheets);
  return Math.ceil((all[all.length - 1].d - p.start + 1) / 7);
};
const learnedToday = () => sheetsKnown().filter((x) => sheetUnit(x.key)[4] === today());
/* Après une fiche réussie : la suivante du programme, sinon la suivante du cours. */
function nextNurseSheet(key) {
  const p = nursePlan(),
    x = findSheet(key);
  return (
    (p && sheetsLeft(p)[0]) || x.c.f.map((f) => findSheet(`${x.c.id}.${f.id}`)).find((y) => !sheetUnit(y.key))
  );
}
function nursePlanState(p) {
  const left = sheetsLeft(p),
    done = allSheets.length - left.length;
  if (!left.length)
    return "Toutes les fiches sont apprises : garde-les avec les révisions et les examens blancs.";
  const last = nurseSchedule(p, today(), left).pop().d;
  return `${done} fiches sur ${allSheets.length}. À ce rythme, la dernière tombe le ${frDate(last)}.`;
}
/* Tâches du jour, même forme que dans programme.js : { t, a, ok, s }. */
function nurseTasks(p) {
  const s = "soins",
    due = sheetsDue().length,
    known = sheetsKnown(),
    done = learnedToday(),
    left = sheetsLeft(p),
    fresh = left.slice(0, Math.max(0, sheetQuota(p, today()) - done.length)),
    verb = p.test ? "Tester" : "Apprendre",
    out = [
      ...done.map((x) => ({ t: `${verb} : ${x.f.t}`, a: "siopen:" + x.key, ok: true, s })),
      ...fresh.map((x) => ({
        t: `${verb} : ${x.f.t}`,
        a: (p.test ? "sisheet:" : "siopen:") + x.key,
        ok: false,
        s,
      })),
    ];
  if (known.length)
    out.push({
      t: due ? `Réviser ${plural(due, "fiche")}` : "Fiches révisées",
      a: due ? "sireview" : "sihome",
      ok: !due,
      s,
    });
  if (p.recite && known.length) {
    const x = known[today() % known.length];
    out.push({ t: `Réciter en entier : ${x.f.t}`, a: "sirecite:" + x.key, ok: doneToday("sic"), s });
  }
  if (known.length >= EXAM_FROM && (weekday(today()) === 5 || (!left.length && weekday(today()) !== 6)))
    out.push({ t: "Examen blanc", a: "siexam:vu", ok: doneToday("exa"), s });
  const duel = !p.slim && known.length >= EXAM_FROM && defiOfDay();
  if (duel) out.push(duel);
  return out.length ? out : [{ t: "Jour libre : lis une fiche si tu veux", a: "sihome", ok: true, s }];
}
/* Programme 10 : une épreuve de mémoire et la Bible, sans le reste. */
const slimTasks = (list) => {
  const one = (s) => list.filter((x) => x.s === s).slice(0, 1);
  return [...one("atelier"), ...one("seance"), ...list.filter((x) => x.s === "bible")];
};
/* Toutes les tâches du jour : soins infirmiers d'abord, français, puis le programme de mémoire. */
function todayTasks() {
  const p = programme(),
    np = nursePlan(),
    fp = frPlan(),
    xp = figPlan(),
    wp = worldPlan(),
    mix = mixPlan(),
    memory = p && !p.over && !nursePref().pause ? dayTasks(p) : [],
    seen = new Set();
  return [
    ...(mix ? mixTasks(mix) : []),
    ...(np ? nurseTasks(np) : []),
    ...(fp ? frTasks(fp) : []),
    ...(xp ? figTasks(xp) : []),
    ...(wp ? worldTasks(wp) : []),
    ...plannedBooks().flatMap((b) => sheetTasks(b, sheetPlan(b))),
    ...(np?.slim ? slimTasks(memory) : memory),
  ].filter((x) => !seen.has(x.a) && seen.add(x.a)); // une leçon commune à deux programmes ne se fait qu'une fois
}

/* ---------- page « Mon programme infirmier » ---------- */
function nurseCards() {
  const now = nursePref().p,
    p0 = (p) => ({ ...p, start: today() });
  return `<div class="plans">${Object.entries(NURSE_PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${TINTS[(k - 1) % TINTS.length]}" data-a="siplan:${k}" aria-pressed="${+k === now}"><small>N° ${k}${p.best ? ", conseillé" : ""}</small><b>${p.n}</b><span>${p.aim}</span><small>${planWeeksLong(p0(p))} semaines, ${p.min} min par jour</small></button>`,
    )
    .join("")}</div>`;
}
function nursePlansV() {
  const p = nursePlan(),
    head = (sub) => `${back("cours/si", "Soins infirmiers")}${pageHead("cours", "Mon programme", sub)}`;
  if (!p)
    return `<div class="st">${head("Choisis-en un. Tu pourras changer sans perdre tes fiches.")}<p>Examen dans moins de six semaines : prends le n° 1. Sinon, le n° 5 est le meilleur départ.</p>${nurseCards()}</div>`;
  const left = sheetsLeft(p),
    // Ce qui est déjà appris aujourd'hui ne se recompte pas : la suite commence demain.
    days = nurseSchedule(p, learnedToday().length ? today() + 1 : today(), left).slice(0, 7);
  return `<div class="st" style="gap:44px">${head(`${p.n}, ${p.min} minutes par jour.`)}
  <section class="st"><h2>Où j'en suis</h2><p>${nursePlanState(p)}</p><p class="m">Si tu manques un jour, le programme glisse. Rien n'est perdu.</p></section>
  ${days.length ? `<section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days.map(({ d, sheets }) => `<li style="--c:${colorOf("cours")}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${sheets.length ? sheets.map((x) => x.f.t).join(" ; ") : "Jour léger : révisions seulement"}</p></li>`).join("")}</ol></section>` : ""}
  ${nurseCalendarV()}${nursePauseV(p)}
  <section class="st"><h2>Changer de programme</h2><p>Tes fiches apprises restent.</p>${nurseCards()}<div class="r"><button class="b" data-a="sirestart">Repartir d'aujourd'hui</button><button class="b" data-a="sistop">Arrêter ce programme</button></div></section></div>`;
}
function nursePauseV(p) {
  if (!programme()) return "";
  const off = !!nursePref().pause,
    extra = off ? 0 : SESSION_MIN,
    total = p.slim ? p.min : p.min + extra;
  return `<section class="st"><h2>Avec mon programme mémoire</h2><p>${p.slim && !off ? "Ce programme allège ta séance de mémoire" : off ? "Seulement les soins infirmiers" : "Les deux programmes ensemble"} : environ ${total} minutes par jour.</p><div class="seg"><button data-a="sipause:0" aria-pressed="${!off}">Garder la mémoire</button><button data-a="sipause:1" aria-pressed="${off}">Mettre en pause</button></div></section>`;
}

/* ---------- calendrier ---------- */
const nurseTime = () => nursePref().at || "19:30";
function nurseCalendarV() {
  return `<section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="sitime" value="${nurseTime()}"></label>
  ${
    INSTALLABLE
      ? '<p>Le fichier contient chaque séance, avec le nom des fiches et un rappel 10 minutes avant.</p><div><button class="b p" data-a="siics">Télécharger pour mon calendrier</button></div><p class="m" id="siicsmsg" role="status">Règle l\'heure avant.</p>'
      : `<p>Le fichier complet, avec le nom des fiches, se télécharge depuis l'<a href="${INSTALL_URL}#cours/si-prog" target="_blank" rel="noopener">appli installée</a>.</p>`
  }<div id="siglink">${nurseGoogleLink()}</div></section>`;
}
function nurseEvents(p) {
  return nurseSchedule(p, today(), sheetsLeft(p)).map(({ d, sheets }) => ({
    id: `palais-soins-${d}`,
    title: sheets.length
      ? `Soins infirmiers : ${plural(sheets.length, "fiche")}`
      : "Soins infirmiers : révisions",
    day: d,
    min: sheets.length ? p.min : REVIEW_MIN,
    text: sheets.length
      ? `${sheets.map((x) => "- " + x.f.t).join("\n")}\nPuis les révisions du jour.`
      : "Jour léger : révisions seulement.",
  }));
}
/* Un seul lien Google Agenda : la même heure, les jours de travail, jusqu'à la dernière fiche. */
function nurseGoogleLink() {
  const p = nursePlan(),
    days = nurseSchedule(p, today(), sheetsLeft(p)).filter((x) => x.sheets.length);
  if (!days.length) return "";
  const codes = [...new Set(days.map((x) => RR_DAYS[fromDay(x.d).getDay()]))].join(","),
    q = new URLSearchParams({
      action: "TEMPLATE",
      text: `Soins infirmiers : ${p.n}`,
      dates: `${stamp(days[0].d, nurseTime())}/${stamp(days[0].d, nurseTime(), p.min)}`,
      ctz: Intl.DateTimeFormat().resolvedOptions().timeZone,
      recur: `RRULE:FREQ=WEEKLY;BYDAY=${codes};UNTIL=${stamp(days[days.length - 1].d, "23:59")}Z`,
      details: `${p.aim}\n${INSTALL_URL}#cours/si`,
    });
  return `<a class="b" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?${esc(q.toString())}">Ajouter avec Google Agenda</a>`;
}
const saveNurse = (o) => save("pref", { ...S.pref.v, si: { ...nursePref(), ...o } });
Object.assign(act, {
  siplan(k) {
    saveNurse({ p: +k, s: nursePref().s || today() });
    goTo("cours/si-prog");
    render();
    scrollTo(0, 0);
  },
  sirestart() {
    saveNurse({ s: today() });
    render();
    scrollTo(0, 0);
  },
  sistop() {
    saveNurse({ p: 0, s: 0, pause: 0 });
    render();
    scrollTo(0, 0);
  },
  sipause(x) {
    saveNurse({ pause: +x });
    render();
  },
  sihome() {
    goTo("cours/si");
  },
  siopen(key) {
    goTo("cours/si-" + key);
  },
  siics() {
    downloadIcs(planIcs(nurseEvents(nursePlan()), nurseTime()), "soins-infirmiers.ics");
    $("#siicsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.";
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "sitime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  saveNurse({ at: e.target.value });
  $("#siglink").innerHTML = nurseGoogleLink();
});
