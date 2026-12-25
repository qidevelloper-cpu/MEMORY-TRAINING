/* Français, 4e partie : cinq épreuves dans les conditions de l'accueil. Compte à rebours de 3 secondes,
   une minute pour mémoriser, puis on écrit de mémoire. Dix niveaux, un record.
   Journal : { d: "fr" + épreuve, s: justes, n: total, t: secondes de mémorisation, l: temps choisi }. */
const FR_GAMES = {
  mo: {
    n: "Mots pièges",
    glyph: "Mt",
    u: "mots",
    c: "#ffb59e",
    how: "Photographie chaque mot, lettre par lettre. Puis écris-les dans l'ordre.",
    L: [4, 6, 8, 10, 12, 15, 18, 22, 26, 30],
  },
  di: {
    n: "Dictée flash",
    glyph: "“”",
    u: "mots",
    c: "#ffe28a",
    how: "Lis les phrases, elles disparaissent, puis écris-les sans faute.",
    L: [8, 12, 16, 20, 25, 30, 40, 50, 60, 75],
  },
  pa: {
    n: "Pluriels et féminins",
    glyph: "+s",
    u: "réponses",
    c: "#9fc0ff",
    how: "Retiens chaque forme difficile, puis écris-la.",
    L: [4, 6, 8, 10, 12, 15, 18, 20, 25, 30],
  },
  tr: {
    n: "Homophones",
    glyph: "a/à",
    u: "phrases",
    c: "#d3c1ff",
    how: "Retiens le mot souligné de chaque phrase, puis remets-le à sa place.",
    L: [4, 6, 8, 10, 12, 15, 18, 20, 25, 30],
  },
  ve: {
    n: "Verbes",
    glyph: "-er",
    u: "formes",
    c: "#9fe8d0",
    how: "Retiens chaque forme conjuguée, puis écris-la.",
    L: [4, 6, 8, 10, 12, 15, 18, 20, 25, 30],
  },
};
const FR_KEYS = Object.keys(FR_GAMES),
  GAME_TIME = 60, // les niveaux se gagnent en une minute au plus, comme à l'accueil
  GAME_COUNTDOWN = 3,
  GAME_RECALL_MIN = 120,
  GAME_RECALL_EACH = 12, // secondes de rappel par élément
  WORDS_PER_ITEM = 2.5; // dictée : un mot de phrase prend moins de temps qu'une réponse
// Partie en cours : { ep, n, tl, ph: "cd" | "mem" | "rec" | "res" | "bilan", t0, items, ans, from }.
let FE = null,
  frTimer = null;
const frSeen = new Set(); // éléments déjà tirés pendant cette visite : les autres passent d'abord

const frGameLogs = (ep) => S.log.filter((e) => !e.x && e.d === "fr" + ep && e.l <= GAME_TIME);
const frLevel = (ep) => {
  const top = Math.max(
    0,
    ...frGameLogs(ep)
      .filter((e) => e.s === e.n)
      .map((e) => e.n),
  );
  return FR_GAMES[ep].L.filter((x) => x <= top).length;
};
const frSize = (ep) => FR_GAMES[ep].L[Math.min(9, frLevel(ep))];
const frBest = (ep) => frGameLogs(ep).reduce((b, e) => (better(e, b) ? e : b), null);

/* ---------- tirage : { id, show: à mémoriser, ask: consigne du rappel, good, also, size } ---------- */
const FR_DRAW = {
  mo: () =>
    MOTS_PIEGES.map((w) => ({
      id: w,
      show: `<b>${w}</b>`,
      ask: `Commence par « ${w[0]} »`,
      good: w,
      also: [],
      size: 1,
    })),
  di: () =>
    DICTEES.map((s) => ({
      id: s,
      show: `<b>${esc(s)}</b>`,
      ask: `Phrase de ${wordsOf(s).length} mots, « ${esc(wordsOf(s)[0])}… »`,
      good: s,
      also: [],
      size: wordsOf(s).length,
    })),
  pa: () =>
    PAIRES.map((row) => {
      const [ask, answers] = row.split(" = "),
        [good, ...also] = answers.split(" ~ "),
        [kind, word] = ask.split(/ de (.+)/),
        text = `${kind[0].toUpperCase() + kind.slice(1)} de « ${word} »`;
      return { id: row, show: `<span>${text}</span><b>${good}</b>`, ask: text, good, also, size: 1 };
    }),
  tr: () =>
    TROUS.map((row) => {
      const holes = [...row.matchAll(/\{([^}]+)\}/g)].map((m) => m[1]);
      return {
        id: row,
        show: `<p>${row.replace(/\{([^}]+)\}/g, "<b><u>$1</u></b>")}</p>`,
        ask: row.replace(/\{[^}]+\}/g, "……") + (holes.length > 1 ? " (dans l'ordre)" : ""),
        good: holes.join(" "),
        also: holes.length > 1 ? [holes.join(", "), holes.join(",")] : [],
        size: 1,
      };
    }),
  ve: (n) => {
    const out = new Map();
    while (out.size < n) {
      const q = verbQuestion(["pr", "im", "ps", "fu", "co", "sp", "ip", "pc"]);
      out.set(q.ask, {
        id: q.ask,
        show: `<span>${q.v}, ${TENSES[q.t]}</span><b>${q.good}</b>`,
        ask: q.ask,
        good: q.good,
        also: q.also,
        size: 1,
      });
    }
    return [...out.values()];
  },
};
function drawFrItems(ep, n) {
  const all = shuf(FR_DRAW[ep](n)).sort((a, b) => frSeen.has(a.id) - frSeen.has(b.id)),
    out = [];
  let size = 0;
  if (ep === "di")
    all.sort(
      (a, b) =>
        frSeen.has(a.id) - frSeen.has(b.id) ||
        Math.abs(a.size - n / 2) - Math.abs(b.size - n / 2) + rnd(7) - 3,
    );
  for (const x of all) {
    if (size >= n) break;
    if (ep === "tr" && out.some((y) => y.good === x.good)) continue; // deux fois la même réponse : trop facile
    out.push(x);
    size += x.size;
  }
  out.forEach((x) => frSeen.add(x.id));
  return shuf(out);
}

/* ---------- déroulement ---------- */
function startFrGame(ep, o = {}) {
  clearInterval(frTimer);
  const n = o.n || frSize(ep),
    items = o.items || drawFrItems(ep, n);
  FE = {
    ep,
    n,
    tl: GAME_TIME,
    from: FE?.from,
    ...o,
    items,
    size: items.reduce((a, x) => a + x.size, 0),
    ans: items.map(() => ""),
    ph: "cd",
    t0: Date.now(),
  };
  FQ = LE = null;
  goTo("cours/fr-jeu");
  render();
  scrollTo(0, 0);
  frTimer = setInterval(frTick, 100);
}
function quitFrGame() {
  clearInterval(frTimer);
  FE = null;
}
function frPhase(ph) {
  if (ph === "rec") FE.t = Math.min(FE.tl, (Date.now() - FE.t0) / 1000);
  if (ph === "res") finishFrGame();
  FE.ph = ph;
  FE.t0 = Date.now();
  render();
  scrollTo(0, 0);
  if (ph === "rec") $("#fr0")?.focus({ preventScroll: true });
}
const recallTime = () =>
  GAME_RECALL_MIN + GAME_RECALL_EACH * (FE.ep === "di" ? FE.size / WORDS_PER_ITEM : FE.items.length);
function frTick() {
  if (!FE || !["cd", "mem", "rec"].includes(FE.ph)) return clearInterval(frTimer);
  const spent = (Date.now() - FE.t0) / 1000;
  if (FE.ph === "cd") {
    if ($("#frcd")) $("#frcd").textContent = Math.max(1, Math.ceil(GAME_COUNTDOWN - spent));
    if (spent >= GAME_COUNTDOWN) frPhase("mem");
    return;
  }
  const limit = FE.ph === "mem" ? FE.tl : recallTime(),
    left = Math.max(0, limit - spent);
  if ($("#frclk"))
    $("#frclk").textContent = `${Math.floor(Math.ceil(left) / 60)}:${pad(Math.ceil(left) % 60)}`;
  if ($("#frbar")) $("#frbar").style.width = `${(left / limit) * 100}%`;
  if (!left) frPhase(FE.ph === "mem" ? "rec" : "res");
}
/* Éléments justes d'une réponse : mot par mot pour une phrase, tout ou rien sinon. */
const frHits = (x, given) =>
  FE.ep === "di" ? rightWords(x.good, given).filter((w) => w.ok).length : +frSame(given, x.good, x.also);
function finishFrGame() {
  const s = FE.items.reduce((a, x, i) => a + frHits(x, FE.ans[i]), 0),
    e = { s, n: FE.size, t: Math.round(FE.t * 10) / 10, l: FE.tl };
  FE.before = { best: frBest(FE.ep), level: frLevel(FE.ep) };
  logEntry({ d: "fr" + FE.ep, ...e });
  FE.res = e;
  FM?.done.push({ t: FR_GAMES[FE.ep].n, s, n: FE.size });
}

/* ---------- écrans ---------- */
const frTop = (action, label) =>
  `<div class="sdtop"><b id="frclk"></b><span class="tr"><i id="frbar" style="width:100%"></i></span><button class="b p" data-a="${action}">${label}</button></div>`;
function frGameV() {
  const { ep, ph } = FE;
  if (ph === "bilan") return `<div class="st lesson">${frIntenseEndV()}</div>`;
  const d = FR_GAMES[ep];
  if (ph === "cd")
    return `<div class="st lesson"><h1>${d.n}</h1><p>${FE.size} ${d.u}, ${FE.tl < 60 ? FE.tl + " secondes" : plural(FE.tl / 60, "minute")} pour mémoriser.</p><div class="big" id="frcd" aria-live="polite">${GAME_COUNTDOWN}</div><div><button class="b" data-a="frquit">Arrêter</button></div></div>`;
  if (ph === "mem")
    return `<div class="st lesson">${frTop("frdone", "J'ai fini")}<h2>Mémorise ${FE.size} ${d.u}</h2><ol class="pairs">${FE.items.map((x) => `<li><div>${x.show}</div></li>`).join("")}</ol><div class="r"><button class="b p" data-a="frdone">J'ai fini, j'écris</button><button class="b" data-a="frquit">Arrêter</button></div></div>`;
  if (ph === "rec")
    return `<div class="st lesson">${frTop("frcheck", "Valider")}<h2>Écris de mémoire</h2><p>Les accents comptent.</p><ol class="pairs">${FE.items.map((x, i) => `<li><label>${x.ask}<input type="text" id="fr${i}" data-fr="${i}" value="${esc(FE.ans[i])}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next"></label></li>`).join("")}</ol><div class="r"><button class="b p" data-a="frcheck">Valider</button><button class="b" data-a="frquit">Arrêter</button></div></div>`;
  return `<div class="st lesson">${frGameEndV()}</div>`;
}
function frGameEndV() {
  const { ep, items, ans, res, before, tl } = FE,
    { s, n, t } = res,
    level = frLevel(ep),
    missed = items.map((x, i) => ({ x, given: ans[i] })).filter(({ x, given }) => frHits(x, given) < x.size),
    news = [
      level > before.level && `Niveau ${level} réussi.`,
      s === n && tl > GAME_TIME && "Pour gagner un niveau, joue en une minute.",
      before.best &&
        tl <= GAME_TIME &&
        (better(res, before.best)
          ? "Nouveau record."
          : `Ton record : ${before.best.s} sur ${before.best.n}.`),
    ].filter(Boolean);
  return `<div class="box st"><h1>${s === n ? "Sans faute" : FR_GAMES[ep].n}</h1><div class="big">${s}<span style="font-size:.45em"> / ${n}</span></div><p>Mémorisé en ${sec(t)}. ${news.join(" ")}</p><div class="r">${frAfterV(`<button class="b p" data-a="fragame">Rejouer</button>${missed.length ? '<button class="b" data-a="frsame">Refaire les mêmes</button>' : ""}`)}</div></div>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ x, given }) => `<li><p>${x.ask}</p><p>${ep === "di" ? wordsV(x.good, given) : `<b>${esc(x.good)}</b>`}</p><p class="m">Tu as écrit : ${esc(given || "rien")}</p></li>`).join("")}</ol></section>` : ""}`;
}
Object.assign(act, {
  frgo(ep) {
    startFrGame(ep);
  },
  frdone() {
    if (FE?.ph === "mem") frPhase("rec");
  },
  frcheck(_, b) {
    if (FE?.ph !== "rec" || Date.now() - FE.t0 < DOUBLE_TAP_MS) return;
    const empty = FE.ans.filter((x) => !x.trim()).length;
    if (empty && b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = `Valider avec ${plural(empty, "vide")} ?`;
      return;
    }
    frPhase("res");
  },
  fragame() {
    const { ep, tl, from } = FE;
    startFrGame(ep, { tl, from });
  },
  frsame() {
    const { ep, tl, from, items, n } = FE;
    startFrGame(ep, { tl, from, items, n });
  },
});
document.addEventListener("input", (e) => {
  if (e.target.dataset.fr && FE) FE.ans[+e.target.dataset.fr] = e.target.value;
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || !e.target.dataset?.fr) return;
  e.preventDefault();
  $("#fr" + (+e.target.dataset.fr + 1))?.focus();
});
