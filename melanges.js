/* Trente programmes mélangés : dix de trois mois, dix de six mois, dix d'un an. Ils puisent dans toute l'appli.
   Choix : S.pref.v.mx = { p: "3-2", s: départ, w: semaines, c: [cours], x: [en plus], r: leçons par semaine,
     sh: jours de pause ajoutés, re: jour de la dernière reprise, rv: jours de révision après la reprise, at: heure }.
   Un cours s'écrit « pm » (entier), « si.os » ou « my.heros » (une partie). Tout cours ajouté à l'appli se propose tout seul. */
const REVIEW_STEPS = [1, 7, 30, 90, 180, 365]; // jours entre deux révisions, comme dans les leçons
const MIXES = {
  3: [
    [
      "Chiffres et siècles",
      "Tes 109 personnages, tes scènes, tes siècles, le cours Chiffres et cartes.",
      "ch",
      "num sie",
    ],
    ["Tour du monde", "197 pays : drapeau, capitale, superficie, population.", "pm", ""],
    ["Français, les bases", "Orthographe et conjugaison.", "fo fc", ""],
    ["Style et figures", "148 figures, vocabulaire et style.", "fs fv", ""],
    ["Examen infirmier", "Les six cours, plus un examen blanc chaque samedi.", "si", "exa"],
    ["Le corps en mouvement", "Os, articulations, muscles.", "si.os si.ar si.mu", ""],
    ["Digestion et nerfs", "Appareil digestif, digestion, système nerveux.", "si.di si.ph si.ne", ""],
    [
      "Grèce, Troie et Rome",
      "Dieux, héros, tragédie, dieux romains.",
      "my.creation my.olympe my.heros my.troie my.tragedie my.rome",
      "",
    ],
    [
      "Histoire et dates",
      "Grandes dates, Antiquité, civilisations, et ton code des siècles.",
      "cg.histoire cg.antique cg.mondes",
      "sie",
    ],
    ["Calcul et mémoire", "Trachtenberg, calcul mental, art de la mémoire.", "tr cm art", "num"],
  ],
  6: [
    [
      "Premier championnat",
      "Les huit cours de mémoire, tes personnages, une épreuve par jour.",
      "tr art ch lt cp qu lv cm",
      "num ep",
    ],
    ["Français complet", "Orthographe, grammaire, conjugaison, style.", "fo fg fc fv", ""],
    ["Infirmier tranquille", "Les six cours, avec beaucoup de révisions.", "si", ""],
    ["Infirmier et français", "Les six cours, orthographe et conjugaison.", "si fo fc", ""],
    ["Toutes les mythologies", "Les 17 domaines et les 42 récits.", "my", ""],
    [
      "Le monde et son histoire",
      "Pays, Antiquité, civilisations, grandes dates.",
      "pm cg.histoire cg.antique cg.mondes",
      "sie",
    ],
    [
      "Arts et lettres",
      "Littérature, peinture, musique, cinéma, figures de style.",
      "cg.lettres cg.arts cg.musique cg.loisirs fs",
      "",
    ],
    ["Sciences et corps humain", "Ciel et Terre, sciences, soins infirmiers.", "cg.ciel cg.sciences si", ""],
    ["Bien parler", "Figures, style, grammaire, philosophie, société.", "fs fv fg cg.philo cg.societe", ""],
    ["Équilibre", "Pays, figures de style, orthographe.", "pm fs fo", ""],
  ],
  12: [
    ["Culture générale entière", "Les 13 domaines et toutes les fiches.", "cg", "sie"],
    ["Mythologie et pays", "Les 17 domaines et les 197 pays.", "my pm", ""],
    [
      "Vers l'international",
      "Cours de mémoire, tes chiffres, tes siècles, une épreuve par jour, la Bible.",
      "tr art ch lt cp qu lv cm",
      "num sie ep bible",
    ],
    ["Français et soins", "Tout le français, figures, soins infirmiers.", "fo fg fc fv fs si", ""],
    ["Concours", "Soins infirmiers, français, culture générale.", "si fo fg fc fv cg", ""],
    [
      "Grand lecteur",
      "Tout le français, figures, littérature, arts, musique, cinéma.",
      "fo fg fc fv fs cg.lettres cg.arts cg.musique cg.loisirs",
      "",
    ],
    ["Culture et mythologie", "Les deux grands livres.", "cg my", ""],
    ["Savant", "Sciences, soins infirmiers, calcul rapide.", "cg.ciel cg.sciences si tr cm", ""],
    [
      "Un peu de tout",
      "Pays, figures, soins, orthographe, Grèce et Rome.",
      "pm fs si fo my.creation my.olympe my.heros my.troie my.tragedie my.rome",
      "num",
    ],
    [
      "Tout Memory Training",
      "Toute l'appli, toutes les rubriques.",
      "si fo fg fc fv fs pm cg my tr art ch lt cp qu lv cm",
      "num sie ep bible",
    ],
  ],
};
const MIX_WEEKS = { 3: 13, 6: 26, 12: 52 },
  MIX_NAMES = { 3: "3 mois", 6: "6 mois", 12: "1 an" },
  MIX_HEAVY = 10, // leçons par semaine : au-delà, l'appli prévient
  MIX_BREAK = 4, // jours sans rien faire avant de proposer la reprise
  MIX_CATCH_UP = 10; // révisions par jour après une reprise
/* Ce qui s'ajoute aux leçons, chaque jour. */
const MIX_EXTRAS = {
  exa: {
    t: "Un examen blanc le samedi",
    on: (d) => weekday(d) === 5,
    task: () => ({ t: "Examen blanc", a: "siexam:tout", ok: doneToday("exa") }),
  },
  num: {
    t: "Mes chiffres, 0 à 999",
    task: () => ({ t: `Mes chiffres, ${NUM_ROUND} questions`, a: "numday", ok: doneToday("num") }),
  },
  sie: {
    t: "Mes siècles et les dates",
    task: () => ({ t: `${DATE_ROUND} dates avec mon code`, a: "datday", ok: doneToday("dat") }),
  },
  ep: {
    t: "Une épreuve de mémoire par jour",
    task: () => {
      const k = K[today() % K.length];
      return { t: `${D[k].n} : ${lvN(k)} en une minute`, a: "play:" + k, ok: doneToday(k) };
    },
  },
  bible: {
    t: "La Bible",
    task: () => ({ t: `Apprendre ${plural(bpref().n, "verset")}`, a: "blearn", ok: newToday() >= bpref().n }),
  },
};

/* Les « en plus » d'un jour donné : tous les jours sauf le dimanche, sauf si « on » en décide autrement. */
const extrasOn = (m, d) =>
  weekday(d) === 6 ? [] : (m.x || []).map((k) => MIX_EXTRAS[k]).filter((x) => x && (!x.on || x.on(d)));

/* ---------- cours et leçons ---------- */
/* Famille d'un cours : elle donne la couleur et le Turbo. */
const famOfToken = (token) => {
  const id = token.split(".")[0];
  return { fo: "fr", fg: "fr", fc: "fr", fv: "fr" }[id] || (TURBO[id] ? id : "me");
};
const lessonOfMix = (x) => ({ key: x.key, t: x.l.t, a: "cropen:" + x.key, unit: () => lessonUnit(x.key) });
const sheetOfMix = (x) => ({
  key: "si:" + x.key,
  t: x.f.t,
  a: "siopen:" + x.key,
  unit: () => sheetUnit(x.key),
});
const mixCache = {};
/* Les leçons d'un cours ou d'une partie de cours. */
function tokenLessons(token) {
  if (mixCache[token]) return mixCache[token];
  const [id, part] = token.split(".");
  let list;
  if (id === "si") list = allSheets.filter((x) => !part || x.c.id === part).map(sheetOfMix);
  else if (part) list = SHEET_BOOKS[id].entries.filter((x) => x.l.dom?.id === part).map(lessonOfMix);
  else list = allLessons.filter((x) => x.c.id === id).map(lessonOfMix);
  return (mixCache[token] = list);
}
/* Tous les cours que l'on peut mettre dans un programme : { token, t }. */
const mixCatalog = () => [
  { token: "si", t: "Soins infirmiers" },
  ...SOINS.map((c) => ({ token: "si." + c.id, t: "Soins : " + c.t })),
  ...COURSES.flatMap((c) => [
    { token: c.id, t: c.t },
    ...(SHEET_BOOKS[c.id]?.domains || []).map((d) => ({ token: `${c.id}.${d.id}`, t: `${c.t} : ${d.t}` })),
  ]),
];
const tokenName = (token) => mixCatalog().find((x) => x.token === token)?.t || token;
/* Les cours avancent ensemble et finissent ensemble ; une leçon ne compte qu'une fois. */
function mixLessons(tokens) {
  const seen = new Set();
  return tokens
    .flatMap((token) => {
      const list = tokenLessons(token);
      return list.map((x, i) => ({ x, at: (i + 0.5) / list.length }));
    })
    .sort((a, b) => a.at - b.at)
    .map((y) => y.x)
    .filter((x) => !seen.has(x.key) && seen.add(x.key));
}
const mixPref = () => S.pref.v.mx || {};
/* r leçons par semaine, du lundi au samedi, bien espacées. */
const weekShare = (r) => {
  const days = Array(7).fill(0),
    order = [0, 2, 4, 1, 3, 5];
  range(r).forEach((i) => days[order[i % 6]]++);
  return days;
};
function mixPlan() {
  const m = mixPref();
  if (!m.p) return null;
  const [long, rank] = m.p.split("-"),
    [n, d] = MIXES[long]?.[rank - 1] || ["Mon programme", ""];
  return {
    ...m,
    n,
    d,
    long,
    days: weekShare(m.r),
    weeks: m.w,
    start: m.s + (m.sh || 0),
    last: m.s + m.w * 7 + (m.sh || 0) - 1,
  };
}
const mixAll = (m) => mixLessons(m.c),
  mixKnown = (m) => mixAll(m).filter((x) => x.unit()),
  mixLeft = (m) => mixAll(m).filter((x) => !x.unit()),
  mixDue = (m) => mixKnown(m).filter((x) => x.unit()[1] <= today()),
  mixNew = (m) => mixKnown(m).filter((x) => x.unit()[0] === 0 && x.unit()[2] === today());
const perWeek = (n, weeks) => Math.max(1, Math.ceil(n / Math.max(1, weeks)));

/* ---------- courbe d'oubli ---------- */
/* Estimation : 90 % le jour prévu pour la révision, puis la courbe descend. Plus l'écart gagné est long, plus elle est lente. */
const RECALL_AT_DUE = 0.9;
function recall([, due, last], day = today()) {
  const gap = Math.max(1, due - last);
  return RECALL_AT_DUE ** (Math.max(0, day - last) / gap);
}
const byForgetting = (list) => [...list].sort((a, b) => recall(a.unit()) - recall(b.unit()));
const lastActive = () =>
  Math.max(0, ...S.log.filter((e) => !e.x && e.j !== day()).map((e) => dayNumber(e.j)));
const dayNumber = (j) => Math.floor(Date.UTC(...j.split("-").map((x, i) => +x - (i === 1))) / 864e5);
/* Jours sans rien faire, comptés depuis la dernière partie ou le départ du programme. */
const mixGap = (m) =>
  m.re === today() ? 0 : Math.max(0, today() - Math.max(lastActive(), m.s, m.re || 0) - 1);
/* Pendant la reprise, pas de leçon nouvelle : d'abord ce qui s'oublie. */
const catchUpEnd = (m) => (m.re ? m.re + (m.rv || 0) : 0);

/* ---------- séances ---------- */
/* Jours à venir : { d, lessons, rev }. Les révisions suivent la courbe d'oubli : 1, 7, 30, 90, 180 et 365 jours. */
function mixDays(m) {
  const from = mixNew(m).length ? today() + 1 : today(),
    start = Math.max(from, catchUpEnd(m), m.start),
    out = new Map(
      range(Math.max(0, m.last - from + 1)).map((i) => [from + i, { d: from + i, lessons: [], rev: 0 }]),
    ),
    add = (d) => {
      if (out.has(d)) out.get(d).rev++;
    };
  for (const { d, lessons } of frSchedule(m, start, mixLeft(m))) {
    if (!lessons.length) continue;
    if (!out.has(d)) out.set(d, { d, lessons: [], rev: 0 });
    out.get(d).lessons = lessons;
    let next = d;
    for (const step of REVIEW_STEPS) {
      next += step;
      lessons.forEach(() => add(next));
    }
  }
  // Ce qui est déjà appris : la révision prévue, puis les suivantes. Les retards sont étalés.
  byForgetting(mixKnown(m)).forEach((x, i) => {
    const [stage, due] = x.unit(),
      first = due > from ? due : from + Math.floor(i / MIX_CATCH_UP);
    add(first);
    let d = first;
    for (const step of REVIEW_STEPS.slice(stage + 1)) add((d += step));
  });
  return [...out.values()].sort((a, b) => a.d - b.d);
}
const mixFams = (m) => [...new Set(m.c.map(famOfToken))];
const mixTurbo = (m) => {
  const f = mixFams(m);
  return f[today() % f.length];
};
function mixTasks(m) {
  const s = "mix",
    due = mixDue(m),
    done = mixNew(m),
    left = mixLeft(m),
    pausing = today() < catchUpEnd(m),
    quota = pausing ? 0 : Math.max(0, frQuota(m, today()) - done.length),
    row = (x, ok) => ({ t: x.t, a: x.a, ok, s }),
    out = [];
  if (mixKnown(m).length)
    out.push({
      t: due.length
        ? `Réviser ${plural(due.length, "leçon")}, les plus oubliées d'abord`
        : "Révisions à jour",
      a: "mxreview",
      ok: !due.length,
      s,
    });
  out.push(...done.map((x) => row(x, true)), ...left.slice(0, quota).map((x) => row(x, false)));
  if (weekday(today()) !== 6) {
    out.push(...extrasOn(m, today()).map((x) => ({ ...x.task(), s })));
    const f = mixTurbo(m);
    out.push({ t: `Turbo, ${TURBO[f].n}`, a: "tbgo:" + f, ok: doneToday("tb" + f), s });
  }
  return out;
}

/* ---------- pages ---------- */
let mixLong = 3; // durée affichée
const mixCard = (long, [n, d, c, x], i) => {
  const count = mixLessons(c.split(" ")).length,
    r = perWeek(count, MIX_WEEKS[long]),
    id = `${long}-${i + 1}`,
    on = mixPref().p === id;
  return `<button class="mixcard" style="--k:${famColor(famOfToken(c.split(" ")[0]))}" data-a="mxsee:${id}" aria-pressed="${on}"><i class="num">${on ? "✓" : i + 1}</i><span><b>${n}</b><span>${d}</span><small>${plural(count, "leçon")}, ${r} par semaine${
    x
      ? `, plus ${x
          .split(" ")
          .map(
            (k) =>
              ({
                num: "tes chiffres",
                sie: "tes dates",
                ep: "une épreuve",
                bible: "la Bible",
                exa: "un examen blanc",
              })[k],
          )
          .join(", ")}`
      : ""
  }${r > MIX_HEAVY ? ". Très lourd" : ""}</small></span></button>`;
};
const mixListV = () =>
  `<div class="seg">${Object.keys(MIXES)
    .map((k) => `<button data-a="mxlong:${k}" aria-pressed="${+k === mixLong}">${MIX_NAMES[k]}</button>`)
    .join(
      "",
    )}</div><div class="mixes">${MIXES[mixLong].map((x, i) => mixCard(mixLong, x, i)).join("")}</div>`;
function mixesV() {
  const s = sub(),
    m = mixPlan();
  if (s === "memoire") return planV();
  if (s === "mon" && m) return mixV(m);
  if (s === "ajouter" && m) return mixAddV(m);
  if (s === "revoir" && m) return mixReviewV(m);
  return `<div class="st" style="gap:36px">${back("seance", "Accueil")}${pageHead("seance", "Mes programmes", "Choisis une durée, puis un programme. Tu pourras changer sans rien perdre.")}
  ${m ? `<section class="st"><h2>En ce moment</h2><p><b>${m.n}</b>, ${MIX_NAMES[m.long]}.</p><div><a class="b p big1" href="#programme/mon">Ouvrir mon programme</a></div></section>` : ""}
  <section class="st"><h2>Trente programmes</h2>${mixListV()}</section>
  <section class="st"><h2>Compétition de mémoire</h2><p>Le programme d'origine : table, palais, épreuves et Bible, sur 3, 6 ou 12 mois.</p><div><a class="b" href="#programme/memoire">Programme de compétition</a></div></section>
  ${allCalendarV()}</div>`;
}
const loadText = (r) =>
  r > MIX_HEAVY
    ? `<p class="warn"><b>Charge lourde</b> : ${r} leçons par semaine. Retire un cours, ou choisis une durée plus longue.</p>`
    : `<p>${plural(r, "leçon")} par semaine.</p>`;
function curveSvg() {
  return `<svg class="curve" viewBox="0 0 330 190" role="img" aria-label="Sans révision, le souvenir s'efface. Avec des révisions à 1, 7, 30 et 90 jours, il tient."><path d="M30 10V160H322" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M30 22Q45 95 62 105V22Q95 82 118 88V22Q165 68 198 74V22Q260 50 318 54" fill="none" stroke="#ff6f30" stroke-width="4"/><path d="M30 22Q60 135 318 150" fill="none" stroke="currentColor" opacity=".55" stroke-width="2.5" stroke-dasharray="6 6"/><g font-size="14" font-weight="700" fill="currentColor"><text x="50" y="180">1 j</text><text x="106" y="180">7 j</text><text x="184" y="180">30 j</text><text x="280" y="180">90 j</text><text x="190" y="118">sans révision</text><text x="206" y="16">avec révisions</text></g></svg>`;
}
const forgetRows = (list) =>
  `<ol class="less">${list.map((x) => `<li><button data-a="${lessonToCard(x.a)}"><i class="num">${Math.round(recall(x.unit()) * 100)}</i><span>${x.t}</span><small>${x.unit()[1] <= today() ? "À revoir" : frDate(x.unit()[1])}</small></button></li>`).join("")}</ol>`;
function resumeV(m) {
  const gap = mixGap(m),
    due = mixDue(m).length;
  if (today() < catchUpEnd(m))
    return `<section class="st"><h2>Reprise en cours</h2><p>D'abord les révisions. Les nouvelles leçons reviennent le ${frDate(catchUpEnd(m))}.</p><div><button class="b" data-a="mxnew">Reprendre les nouvelles leçons maintenant</button></div></section>`;
  if (gap < MIX_BREAK && due <= MIX_CATCH_UP) return "";
  return `<section class="st"><h2>Reprendre</h2><p>${gap >= MIX_BREAK ? `Tu t'es arrêté ${gap} jours. ` : ""}${due ? `${plural(due, "leçon")} à revoir : on commence par les plus oubliées, puis viennent les nouvelles.` : "Rien n'est à revoir : tu repars tout de suite avec de nouvelles leçons."} ${gap >= MIX_BREAK ? `La fin du programme recule de ${gap} jours.` : ""}</p><div><button class="b p big1" data-a="mxresume">Reprendre mon programme</button></div></section>`;
}
function mixV(m) {
  const known = mixKnown(m),
    left = mixLeft(m),
    days = mixDays(m).slice(0, 7),
    week = Math.min(m.w, Math.max(1, Math.floor((today() - m.start) / 7) + 1)),
    over = today() > m.last,
    risk = byForgetting(known).slice(0, 5);
  return `<div class="st" style="gap:44px">${back("programme", "Programmes")}${pageHead("seance", m.n, over ? "Programme terminé. Garde tout avec les révisions." : `${MIX_NAMES[m.long]}, semaine ${week} sur ${m.w}. Fin : ${frDate(m.last)}.`)}
  ${resumeV(m)}
  <section class="st"><h2>Où j'en suis</h2><p>${plural(known.length, "leçon apprise", "leçons apprises")} sur ${known.length + left.length}.</p><span class="tr full"><i style="width:${(known.length / (known.length + left.length)) * 100}%"></i></span>${left.length ? loadText(m.r) : "<p><b>Toutes les leçons sont apprises.</b> Tu peux refaire ce programme avec la courbe d'oubli : les révisions restent dans ton calendrier.</p>"}</section>
  <section class="st"><h2>Mes cours</h2><ul class="mycourses">${m.c
    .map((token) => {
      const list = tokenLessons(token);
      return `<li style="--k:${famColor(famOfToken(token))}"><span><b>${tokenName(token)}</b><small>${list.filter((x) => x.unit()).length} sur ${plural(list.length, "leçon")}</small></span>${m.c.length > 1 ? `<button class="b" data-a="mxdrop:${token}">Retirer</button>` : ""}</li>`;
    })
    .join(
      "",
    )}${(m.x || []).map((k) => `<li style="--k:${SEC.atelier}"><span><b>${MIX_EXTRAS[k].t}</b><small>${MIX_EXTRAS[k].on ? "une fois par semaine" : "chaque jour, sauf dimanche"}</small></span><button class="b" data-a="mxextra:${k}">Retirer</button></li>`).join("")}</ul><div><a class="b p" href="#programme/ajouter">Ajouter un cours</a></div></section>
  <section class="st"><h2>Courbe d'oubli</h2><div class="box">${curveSvg()}<p class="m">Dessin de principe. Tes révisions tombent après 1, 7, 30, 90, 180 et 365 jours.</p></div>${risk.length ? `<h3>Ce que tu risques d'oublier</h3><p class="m">Chance de t'en souvenir aujourd'hui, en pour cent. C'est une estimation d'après tes dates de révision.</p>${forgetRows(risk)}<div><a class="b" href="#programme/revoir">Voir toutes mes révisions</a></div>` : "<p>Elle commence avec ta première leçon apprise.</p>"}</section>
  <section class="st"><h2>Mes prochaines séances</h2><ol class="line3">${days.map(({ d, lessons, rev }) => `<li style="--c:${SEC.seance}"><b>${DAY_NAMES[fromDay(d).getDay()]} ${frDate(d)}</b><p>${mixDayText(m, d, lessons, rev).join(" ; ")}</p></li>`).join("")}</ol></section>
  <section class="st"><h2>Mon calendrier</h2><label class="free">Heure de la séance<input type="time" id="mxtime" value="${mixTime()}"></label>${INSTALLABLE ? '<p>Le fichier contient chaque séance : leçons, révisions de la courbe d\'oubli, et un rappel 10 minutes avant.</p><div><button class="b p" data-a="mxics">Télécharger pour mon calendrier</button></div><p class="m" id="mxmsg" role="status">Si tu changes de programme ou si tu reprends après une pause, télécharge-le de nouveau : les séances déjà ajoutées sont remplacées dans la plupart des agendas.</p>' : `<p>Le fichier se télécharge depuis l'<a href="${INSTALL_URL}#programme/mon" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>
  <section class="st"><h2>Changer</h2><p>Tes leçons apprises restent.</p><div class="r"><a class="b" href="#programme">Choisir un autre programme</a><button class="b" data-a="mxstart">Repartir d'aujourd'hui</button><button class="b" data-a="mxstop">Arrêter ce programme</button></div></section></div>`;
}
/* Choisir un cours de plus : tout ce que l'appli contient, regroupé. */
function mixAddV(m) {
  const has = (token) => m.c.includes(token) || m.c.includes(token.split(".")[0]),
    row = ({ token, t }) => {
      const n = tokenLessons(token).length,
        inside = has(token);
      return `<li style="--k:${famColor(famOfToken(token))}"><span><b>${t}</b><small>${plural(n, "leçon")}</small></span>${inside ? "<small>Déjà dedans</small>" : `<button class="b" data-a="mxadd:${token}">Ajouter</button>`}</li>`;
    },
    all = mixCatalog(),
    whole = all.filter((x) => !x.token.includes(".")),
    parts = (id) => all.filter((x) => x.token.startsWith(id + "."));
  return `<div class="st" style="gap:36px">${back("programme/mon", m.n)}${pageHead("seance", "Ajouter un cours", "Le programme refait son calendrier tout seul.")}
  <section class="st"><h2>Cours entiers</h2><ul class="mycourses">${whole.map(row).join("")}</ul></section>
  <section class="st"><h2>Une partie seulement</h2>${["si", ...Object.keys(SHEET_BOOKS)].map((id) => `<details class="stage"><summary>${tokenName(id)}<small>${plural(parts(id).length, "partie")}</small></summary><ul class="mycourses">${parts(id).map(row).join("")}</ul></details>`).join("")}</section>
  <section class="st"><h2>En plus des leçons</h2><ul class="mycourses">${Object.entries(MIX_EXTRAS)
    .map(
      ([k, x]) =>
        `<li style="--k:${SEC.atelier}"><span><b>${x.t}</b></span><button class="b" data-a="mxextra:${k}">${(m.x || []).includes(k) ? "Retirer" : "Ajouter"}</button></li>`,
    )
    .join("")}</ul></section></div>`;
}
function mixReviewV(m) {
  const due = byForgetting(mixDue(m)),
    next = byForgetting(mixKnown(m).filter((x) => x.unit()[1] > today())).slice(0, 20);
  return `<div class="st" style="gap:36px">${back("programme/mon", m.n)}${pageHead("seance", "Mes révisions", due.length ? `${plural(due.length, "leçon")} à revoir, les plus oubliées d'abord.` : "Tout est à jour.")}
  ${due.length ? `<section class="st"><h2>Maintenant</h2>${forgetRows(due.slice(0, 40))}</section>` : ""}${next.length ? `<section class="st"><h2>Bientôt</h2>${forgetRows(next)}</section>` : ""}<p class="m">Le nombre est la chance estimée de t'en souvenir, en pour cent.</p></div>`;
}

/* ---------- calendrier ---------- */
const mixTime = () => mixPref().at || "18:30";
const mixDayText = (m, d, lessons, rev) => [
  ...lessons.map((x) => x.t),
  ...(rev ? [`révisions : ${rev}`] : []),
  ...(weekday(d) !== 6
    ? [...extrasOn(m, d).map((x) => x.t), "Turbo"]
    : lessons.length || rev
      ? []
      : ["repos"]),
];
const mixMinutes = (m, d, lessons, rev) =>
  Math.min(
    90,
    (weekday(d) === 6 ? 5 : 10 + extrasOn(m, d).reduce((a, x) => a + (x.on ? 20 : 5), 0)) +
      12 * lessons.length +
      Math.ceil(1.5 * Math.min(rev, MIX_CATCH_UP)),
  );
function mixEvents(m) {
  const days = mixDays(m).filter(({ d, lessons, rev }) => lessons.length || rev || weekday(d) !== 6),
    end = (days.at(-1)?.d ?? today()) + 1,
    sunday = end + ((6 - weekday(end) + 7) % 7);
  return [
    ...days.map(({ d, lessons, rev }) => ({
      id: "palais-mix-" + d,
      title: `${m.n} : ${lessons.length ? lessons.map((x) => x.t).join(" ; ") : rev ? plural(rev, "révision") : "Turbo"}`,
      day: d,
      min: mixMinutes(m, d, lessons, rev),
      text: mixDayText(m, d, lessons, rev)
        .map((t) => "- " + t)
        .join("\n"),
    })),
    // Après la fin : une séance de révision chaque dimanche, pendant six mois.
    {
      id: "palais-mix-suite",
      title: `${m.n} : révisions de longue durée`,
      day: sunday,
      wd: 0,
      last: sunday + 26 * 7,
      min: 30,
      text: "Ouvre « Mes révisions » : les plus oubliées d'abord.",
    },
  ];
}
/* Toutes les séances de tous les programmes suivis, chacune à son heure. */
function allEvents() {
  const at = (list, time) => list.map((e) => ({ ...e, at: time })),
    m = mixPlan(),
    p = programme(),
    np = nursePlan(),
    fp = frPlan(),
    xp = figPlan(),
    wp = worldPlan();
  return [
    ...(m ? at(mixEvents(m), mixTime()) : []),
    ...(p && !p.over && !nursePref().pause ? at(planEvents(), planTime()) : []),
    ...(np ? at(nurseEvents(np), nurseTime()) : []),
    ...(fp ? at(frEvents(fp), frTime()) : []),
    ...(xp ? at(figEvents(xp), figTime()) : []),
    ...(wp ? at(worldEvents(wp), worldTime()) : []),
    ...plannedBooks().flatMap((b) => at(sheetEvents(b, sheetPlan(b)), sheetTime(b))),
  ];
}
function allCalendarV() {
  const n = [mixPlan(), programme(), nursePlan(), frPlan(), figPlan(), worldPlan(), ...plannedBooks()].filter(
    Boolean,
  ).length;
  if (!n) return "";
  return `<section class="st"><h2>Un seul calendrier</h2><p>Tous les programmes que tu suis en ce moment (${n}), dans un seul fichier.</p>${INSTALLABLE ? '<div><button class="b p" data-a="mxallics">Télécharger tout mon calendrier</button></div><p class="m" id="mxmsg" role="status"></p>' : `<p>Il se télécharge depuis l'<a href="${INSTALL_URL}#programme" target="_blank" rel="noopener">appli installée</a>.</p>`}</section>`;
}

/* ---------- actions ---------- */
const saveMix = (o) => save("pref", { ...S.pref.v, mx: { ...mixPref(), ...o } });
const weeksLeft = (m) => Math.max(1, Math.ceil((m.last - today() + 1) / 7));
/* Cours changés : le rythme se recalcule pour garder la date de fin. */
function mixCourses(c) {
  const m = { ...mixPlan(), c };
  saveMix({ c, r: perWeek(mixLeft(m).length, weeksLeft(m)) });
}
const mixDone = (text) => {
  $("#mxmsg").textContent = text;
};
Object.assign(act, {
  mxlong(k) {
    mixLong = +k;
    render();
  },
  mxsee(id) {
    const [long, rank] = id.split("-"),
      [, , c, x] = MIXES[long][rank - 1],
      tokens = c.split(" ");
    if (mixPref().p !== id)
      save("pref", {
        ...S.pref.v,
        mx: {
          p: id,
          s: today(),
          w: MIX_WEEKS[long],
          c: tokens,
          x: x ? x.split(" ") : [],
          r: perWeek(mixLessons(tokens).filter((y) => !y.unit()).length, MIX_WEEKS[long]),
          at: mixPref().at || "",
        },
      });
    goTo("programme/mon");
    render();
    scrollTo(0, 0);
  },
  mxadd(token) {
    // Un cours entier remplace ses parties déjà choisies.
    mixCourses([...mixPref().c.filter((x) => !x.startsWith(token + ".")), token]);
    goTo("programme/mon");
    render();
    scrollTo(0, 0);
  },
  mxdrop(token) {
    mixCourses(mixPref().c.filter((x) => x !== token));
    render();
  },
  mxextra(k) {
    const x = mixPref().x || [];
    saveMix({ x: x.includes(k) ? x.filter((y) => y !== k) : [...x, k] });
    render();
  },
  mxresume() {
    const m = mixPlan();
    saveMix({ sh: (m.sh || 0) + mixGap(m), re: today(), rv: Math.ceil(mixDue(m).length / MIX_CATCH_UP) });
    render();
    scrollTo(0, 0);
  },
  mxnew() {
    saveMix({ rv: 0 });
    render();
  },
  mxstart() {
    const m = mixPlan();
    saveMix({ s: today(), sh: 0, re: 0, rv: 0, r: perWeek(mixLeft(m).length, m.w) });
    render();
    scrollTo(0, 0);
  },
  mxstop(_, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Vraiment arrêter ?";
      return;
    }
    save("pref", { ...S.pref.v, mx: {} });
    goTo("programme");
    render();
    scrollTo(0, 0);
  },
  mxreview() {
    goTo("programme/revoir");
  },
  mxics() {
    downloadIcs(planIcs(mixEvents(mixPlan()), mixTime()), "memory-training-programme.ics");
    mixDone("Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.");
  },
  mxallics() {
    downloadIcs(planIcs(allEvents()), "memory-training-tout.ics");
    mixDone("Fichier téléchargé. Ouvre-le depuis tes téléchargements avec ton calendrier.");
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id === "mxtime" && /^\d\d:\d\d$/.test(e.target.value)) saveMix({ at: e.target.value });
});
GROUPS.mix = "Mon programme";
Object.assign(PRACTICE, {
  num: "Mes chiffres",
  numl: "Longue suite",
  dat: "Dates et siècles",
  datc: "Dates codées",
});
