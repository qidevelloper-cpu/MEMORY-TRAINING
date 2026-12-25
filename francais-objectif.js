/* Français, niveau expert : chasse aux fautes, grandes dictées, examen de cent questions et page « Objectif ».
   Journal : frc = chasse, frg = grande dictée (s : mots moins les fautes, n : mots), frx = examen. */
const HUNT_LENGTH = 15,
  EXAM_LESSONS = 21, // questions tirées dans chacun des quatre cours, …
  EXAM_HUNT = 16, // … et phrases à corriger : cent en tout
  EXAM_LIMIT = 60 * 60,
  STREAK = 3, // réussites d'affilée demandées
  GOAL_EXAM = 90,
  GOAL_FAULTS = 2,
  GOAL_HUNT = 14,
  GOAL_LEVEL = 7,
  GLIMPSE = 6; // secondes de lecture d'une phrase quand le téléphone n'a pas de voix
const SILENT_FR = ["test", "examen"]; // la correction vient à la fin

/* ---------- chasse aux fautes ---------- */
/* « Je {leur|leurs} ai dit. @ fo.on_son » : mots à toucher, rang du mot faux, forme juste. */
function huntQuestion(row) {
  const [text, key = ""] = row.split(" @ "),
    m = text.match(/^(.*?)(\S*)\{([^|]*)\|([^}]*)\}(\S*)(.*)$/);
  if (!m)
    return {
      kind: "hunt",
      key,
      words: text.split(" "),
      at: -1,
      good: "Aucune faute",
      full: text,
      also: [],
      ask: text,
    };
  const [, before, glue, good, bad, end, after] = m,
    head = before.trim() ? before.trim().split(" ") : [],
    tail = after.trim() ? after.trim().split(" ") : [],
    clean = (t) => t.replace(/[.,!?]+$/, "");
  return {
    kind: "hunt",
    key,
    words: [...head, glue + bad + end, ...tail],
    at: head.length,
    good: clean(glue + good + end),
    also: [good],
    full: before + glue + good + end + after,
    ask: before + glue + bad + end + after,
  };
}
const huntQuestions = (n) => shuf(CHASSE).slice(0, n).map(huntQuestion);
function huntV(q) {
  if (FQ.spot === undefined)
    return `<p>Touche le mot faux. S'il n'y en a pas, touche « Aucune faute ».</p><div class="hunt">${q.words.map((w, i) => `<button data-a="frspot:${i}">${esc(w)}</button>`).join(" ")}</div><div><button class="b" data-a="frspot:-1">Aucune faute</button></div>`;
  return `<p class="verse">${q.words.map((w, i) => (i === FQ.spot ? `<b class="fix">${esc(w)}</b>` : esc(w))).join(" ")}</p><label class="free wide">Écris la forme juste<input type="text" id="frw" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label><div class="r"><button class="b p" data-a="frok">Valider</button><button class="b" data-a="frunspot">Choisir un autre mot</button></div>`;
}

/* ---------- examen ---------- */
const examQuestions = () =>
  shuf([
    ...FRENCH_COURSES.flatMap((c) =>
      // Une leçon revient seulement quand toutes celles du cours ont servi, avec une autre question.
      range(Math.ceil(EXAM_LESSONS / c.l.length))
        .flatMap((turn) =>
          shuf(c.l).map((l) => lessonQuestions(findLesson(`${c.id}.${l.id}`)).slice(turn * 5, turn * 5 + 5)),
        )
        .slice(0, EXAM_LESSONS)
        .map(pick),
    ),
    ...huntQuestions(EXAM_HUNT),
  ]);
const frExamLeft = () => Math.max(0, FQ.limit - Math.floor((Date.now() - FQ.t0) / 1000));
const frExamClock = () => `${Math.floor(frExamLeft() / 60)}:${pad(frExamLeft() % 60)}`;
function frExamTick() {
  if (!FQ?.limit || FQ.n >= FQ.qs.length) return clearInterval(frTimer);
  if ($("#frexam")) $("#frexam").textContent = frExamClock();
  if (frExamLeft()) return;
  FQ.n = FQ.qs.length;
  finishFrSeries();
  render();
}

/* ---------- grande dictée ---------- */
// Dictée en cours, ou null : { d: texte, i: phrase, given, show: phrase visible, done }.
let FG = null;
function bigDictationV() {
  const { d, i, given, done, show } = FG,
    all = d.l.join(" ");
  if (done) {
    const { faults, total } = FG;
    return `<div class="st lesson"><div class="box st"><h1>${faults ? "Dictée corrigée" : "Zéro faute"}</h1><div class="big">${faults}<span style="font-size:.45em"> faute${faults > 1 ? "s" : ""}</span></div><p>${total} mots. ${faults <= GOAL_FAULTS ? "C'est le niveau expert." : `Objectif : ${GOAL_FAULTS} fautes au plus.`} La ponctuation et les majuscules ne comptent pas.</p><div class="r"><button class="b p" data-a="frbig">Autre dictée</button><button class="b" data-a="frbigsame">Refaire celle-ci</button><button class="b" data-a="frbigquit">Terminer</button></div></div><section class="st"><h2>Le texte juste</h2><p class="speed">${wordsV(all, given)}</p><h3>Ton texte</h3><p>${esc(given || "rien")}</p></section></div>`;
  }
  return `<div class="st lesson"><div class="bar"><b>Phrase ${i + 1} / ${d.l.length}</b><span class="tr"><i style="width:${(i / d.l.length) * 100}%"></i></span><button class="b" data-a="frbigquit">Arrêter</button></div><h2>${d.t}</h2><div class="r">${CAN_SPEAK ? '<button class="b" data-a="frbigsay:1">Écouter</button><button class="b" data-a="frbigsay:0.6">Plus lentement</button>' : ""}<button class="b" data-a="frbigshow">Pas de voix ? Voir ${GLIMPSE} s</button></div>${show ? `<p class="verse">${esc(d.l[i])}</p>` : ""}<label class="st" style="gap:6px"><b>Ton texte</b><textarea id="frbig" rows="8" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false">${esc(given)}</textarea></label><div class="r">${i + 1 < d.l.length ? '<button class="b p" data-a="frbignext">Phrase suivante</button>' : ""}<button class="b ${i + 1 < d.l.length ? "" : "p"}" data-a="frbigcheck">Corriger</button></div></div>`;
}
/* Fautes : mots ratés ou oubliés ; les mots en trop comptent aussi. */
function dictationFaults(good, given) {
  const words = rightWords(good, given),
    right = words.filter((w) => w.ok).length;
  return Math.max(words.length, wordsOf(given).length) - right;
}
function startBigDictation(d) {
  FG = { d, i: 0, given: "", show: false, done: false };
  FQ = FE = LE = null;
  goTo("cours/fr-dictee");
  render();
  scrollTo(0, 0);
  speakFrench(d.l[0], 1);
}

/* ---------- objectif ---------- */
/* Réussites d'affilée, en partant de la dernière fois. */
function streakOf(d, won) {
  const list = S.log.filter((e) => !e.x && e.d === d).reverse(),
    stop = list.findIndex((e) => !won(e));
  return stop < 0 ? list.length : stop;
}
const frGoals = () => [
  {
    t: "Leçons acquises",
    d: "Huit réponses justes sur dix à chaque leçon.",
    now: frKnown().length,
    to: frenchLessons.length,
    go: "#cours/fr",
  },
  {
    t: "Leçons maîtrisées",
    d: "Encore réussies après 1, 7 et 30 jours.",
    now: frKnown().filter((x) => lessonUnit(x.key)[0] >= MASTERED).length,
    to: frenchLessons.length,
    go: "#cours/fr",
  },
  {
    t: "Examen expert",
    d: `Au moins ${GOAL_EXAM} sur 100, trois fois de suite.`,
    now: Math.min(
      STREAK,
      streakOf("frx", (e) => e.s >= GOAL_EXAM),
    ),
    to: STREAK,
    go: "frexpert",
  },
  {
    t: "Grande dictée",
    d: `${GOAL_FAULTS} fautes au plus, trois fois de suite.`,
    now: Math.min(
      STREAK,
      streakOf("frg", (e) => e.n - e.s <= GOAL_FAULTS),
    ),
    to: STREAK,
    go: "frbig",
  },
  {
    t: "Chasse aux fautes",
    d: `Au moins ${GOAL_HUNT} sur ${HUNT_LENGTH}, trois fois de suite.`,
    now: Math.min(
      STREAK,
      streakOf("frc", (e) => e.s >= GOAL_HUNT),
    ),
    to: STREAK,
    go: "frhunt",
  },
  {
    t: "Épreuves rapides",
    d: `Niveau ${GOAL_LEVEL} dans les cinq épreuves.`,
    now: FR_KEYS.filter((k) => frLevel(k) >= GOAL_LEVEL).length,
    to: FR_KEYS.length,
    go: "#cours/fr",
  },
];
function frGoalV() {
  const goals = frGoals(),
    won = goals.filter((x) => x.now >= x.to).length,
    exams = S.log.filter((e) => !e.x && e.d === "frx").slice(-10);
  return `<div class="st" style="gap:44px">${back("cours/fr", "Français")}${pageHead("cours", "Objectif expert", `${plural(won, "preuve")} sur ${goals.length}`)}
  <section class="st"><h2>Mes six preuves</h2><p>${won === goals.length ? "<b>Les six sont réunies.</b> Garde-les avec les révisions, et passe un examen officiel." : "Chacune se mesure toute seule, à partir de tes résultats."}</p><div class="menu">${goals.map((x) => tile({ go: x.go, glyph: x.now >= x.to ? "✓" : `${Math.floor((x.now / x.to) * 100)}%`, t: x.t, d: `${x.d} ${x.now} sur ${x.to}.`, bar: x.now / x.to })).join("")}</div></section>
  <section class="st"><h2>Examen expert</h2><p>Cent points : 84 questions sur les quatre cours et 16 phrases à corriger, en une heure au plus. La correction vient à la fin.</p><div><button class="b p big1" data-a="frexpert">Passer l'examen</button></div>${exams.length ? `<div class="ch">${exams.map((e) => `<i class="${e.s >= GOAL_EXAM ? "f" : ""}" style="height:${e.s}%" title="${e.j} : ${e.s} sur ${e.n}"></i>`).join("")}</div><p class="m">Tes ${exams.length} derniers examens. En jaune : ${GOAL_EXAM} ou plus. Dernier : ${exams.at(-1).s} sur 100.</p>` : ""}</section>
  <section class="st"><h2>Ce que cela prouve</h2><p>Ces épreuves prouvent que tu maîtrises ce programme. Elles ne disent pas ton rang parmi tous les francophones : seul un examen extérieur, passé par beaucoup de monde, peut le dire.</p><p>Le Certificat Voltaire en est un : il note l'orthographe sur 1 000 points, et son niveau « expert » commence à 900.</p></section></div>`;
}
Object.assign(act, {
  frhunt() {
    openFrSeries("chasse", huntQuestions(HUNT_LENGTH));
  },
  frspot(i) {
    if (FQ?.given !== null || Date.now() - FQ.shownAt < DOUBLE_PICK_MS) return;
    const q = FQ.qs[FQ.n];
    if (+i < 0) return frAnswer("Aucune faute");
    FQ.spot = +i;
    render();
    $("#frw")?.focus({ preventScroll: true });
  },
  frunspot() {
    delete FQ.spot;
    FQ.shownAt = Date.now();
    render();
  },
  frexpert() {
    openFrSeries("examen", examQuestions());
    Object.assign(FQ, { limit: EXAM_LIMIT, t0: Date.now() });
    render();
    clearInterval(frTimer);
    frTimer = setInterval(frExamTick, 500);
    frExamTick();
  },
  frbig() {
    const old = FG?.d,
      free = GRANDES_DICTEES.filter((d) => d !== old),
      seen = (d) => (S.pref.v.frd || []).indexOf(d.t); // les moins récentes d'abord
    startBigDictation(shuf(free).sort((a, b) => seen(a) - seen(b))[0]);
  },
  frbigsame() {
    startBigDictation(FG.d);
  },
  frbigsay(rate) {
    speakFrench(FG.d.l[FG.i], +rate);
  },
  frbigshow() {
    const now = FG,
      i = FG.i;
    FG.show = true;
    render();
    setTimeout(() => {
      if (FG !== now || FG.i !== i || FG.done) return;
      FG.show = false;
      render();
      $("#frbig")?.focus({ preventScroll: true });
    }, GLIMPSE * 1000);
  },
  frbignext() {
    FG.i++;
    FG.show = false;
    render();
    const box = $("#frbig");
    box.focus({ preventScroll: true });
    box.setSelectionRange(box.value.length, box.value.length);
    speakFrench(FG.d.l[FG.i], 1);
  },
  frbigcheck(_, b) {
    if (FG.i + 1 < FG.d.l.length && b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Corriger avant la fin ?";
      return;
    }
    const all = FG.d.l.join(" "),
      total = wordsOf(all).length,
      faults = dictationFaults(all, FG.given);
    self.speechSynthesis?.cancel();
    logPractice("frg", Math.max(0, total - faults), total);
    save("pref", { ...S.pref.v, frd: [...(S.pref.v.frd || []).filter((t) => t !== FG.d.t), FG.d.t] });
    Object.assign(FG, { done: true, faults, total });
    render();
    scrollTo(0, 0);
  },
  frbigquit() {
    self.speechSynthesis?.cancel();
    FG = null;
    goTo("cours/fr");
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("input", (e) => {
  if (e.target.id === "frbig" && FG) FG.given = e.target.value;
});
