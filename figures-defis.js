/* Figures de style, 5e partie : cinq défis de mémoire, dans les conditions des images de l'accueil.
   Trois secondes, une minute pour mémoriser, puis on remet chaque étiquette à sa place.
   Partie en cours : FJ = { ep, n, tl, ph: "cd" | "mem" | "rec" | "res", t0, items, bank, put, at, from }.
   Un élément : { id, show: à mémoriser, slot: repère du rappel, tag: étiquette à replacer }. */
const FIG_STEPS = [4, 6, 8, 10, 12, 15, 18, 20, 25, 30];
const FIG_GAMES = {
  su: {
    n: "Suite de figures",
    glyph: "1→9",
    u: "figures",
    c: "#ffb59e",
    how: "Retiens les figures dans l'ordre, comme les images. Puis remets-les en place.",
    L: FIG_STEPS,
  },
  pa: {
    n: "Exemples et figures",
    glyph: "«»",
    u: "exemples",
    c: "#ffe28a",
    how: "Chaque exemple porte le nom de sa figure. Retiens les paires, puis remets les noms.",
    L: FIG_STEPS,
  },
  ex: {
    n: "Quel exemple ?",
    long: true, // étiquettes longues : une par ligne
    glyph: "?«»",
    u: "exemples",
    c: "#9fc0ff",
    how: "Retiens l'exemple donné pour chaque figure, puis retrouve-le.",
    L: FIG_STEPS,
  },
  de: {
    n: "Définitions",
    glyph: "=",
    u: "définitions",
    c: "#d3c1ff",
    how: "Associe chaque définition à son nom, puis replace les noms.",
    L: FIG_STEPS,
  },
  au: {
    n: "Qui l'a écrit ?",
    glyph: "✎",
    u: "citations",
    c: "#9fe8d0",
    how: "Retiens l'auteur de chaque citation célèbre, puis remets les auteurs.",
    L: FIG_STEPS,
  },
};
const FJ_KEYS = Object.keys(FIG_GAMES),
  FJ_RECALL = 240, // secondes de rappel, au plus
  FJ_RECALL_EACH = 12;
let FJ = null,
  fjTimer = null;
const fjSeen = new Set(); // éléments déjà vus pendant cette visite : les autres d'abord
const figGameLogs = (ep, f = "fs") => figCount(f + ep).filter((e) => e.l <= GAME_TIME);
const figGameLevel = (ep, f) => {
  const top = Math.max(
    0,
    ...figGameLogs(ep, f)
      .filter((e) => e.s === e.n)
      .map((e) => e.n),
  );
  return FIG_STEPS.filter((x) => x <= top).length;
};
const figGameSize = (ep, f) => FIG_STEPS[Math.min(9, figGameLevel(ep, f))];
const figGameBest = (ep, f) => figGameLogs(ep, f).reduce((b, e) => (better(e, b) ? e : b), null);

/* Familles de défis à étiquettes : figures (fs) ici, pays (pm) dans pays-defis.js. */
const TAG_FAMILIES = {};
const fjGame = () => TAG_FAMILIES[FJ.f].games[FJ.ep];

/* ---------- tirage ---------- */
const FJ_DRAW = {
  su: (f) => ({ id: f.id, show: `<b>${f.n}</b><span>${esc(f.art)}</span>`, slot: "", tag: f.n }),
  pa: (f) => {
    const e = pick(f.ex);
    return { id: f.id, show: `<span>${figQuote(e)}</span><b>${f.n}</b>`, slot: figQuote(e), tag: f.n };
  },
  ex: (f) => {
    const e = pick(f.ex);
    return {
      id: f.id,
      show: `<b>${f.n}</b><span>${figQuote(e)}</span>`,
      slot: `<b>${f.n}</b>`,
      tag: figQuote(e),
    };
  },
  de: (f) => ({ id: f.id, show: `<span>${f.d}</span><b>${f.n}</b>`, slot: f.d, tag: f.n }),
};
// Ces fiches décrivent une œuvre au lieu de la citer : pas de question d'auteur.
const NOT_QUOTED = ["digression", "pastiche", "calligramme", "epanode", "anagramme", "motvalise"];
const QUOTES = FIGURES.filter((f) => !NOT_QUOTED.includes(f.id))
  .flatMap((f) =>
    f.ex
      .filter((e) => e.by && !e.by.startsWith("d'après"))
      .map((e) => ({ t: e.t, who: e.by.split(", ")[0] })),
  )
  .filter((q, i, all) => all.findIndex((x) => x.t === q.t) === i);
function drawFigItems(ep, n) {
  const fresh = (list, id) => shuf(list).sort((a, b) => fjSeen.has(ep + id(a)) - fjSeen.has(ep + id(b)));
  let items;
  if (ep === "au") {
    const list = fresh(QUOTES, (q) => q.t),
      names = new Set(),
      first = list.filter((q) => !names.has(q.who) && names.add(q.who)); // un auteur par citation tant que possible
    items = [...first, ...list.filter((q) => !first.includes(q))].slice(0, n).map((q) => ({
      id: q.t,
      show: `<span>${figQuote(q)}</span><b>${q.who}</b>`,
      slot: figQuote(q),
      tag: q.who,
    }));
  } else
    items = fresh(figPool(Math.max(24, Math.ceil(n * 1.5))), (f) => f.id)
      .slice(0, n)
      .map(FJ_DRAW[ep]);
  items.forEach((x) => fjSeen.add(ep + x.id));
  return shuf(items);
}

TAG_FAMILIES.fs = { games: FIG_GAMES, draw: drawFigItems };

/* ---------- déroulement ---------- */
function startFigGame(ep, o = {}) {
  clearInterval(fjTimer);
  const f = o.f || "fs",
    n = o.n || figGameSize(ep, f),
    items = o.items || TAG_FAMILIES[f].draw(ep, n);
  FJ = {
    f,
    ep,
    n,
    tl: GAME_TIME,
    from: FJ?.from,
    ...o,
    items,
    bank: shuf(items.map((x) => x.tag)), // étiquettes, chacune une fois
    put: items.map(() => -1), // rang de l'étiquette posée
    at: 0,
    ph: "cd",
    t0: Date.now(),
  };
  FQS = WQ = LE = null;
  goTo(`cours/${f}-jeu`);
  render();
  scrollTo(0, 0);
  fjTimer = setInterval(figGameTick, 100);
}
function quitFigGame() {
  clearInterval(fjTimer);
  FJ = null;
}
function figPhase(ph) {
  if (ph === "rec") FJ.t = Math.min(FJ.tl, (Date.now() - FJ.t0) / 1000);
  if (ph === "res") finishFigGame();
  FJ.ph = ph;
  FJ.t0 = Date.now();
  render();
  scrollTo(0, 0);
}
const figRecall = () => Math.max(FJ_RECALL, FJ_RECALL_EACH * FJ.items.length);
function figGameTick() {
  if (!FJ || !["cd", "mem", "rec"].includes(FJ.ph)) return clearInterval(fjTimer);
  const spent = (Date.now() - FJ.t0) / 1000;
  if (FJ.ph === "cd") {
    if ($("#fjcd")) $("#fjcd").textContent = Math.max(1, Math.ceil(GAME_COUNTDOWN - spent));
    if (spent >= GAME_COUNTDOWN) figPhase("mem");
    return;
  }
  const limit = FJ.ph === "mem" ? FJ.tl : figRecall(),
    left = Math.max(0, limit - spent);
  if ($("#fjclk"))
    $("#fjclk").textContent = `${Math.floor(Math.ceil(left) / 60)}:${pad(Math.ceil(left) % 60)}`;
  if ($("#fjbar")) $("#fjbar").style.width = `${(left / limit) * 100}%`;
  if (!left) figPhase(FJ.ph === "mem" ? "rec" : "res");
}
const figPutRight = (i) => FJ.bank[FJ.put[i]] === FJ.items[i].tag;
function finishFigGame() {
  const s = FJ.items.filter((_, i) => figPutRight(i)).length,
    e = { s, n: FJ.items.length, t: Math.round(FJ.t * 10) / 10, l: FJ.tl };
  FJ.before = { best: figGameBest(FJ.ep, FJ.f), level: figGameLevel(FJ.ep, FJ.f) };
  logEntry({ d: FJ.f + FJ.ep, ...e });
  FJ.res = e;
}

/* ---------- écrans ---------- */
const figTop = (action, label) =>
  `<div class="sdtop"><b id="fjclk"></b><span class="tr"><i id="fjbar" style="width:100%"></i></span><button class="b p" data-a="${action}">${label}</button></div>`;
function figGameV() {
  const { ph, items, tl } = FJ,
    d = fjGame();
  if (ph === "cd")
    return `<div class="st lesson"><h1>${d.n}</h1><p>${items.length} ${d.u}, ${tl < 60 ? tl + " secondes" : plural(tl / 60, "minute")} pour mémoriser.</p><div class="big" id="fjcd" aria-live="polite">${GAME_COUNTDOWN}</div><div><button class="b" data-a="fsquit">Arrêter</button></div></div>`;
  if (ph === "mem")
    return `<div class="st lesson">${figTop("fjdone", "J'ai fini")}<h2>Mémorise ${items.length} ${d.u}</h2><ol class="pairs">${items.map((x) => `<li><div>${x.show}</div></li>`).join("")}</ol><div class="r"><button class="b p" data-a="fjdone">J'ai fini, je replace</button><button class="b" data-a="fsquit">Arrêter</button></div></div>`;
  if (ph === "rec") return `<div class="st lesson">${figRecallV()}</div>`;
  return `<div class="st lesson">${figGameEndV()}</div>`;
}
/* Les cases à remplir, puis les étiquettes qui restent, toujours visibles en bas de l'écran. */
function figRecallV() {
  const { items, bank, put, at } = FJ;
  return `${figTop("fjcheck", "Valider")}<h2>Remets chaque étiquette</h2><p>Touche une case, puis l'étiquette. Touche une case remplie pour la vider.</p><ol class="pairs slots">${items
    .map(
      (x, i) =>
        `<li class="${i === at ? "on" : ""}"><button data-a="fjslot:${i}" ${i === at ? 'aria-current="true"' : ""}>${x.slot ? `<span>${x.slot}</span>` : ""}<b>${put[i] < 0 ? "…" : esc(bank[put[i]])}</b></button></li>`,
    )
    .join("")}</ol><div class="tags ${fjGame().long ? "long" : ""}" id="fjtags">${bank
    .map((t, i) => (put.includes(i) ? "" : `<button data-a="fjtag:${i}">${esc(t)}</button>`))
    .join("")}</div>`;
}
function figGameEndV() {
  const { f, ep, items, res, before, tl, put, bank } = FJ,
    { s, n, t } = res,
    level = figGameLevel(ep, f),
    missed = items.map((x, i) => ({ x, i })).filter(({ i }) => !figPutRight(i)),
    news = [
      level > before.level && `Niveau ${level} réussi.`,
      s === n && tl > GAME_TIME && "Pour gagner un niveau, joue en une minute.",
      before.best &&
        tl <= GAME_TIME &&
        (better(res, before.best)
          ? "Nouveau record."
          : `Ton record : ${before.best.s} sur ${before.best.n}.`),
    ].filter(Boolean);
  return `<div class="box st"><h1>${s === n ? "Sans faute" : fjGame().n}</h1><div class="big">${s}<span style="font-size:.45em"> / ${n}</span></div><p>Mémorisé en ${sec(t)}. ${news.join(" ")}</p><div class="r"><button class="b p" data-a="fjagain">Rejouer</button>${missed.length ? '<button class="b" data-a="fjsame">Refaire les mêmes</button>' : ""}<button class="b" data-a="fsquit">Terminer</button></div></div>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(({ x, i }) => `<li><p>${x.slot || `Place ${i + 1}`}</p><p><b>${esc(x.tag)}</b></p><p class="m">Tu as mis : ${esc(bank[put[i]] || "rien")}</p></li>`).join("")}</ol></section>` : ""}`;
}
/* Redessine sans perdre la place dans la page ni dans les étiquettes. */
function figRedraw() {
  const y = scrollY,
    tags = $("#fjtags")?.scrollTop || 0;
  render();
  scrollTo(0, y);
  if ($("#fjtags")) $("#fjtags").scrollTop = tags;
  document.querySelector(".slots .on")?.scrollIntoView({ block: "nearest" });
}
Object.assign(act, {
  fjgo(ep) {
    startFigGame(ep);
  },
  fjdone() {
    if (FJ?.ph === "mem") figPhase("rec");
  },
  fjslot(i) {
    if (FJ?.ph !== "rec") return;
    FJ.put[+i] = -1;
    FJ.at = +i;
    figRedraw();
  },
  fjtag(i) {
    if (FJ?.ph !== "rec" || FJ.at < 0 || FJ.put.includes(+i)) return;
    FJ.put[FJ.at] = +i;
    const after = FJ.put.indexOf(-1, FJ.at);
    FJ.at = after < 0 ? FJ.put.indexOf(-1) : after; // case vide suivante, sinon la première, sinon aucune
    figRedraw();
  },
  fjcheck(_, b) {
    if (FJ?.ph !== "rec" || Date.now() - FJ.t0 < DOUBLE_TAP_MS) return;
    const empty = FJ.put.filter((x) => x < 0).length;
    if (empty && b && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = `Valider avec ${plural(empty, "vide")} ?`;
      return;
    }
    figPhase("res");
  },
  fjagain() {
    const { f, ep, tl, from } = FJ;
    startFigGame(ep, { f, tl, from });
  },
  fjsame() {
    const { f, ep, tl, from, items, n } = FJ;
    startFigGame(ep, { f, tl, from, items: fjGame().inOrder ? items : shuf(items), n });
  },
});
