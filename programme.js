/* Programmes de 3, 6 et 12 mois vers la compétition, avec un thème par jour et un dimanche léger.
   Le rythme hebdomadaire s'inspire de la semaine d'entraînement décrite par Dominic O'Brien. */
/* Une phase : nom, dernière semaine, genre (il choisit les tâches du jour), objectif. */
const PLANS = {
  3: {
    n: "3 mois",
    c: "var(--menthe)",
    aim: "Prendre le rythme : toute la table 00–99, 13 palais, un paquet de cartes complet.",
    phases: [
      {
        n: "Fondations",
        to: 4,
        kind: "base",
        goal: "Table 00–99 sans hésiter, 4 palais de 20 lieux, sans-faute à petite quantité.",
      },
      {
        n: "Vitesse",
        to: 8,
        kind: "speed",
        goal: "Formats complets en une minute, table à moins d'une seconde, 20 personnages avec leur action.",
      },
      {
        n: "Endurance",
        to: 12,
        kind: "long",
        goal: "Épreuves de 5 minutes, plusieurs palais à la suite, précision avant tout.",
      },
      {
        n: "Bilan",
        to: 13,
        kind: "long",
        goal: "Refaire chaque épreuve et comparer avec tes premiers résultats.",
      },
    ],
  },
  6: {
    n: "6 mois",
    c: "var(--sun)",
    aim: "Préparer une première petite compétition : 26 palais, personnages et actions, toutes les épreuves de 5 minutes.",
    phases: [
      {
        n: "Fondations",
        to: 6,
        kind: "base",
        goal: "Table 00–99 sans hésiter, 6 palais de 20 lieux, sans-faute à petite quantité.",
      },
      {
        n: "Personnages",
        to: 12,
        kind: "speed",
        goal: "Un personnage et une action pour chaque nombre : une vingtaine de plus par semaine.",
      },
      {
        n: "Vitesse",
        to: 18,
        kind: "speed",
        goal: "Quatre chiffres par lieu, formats complets en une minute, un paquet en moins de 5 minutes.",
      },
      {
        n: "Endurance",
        to: 24,
        kind: "long",
        goal: "Épreuves de 5 minutes, plusieurs palais à la suite, précision avant tout.",
      },
      {
        n: "Compétition",
        to: 26,
        kind: "long",
        goal: "Épreuves à heure fixe, sommeil régulier, aucun nouveau système.",
      },
    ],
  },
  12: {
    n: "1 an",
    c: "var(--violet)",
    aim: "Viser l'international : 52 palais, mille lieux, régularité dans toutes les épreuves.",
    phases: [
      {
        n: "Fondations",
        to: 8,
        kind: "base",
        goal: "Table 00–99 à moins d'une seconde, 8 palais, sans-faute à petite quantité.",
      },
      {
        n: "Personnages",
        to: 16,
        kind: "speed",
        goal: "Cent personnages avec leur action, quatre chiffres par lieu.",
      },
      {
        n: "Vitesse",
        to: 26,
        kind: "speed",
        goal: "Formats complets en une minute, un paquet en moins de 3 minutes.",
      },
      {
        n: "Endurance",
        to: 38,
        kind: "long",
        goal: "Épreuves de 5 minutes chaque jour, puis deux à la suite. Une première compétition ouverte aux débutants.",
      },
      {
        n: "Points faibles",
        to: 48,
        kind: "long",
        goal: "Deux fois plus de temps sur tes deux épreuves les plus basses. Changer les images qui se confondent.",
      },
      {
        n: "Compétition",
        to: 52,
        kind: "long",
        goal: "Épreuves à heure fixe, sommeil régulier, aucun nouveau système.",
      },
    ],
  },
};
/* Un thème par jour, de dimanche à samedi : [nom, épreuves courtes, épreuves de championnat à tour de rôle]. */
const THEMES = [
  ["Jour léger", [], []],
  ["Chiffres et cartes", ["nb", "ca"], ["nb"]],
  ["Mots", ["mo"], ["mo"]],
  ["Chiffres longs et nouveau palais", ["nb"], ["pa", "nb"]],
  ["Noms et visages", ["pr", "ni"], ["no"]],
  ["Cartes et binaires", ["ca"], ["ca", "bi"]],
  ["Images et dates", ["im"], ["da", "im"]],
];
const DAY_NAMES = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const SESSION_MIN = 45,
  SUNDAY_MIN = 15;
const PRACTICE = {
  tab: "Table 00–99",
  rev: "Révisions",
  app: "Apprentissage",
  cc: "Concentration",
  cal: "Calcul rapide",
  cou: "Leçon",
  lec: "Lecture",
  sif: "Fiche infirmière",
  sir: "Révision des fiches",
  sie: "Exercice infirmier",
  sic: "Fiche récitée",
  exa: "Examen blanc",
  sdno: "Compétition, notions",
  sdli: "Compétition, listes",
  sdta: "Compétition, tableaux",
  sdsc: "Compétition, schémas",
  sdfi: "Compétition, fiche éclair",
  sdtour: "Compétition, tournoi",
  frmo: "Mots pièges",
  frdi: "Dictée flash",
  frpa: "Pluriels et féminins",
  frtr: "Homophones",
  frve: "Verbes",
  frq: "Questions de français",
  fssu: "Suite de figures",
  fspa: "Exemples et figures",
  fsex: "Quel exemple ?",
  fsde: "Définitions de figures",
  fsau: "Qui l'a écrit ?",
  fsq: "Reconnaître une figure",
  fsp: "Figures que l'on confond",
  fsr: "Révision des figures",
  fst: "Test de figures",
  fsx: "Examen de figures",
  pmdr: "Défi drapeaux",
  pmca: "Défi capitales",
  pmdc: "Défi drapeau et capitale",
  pmsu: "Défi superficies",
  pmpo: "Défi populations",
  pmq: "Pays, entraînement",
  pmc: "Comparer deux pays",
  pmr: "Révision des pays",
  pme: "Test sur les pays",
  pmt: "Tour du monde",
  frr: "Révision de français",
  frt: "Test de français",
  frd: "Dictée",
  fri: "Séance intense",
  frc: "Chasse aux fautes",
  frg: "Grande dictée",
  frx: "Examen expert",
};
function logEntry(o) {
  S.log.push({ i: Date.now().toString(36) + rnd(1e6).toString(36), h: Date.now(), j: day(), ...o });
  save();
}
const logPractice = (d, s, n) => logEntry({ d, s, n, t: 0, l: 0 });
const doneToday = (d) => S.log.some((e) => !e.x && e.d === d && e.j === day());
const entryName = (d) => D[d]?.n || PRACTICE[d] || chName(d);
const plan = () => PLANS[S.pref.v.plan] || PLANS[3];
const planWeeks = (p) => p.phases[p.phases.length - 1].to;
function programme() {
  const start = S.pref.v.start;
  if (!start) return null;
  const p = plan(),
    total = planWeeks(p),
    since = Math.floor((today() - start) / 7) + 1,
    week = Math.min(total, since),
    phase = p.phases.find((x) => week <= x.to);
  return { p, total, week, over: since > total, phase, theme: THEMES[new Date().getDay()] };
}
/* Tâches du jour : { t: texte, a: action, ok: fait, s: rubrique }. Tout se coche tout seul. */
function dayTasks({ phase, theme, week = 1 }) {
  const due = dueList().length,
    quota = bpref().n,
    event = theme[2][week % theme[2].length],
    advice = suggestedLesson(),
    plural = quota > 1 ? "s" : "";
  const review = {
      t: due ? `Réviser ${due} passage${due > 1 ? "s" : ""}` : "Révisions à jour",
      a: "lreview",
      ok: !due,
      s: "bible",
    },
    learn = { t: `Apprendre ${quota} verset${plural}`, a: "blearn", ok: newToday() >= quota, s: "bible" },
    warm = [
      { t: "Concentration, 3 minutes", a: "ccgo", ok: doneToday("cc"), s: "atelier" },
      { t: `Table 00–99, ${DRILL_LENGTH} questions`, a: "fsgo", ok: doneToday("tab"), s: "atelier" },
    ],
    lesson = advice ? [{ t: advice.l.t, a: "cropen:" + advice.key, ok: doneToday("cou"), s: "cours" }] : [],
    short = theme[1].map((k) => ({
      t: `${D[k].n} : ${lvN(k)} en une minute`,
      a: "play:" + k,
      ok: doneToday(k),
      s: "seance",
    })),
    champ =
      event && phase.kind !== "base"
        ? [{ t: CH[event].n, a: "chset:" + event, ok: doneToday("c_" + event), s: "championnat" }]
        : [];
  // Dimanche : les révisions et une leçon, rien d'autre.
  if (!theme[1].length) return [review, ...lesson];
  if (theme[0].includes("palais"))
    warm.push({ t: "Ajouter un palais", a: "goat", ok: S.pal.v.length >= week, s: "atelier" });
  const middle = phase.kind === "long" ? [...champ, ...short] : [...short, ...champ];
  return [...warm, ...middle, ...lesson, review, learn];
}
const GROUPS = {
  soins: "Soins infirmiers",
  fr: "Français",
  fs: "Figures de style",
  pm: "Pays du monde",
  atelier: "Échauffement",
  seance: "Épreuves d'une minute",
  championnat: "Défi de 5 minutes",
  cours: "Leçon",
  bible: "Bible",
};
const taskButtons = (tasks) =>
  tasks
    .map(
      (x) =>
        `<button data-a="${lessonToCard(x.a)}" class="${x.ok ? "ok" : ""}"><i aria-hidden="true">${x.ok ? "✓" : ""}</i><span>${x.t}</span><small>${x.ok ? "Fait" : ""}</small></button>`,
    )
    .join("");
/* Les tâches rangées par rubrique : même couleur et même icône que dans la barre du bas. */
function taskGroups(tasks) {
  return [...new Set(tasks.map((x) => x.s))]
    .map((s) => {
      const study = ["soins", "fr", "fs", "pm"].includes(s) || SHEET_BOOKS[s], // ces études sont dans la rubrique Cours
        tab = study ? "cours" : s === "mix" ? "seance" : s;
      return `<div class="grp" style="--c:${study ? famColor(s === "soins" ? "si" : s) : SEC[tab]}"><h3>${icon(tab)}${GROUPS[s]}</h3><div class="tasks">${taskButtons(tasks.filter((x) => x.s === s))}</div></div>`;
    })
    .join("");
}
/* Couleurs des étapes du programme. */
const TINTS = ["var(--menthe)", "var(--sun)", "var(--bleu)", "var(--violet)", "var(--act)", "var(--rose)"];
const frDate = (d) =>
  fromDay(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
/* Un jour compté depuis 1970 (heure locale) devient une date. */
function fromDay(n) {
  const d = new Date(n * 864e5);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}
function planCards() {
  const verses = (p) => fmt(planWeeks(p) * 6 * bpref().n);
  return `<div class="plans">${Object.entries(PLANS)
    .map(
      ([k, p]) =>
        `<button class="sticker" style="background:${p.c}" data-a="pplan:${k}" aria-pressed="${S.pref.v.start ? plan() === p : false}"><b>${p.n}</b><span>${p.aim}</span><small>${planWeeks(p)} semaines, environ ${verses(p)} versets</small></button>`,
    )
    .join("")}</div>`;
}
function programmeV() {
  const p = programme(),
    np = nursePlan(),
    fp = frPlan(),
    xp = figPlan(),
    wp = worldPlan(),
    books = plannedBooks(),
    m = mixPlan();
  if (!m && !p && !np && !fp && !xp && !wp && !books.length)
    return `<section class="st"><h2>Choisis ton programme</h2><p>Trente programmes mélangent toute l'appli : dix de 3 mois, dix de 6 mois, dix d'un an.</p><div><a class="b p big1" href="#programme">Voir les trente programmes</a></div><p>Ou un programme par rubrique. Tu peux en suivre plusieurs à la fois.</p>${[
      ...Object.values(SHEET_BOOKS).map((b) => [
        b.t,
        `${fmt(b.sheets.length)} fiches, ${b.programme}`,
        sheetPlanCards(b),
      ]),
      [
        "Pays du monde",
        `${STATES.length} pays : drapeaux, capitales, superficies, populations`,
        worldCards(),
      ],
      ["Français", `${frenchLessons.length} leçons, des épreuves et un examen`, frCards()],
      ["Figures de style", `${FIGURES.length} figures, cinq défis et un examen`, figCards()],
      ["Mémoire", `${SESSION_MIN} minutes par jour, ${SUNDAY_MIN} le dimanche`, planCards()],
      [
        "Soins infirmiers",
        "Dix programmes",
        '<p><a class="b" href="#cours/si-prog">Voir les dix programmes</a></p>',
      ],
    ]
      .map(
        ([t, d, cards]) =>
          `<details class="stage pick"><summary>${t}<small>${d}</small></summary>${cards}</details>`,
      )
      .join("")}</section>`;
  const nurse = `${m ? `<p>Programme : <b>${m.n}</b>, ${MIX_NAMES[m.long]}.</p>` : ""}${np ? `<p>Soins infirmiers : <b>${np.n}</b>.</p>` : ""}${fp ? `<p>Français : <b>${fp.n}</b>.</p>` : ""}${xp ? `<p>Figures de style : <b>${xp.n}</b>.</p>` : ""}${wp ? `<p>Pays du monde : <b>${wp.n}</b>.</p>` : ""}${books.map((b) => `<p>${b.t} : <b>${sheetPlan(b).n}</b>.</p>`).join("")}`,
    memory =
      !p || nursePref().pause
        ? ""
        : p.over
          ? "<p><b>Programme terminé, bravo.</b> Choisis la suite dans « Mon programme ».</p>"
          : `<p>${p.theme[1].length ? "Thème : " : ""}<b>${p.theme[0]}</b>. ${p.p.n}, semaine ${p.week} sur ${p.total}.</p>`;
  return `<section class="st"><h2>À faire aujourd'hui</h2>${nurse}${memory}${taskGroups(todayTasks())}<div><a class="b p" href="#programme${m ? "/mon" : ""}">${m ? "Mon programme et mon calendrier" : "Voir les trente programmes"}</a></div><details class="stage"><summary>Mes autres programmes<small>Un par rubrique</small></summary><div class="r">${np ? '<a class="b" href="#cours/si-prog">Programme infirmier</a>' : ""}${fp ? '<a class="b" href="#cours/fr-prog">Programme de français</a>' : '<a class="b" href="#cours/fr-prog">Ajouter le français</a>'}<a class="b" href="#cours/fs-prog">${xp ? "Programme de figures" : "Ajouter les figures de style"}</a><a class="b" href="#cours/pm-prog">${wp ? "Programme des pays" : "Ajouter les pays du monde"}</a>${Object.values(
    SHEET_BOOKS,
  )
    .map(
      (b) =>
        `<a class="b" href="#cours/${b.id}-prog">${sheetPlan(b) ? "Programme de" : "Ajouter"} ${b.short}</a>`,
    )
    .join("")}<a class="b" href="#programme/memoire">Programme de compétition</a></div></details></section>`;
}
/* ---------- page « Mon programme » ---------- */
function planV() {
  const p = programme();
  if (!p)
    return `<div class="st">${back("programme", "Programmes")}${pageHead("seance", "Programme de compétition", "Choisis une durée. Tu pourras en changer sans perdre tes résultats.")}${planCards()}</div>`;
  let from = 1;
  const steps = p.p.phases
    .map((x, i) => {
      const a = S.pref.v.start + (from - 1) * 7,
        now = x === p.phase && !p.over,
        html = `<li class="${now ? "now" : ""}" style="--c:${TINTS[i % TINTS.length]}"><b>${x.n}</b><small>Semaines ${from} à ${x.to}, du ${frDate(a)} au ${frDate(S.pref.v.start + x.to * 7 - 1)}</small><p>${x.goal}</p></li>`;
      from = x.to + 1;
      return html;
    })
    .join("");
  return `<div class="st" style="gap:44px">${back("programme", "Programmes")}${pageHead("seance", "Programme de compétition", `${p.p.n}. ${p.over ? "Il est terminé." : `Semaine ${p.week} sur ${p.total}.`}`)}
  <section class="st"><h2>Les étapes</h2><p>${p.p.aim}</p><ol class="line3">${steps}</ol><p class="m">Un repère, pas une promesse : tout dépend de ta régularité.</p></section>
  ${calendarV()}
  <section class="st"><h2>Ma semaine</h2><ul class="weekplan">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<li><b>${DAY_NAMES[d]}</b><span>${d ? THEMES[d][0] : "Jour léger : révisions et une leçon"}</span></li>`).join("")}</ul></section>
  <section class="st"><h2>Changer de durée</h2><p>Ta date de départ et tes résultats restent.</p>${planCards()}<div><button class="b" data-a="pstart">Repartir d'aujourd'hui</button></div></section></div>`;
}
/* ---------- calendrier ---------- */
const planTime = () => S.pref.v.at || "18:30";
function calendarV() {
  return `<section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="ptime" value="${planTime()}"></label>
  ${
    INSTALLABLE
      ? '<p>Le fichier contient toutes les séances jusqu\'à la fin, avec le thème de chaque jour et un rappel 10 minutes avant. Télécharge-le, touche-le dans tes téléchargements, puis accepte d\'ajouter les événements.</p><div><button class="b p" data-a="pics">Télécharger pour mon calendrier</button></div><p class="m" id="icsmsg" role="status">Règle bien l\'heure avant : ensuite, les séances se modifient dans le calendrier.</p>'
      : `<p>Le fichier complet se télécharge depuis l'<a href="${INSTALL_URL}#programme/memoire" target="_blank" rel="noopener">appli installée</a>. Ici, ajoute les étapes une par une.</p>`
  }
  <details><summary>Ajouter étape par étape avec Google Agenda</summary><p>Un bouton par étape. Vérifie que la répétition est bien indiquée, puis enregistre.</p><div class="r" id="glinks">${googleLinks()}</div></details></section>`;
}
const stamp = (d, time, plus = 0) => {
  const [h, m] = time.split(":").map(Number),
    x = fromDay(d);
  x.setHours(h, m + plus);
  return `${x.getFullYear()}${pad(x.getMonth() + 1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;
};
/* Les séances restantes : une série par jour de la semaine et par phase, puis un bilan de fin de phase. */
function planEvents() {
  const start = S.pref.v.start,
    out = [];
  let from = start;
  plan().phases.forEach((x, i) => {
    const last = start + x.to * 7 - 1,
      first = Math.max(from, today());
    from = last + 1;
    if (first > last) return;
    for (let d = first; d <= Math.min(last, first + 6); d++) {
      const wd = fromDay(d).getDay(),
        light = !wd;
      out.push({
        id: `palais-e${i + 1}-j${wd}`,
        title: `Memory Training : ${THEMES[wd][0]}`,
        day: d,
        last,
        wd,
        min: light ? SUNDAY_MIN : SESSION_MIN,
        text: light
          ? "Révisions de la Bible et une leçon."
          : `${x.n}. ${x.goal}\nConcentration, table 00–99, thème du jour, leçon, versets.`,
      });
    }
    out.push({
      id: `palais-bilan${i + 1}`,
      title: `Memory Training : bilan « ${x.n} »`,
      day: last,
      min: 20,
      after: SESSION_MIN,
      text: "Ouvre Progrès. Compare avec le début de l'étape. Note tes deux épreuves les plus basses.",
    });
  });
  return out;
}
const RR_DAYS = ["SU", "MO", "TU", "WE", "TH", "FR", "SA"];
/* Le format iCalendar limite les lignes à 75 octets et protège virgules, points-virgules et retours. */
function icsLine(name, value) {
  const bytes = new TextEncoder();
  let out = "",
    row = name + ":";
  for (const ch of value) {
    if (bytes.encode(row + ch).length > 74) {
      out += row + "\r\n";
      row = " ";
    }
    row += ch;
  }
  return out + row;
}
const icsText = (t) => t.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
function planIcs(events = planEvents(), time = planTime()) {
  const now = new Date().toISOString().replace(/[-:]|\.\d+/g, ""),
    rows = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Memory Training//FR", "CALSCALE:GREGORIAN"];
  for (const e of events) {
    const late = e.after || 0;
    rows.push(
      "BEGIN:VEVENT",
      `UID:${e.id}@palais-de-memoire`,
      `DTSTAMP:${now}`,
      `DTSTART:${stamp(e.day, e.at || time, late)}`,
      `DTEND:${stamp(e.day, e.at || time, late + e.min)}`,
    );
    if (e.wd !== undefined)
      rows.push(`RRULE:FREQ=WEEKLY;BYDAY=${RR_DAYS[e.wd]};UNTIL=${stamp(e.last, "23:59")}`);
    rows.push(
      icsLine("SUMMARY", icsText(e.title)),
      icsLine("DESCRIPTION", icsText(`${e.text}\n${INSTALL_URL}`)),
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      icsLine("DESCRIPTION", icsText(e.title)),
      "TRIGGER:-PT10M",
      "END:VALARM",
      "END:VEVENT",
    );
  }
  return [...rows, "END:VCALENDAR", ""].join("\r\n");
}
function downloadIcs(text, name) {
  const url = URL.createObjectURL(new Blob([text], { type: "text/calendar" })),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
/* Un lien Google Agenda par étape restante : une séance quotidienne, du lundi au samedi. */
function googleLinks() {
  const start = S.pref.v.start,
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  let from = start;
  return plan()
    .phases.map((x, i) => {
      const last = start + x.to * 7 - 1;
      let first = Math.max(from, today());
      from = last + 1;
      if (first > last) return "";
      if (!fromDay(first).getDay()) first++;
      const q = new URLSearchParams({
        action: "TEMPLATE",
        text: `Memory Training : ${x.n}`,
        dates: `${stamp(first, planTime())}/${stamp(first, planTime(), SESSION_MIN)}`,
        ctz: zone,
        recur: `RRULE:FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR,SA;UNTIL=${stamp(last, "23:59")}Z`,
        details: `${x.goal}\n${INSTALL_URL}`,
      });
      return `<a class="b" style="background:${TINTS[i % TINTS.length]};color:var(--noir)" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?${esc(q.toString())}">${x.n}</a>`;
    })
    .join("");
}
/* ---------- sauvegarde entre comptes ---------- */
function backupV() {
  return `<section class="st"><h2>Emporter ma progression</h2><p>Copie ce code et colle-le dans l'appli ouverte depuis un autre compte. Les deux progressions sont réunies, rien n'est effacé.</p><div class="r"><button class="b" data-a="bkcopy">Copier ma progression</button></div><textarea id="bk" rows="3" aria-label="Code de progression" placeholder="Colle ici le code d'un autre compte"></textarea><div><button class="b" data-a="bkload">Réunir avec la mienne</button></div><p class="m" id="bkmsg" role="status"></p></section>`;
}
function readBackup(text) {
  const x = JSON.parse(text);
  if (
    !Array.isArray(x.log) ||
    x.log.some((e) => typeof e.i !== "string" || typeof e.j !== "string" || typeof e.d !== "string")
  )
    throw new Error("format");
  merge("log", { k: "log", l: x.log });
  for (const k of KEYS) if (x[k]?.t && x[k].v) merge(k, { k, t: x[k].t, j: JSON.stringify(x[k].v) });
  for (const [id, d] of Object.entries(x.docs || {}))
    if (/^(b\d{1,2}|t[a-z0-9]+|cours|soins|fiches)$/.test(id) && d?.v)
      merge(id, { k: "doc", t: d.t, j: JSON.stringify(d.v) });
  remote = {}; // tout sera renvoyé vers ce compte
  save();
}
Object.assign(act, {
  pstart() {
    save("pref", { ...S.pref.v, start: today() });
    render();
  },
  pplan(k) {
    save("pref", { ...S.pref.v, plan: +k, start: S.pref.v.start || today() });
    location.hash = "programme/memoire";
    render();
    scrollTo(0, 0);
  },
  pics() {
    downloadIcs(planIcs(), `memory-training-${S.pref.v.plan || 3}-mois.ics`);
    $("#icsmsg").textContent =
      "Fichier téléchargé. Ouvre-le depuis la notification ou tes téléchargements, avec Google Agenda ou ton calendrier.";
  },
  fsgo() {
    goTo("atelier/table");
    act.fs();
    scrollTo(0, 0);
    setTimeout(() => $(".front")?.scrollIntoView({ block: "center" }), 60);
  },
  goat() {
    goTo("atelier/palais");
  },
  async bkcopy() {
    const code = JSON.stringify(S);
    try {
      await navigator.clipboard.writeText(code);
      $("#bkmsg").textContent = "Copié. Colle-le dans l'autre appli.";
    } catch {
      $("#bk").value = code;
      $("#bk").select();
      $("#bkmsg").textContent = "Copie le texte sélectionné ci-dessus.";
    }
  },
  bkload() {
    try {
      readBackup($("#bk").value.trim());
      render();
      $("#bkmsg").textContent = "Progressions réunies.";
    } catch {
      $("#bkmsg").textContent = "Ce code n'est pas complet. Copie-le de nouveau en entier.";
    }
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "ptime" || !/^\d\d:\d\d$/.test(e.target.value)) return;
  save("pref", { ...S.pref.v, at: e.target.value });
  $("#glinks").innerHTML = googleLinks();
});
