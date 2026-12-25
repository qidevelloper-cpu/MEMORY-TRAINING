/* Soins infirmiers en compétition : un temps pour mémoriser, puis on restitue tout, sans correction avant la fin.
   Même esprit que les six épreuves de l'accueil : quantité, chronomètre, dix niveaux, records.
   Journal : { d: "sd" + épreuve, s: justes, n: total, t: secondes de mémorisation, l: temps choisi, p: points }. */
const DEFIS = {
  no: { n: "Notions", glyph: "?", d: "Un indice, une réponse. Comme les paires d'un championnat." },
  li: { n: "Listes", glyph: "1", d: "Des listes entières, dans l'ordre." },
  ta: { n: "Tableaux", glyph: "▦", d: "Insertions, enzymes, nerfs : toute une colonne à remettre." },
  sc: { n: "Schémas", glyph: "✎", d: "Les noms sur le dessin, puis le dessin muet." },
  fi: { n: "Fiche éclair", glyph: "⚡", d: "L'essentiel d'une fiche, puis tous ses mots-clés." },
};
const DEFI_KEYS = Object.keys(DEFIS),
  DEFI_LEVELS = [5, 8, 10, 12, 15, 18, 22, 26, 30, 40], // éléments à retenir sans faute pour chaque niveau
  DEFI_TIMES = [60, 120, 180, 300],
  LEVEL_TIME = 120, // un niveau se gagne en deux minutes au plus
  COUNTDOWN = 3,
  RECALL_MIN = 180,
  RECALL_EACH = 12, // secondes de rappel par élément
  POINTS_EACH = 10,
  SCOPE_MIN = 3; // fiches apprises avant de proposer « mes fiches apprises »
// Partie en cours : { ep, n, tl, ph: "cd" | "mem", t0, units, tour }. Le rappel est une série (SI, mode « defi »).
let SD = null,
  defiTimer = null;
const lastUnits = new Set(); // éléments déjà tirés pendant cette visite : les autres passent d'abord

/* ---------- réglages, niveaux, records ---------- */
const defiPref = () => ({ scope: "tout", tl: LEVEL_TIME, how: "choix", ...(S.pref.v.sd || {}) });
const saveDefi = (o) => save("pref", { ...S.pref.v, sd: { ...defiPref(), ...o } });
const defiLogs = (ep) => S.log.filter((e) => !e.x && e.d === "sd" + ep);
const defiLevel = (ep) => {
  const top = Math.max(
    0,
    ...defiLogs(ep)
      .filter((e) => e.s === e.n && e.l <= LEVEL_TIME)
      .map((e) => e.n),
  );
  return DEFI_LEVELS.filter((x) => x <= top).length;
};
const defiSize = (ep) => DEFI_LEVELS[Math.min(DEFI_LEVELS.length - 1, defiLevel(ep))];
const defiBest = (ep) => Math.max(0, ...defiLogs(ep).map((e) => e.p || 0));
/* Dix points par élément juste. Sans faute, la part de temps gagnée s'ajoute : deux fois plus de points au mieux. */
function defiPoints({ s, n, t, l }) {
  const base = s * POINTS_EACH;
  return s === n ? base + Math.round(base * Math.max(0, 1 - t / l)) : base;
}
function defiSheets() {
  const { scope } = defiPref();
  if (scope === "vu" && sheetsKnown().length) return sheetsKnown();
  return allSheets.filter((x) => scope === "tout" || x.c.id === scope || x.key === scope);
}

/* ---------- tirage ---------- */
/* Une notion : question courte et réponse. Les « qui suis-je » et chaque ligne des tableaux. */
function notionsOf(x) {
  const rows = (x.f.a || []).flatMap(([title, head, lines]) =>
    lines.flatMap((r) =>
      r.slice(1).map((v, j) => ({
        ask: `${title.replace(/ \?$/, "")}. ${r[0]} : ${head[j + 1].toLowerCase()} ?`,
        good: v,
        near: lines.map((y) => y[j + 1]),
      })),
    ),
  );
  return [...(x.f.q || []).map(([ask, good]) => ({ ask, good, near: [] })), ...rows].map((o) => ({
    id: x.key + o.ask,
    size: 1,
    make: () => notionQ(x, o),
    show: `<li><span>${esc(o.ask)}</span><b>${esc(o.good)}</b></li>`,
  }));
}
function notionQ(x, { ask, good, near }) {
  const say = `Réponse : ${good}.`;
  if (defiPref().how === "ecrire") return { key: x.key, kind: "write", type: "notion", ask, good, say };
  const same = lookalikes(good, near),
    rest = lookalikes(
      good,
      x.c.f.flatMap((f) => (f.q || []).map((q) => q[1])),
      same.join(" "),
    );
  return choiceQ(x, "notion", ask, good, [...same, ...rest].slice(0, CHOICES - 1), say);
}
const unitBox = (x, body) => `<div class="box st read">${body}<p class="m">${x.f.t}</p></div>`;
/* Éléments d'une épreuve : { id, size: nombre d'éléments, make: question du rappel, show: ce qu'on mémorise }. */
const DEFI_UNITS = {
  no: notionsOf,
  li: (x) =>
    (x.f.l || []).map((l) => ({
      id: x.key + l[0],
      size: l[1].length,
      make: () => listQ(x, l),
      show: unitBox(x, sheetList(l)),
    })),
  ta: (x) =>
    (x.f.a || []).map((a) => ({
      id: x.key + a[0],
      size: a[2].length,
      make: () => tableQ(x, a),
      show: unitBox(x, sheetTable(a)),
    })),
  sc: (x) =>
    schemasOf(x).map((s) => ({
      id: s.id,
      size: s.pts.length,
      make: () => schemaQ(x, s),
      show: unitBox(x, `<h3>${s.t}</h3>${schemaSvg(s)}${schemaLegend(s)}`),
    })),
  fi: (x) => [
    {
      id: x.key,
      size: x.f.e.flatMap(keywords).length,
      make: () => clozeQ(x, x.f.e, 3),
      show: unitBox(x, `<h3>${x.f.t}</h3><ul>${x.f.e.map((s) => `<li>${boldText(s)}</li>`).join("")}</ul>`),
    },
  ],
};
/* Tire des éléments jusqu'à la quantité voulue, les moins vus d'abord. Choix trop petit : on prend dans les six cours. */
function drawUnits(ep, n) {
  const from = (sheets) => sheets.flatMap(DEFI_UNITS[ep]),
    mine = from(defiSheets()),
    all = mine.length ? mine : from(allSheets),
    order = shuf(all).sort((a, b) => lastUnits.has(a.id) - lastUnits.has(b.id)),
    out = [];
  let size = 0;
  for (const u of order) {
    if (size >= n) break;
    out.push(u);
    size += u.size;
  }
  out.forEach((u) => lastUnits.add(u.id));
  return out;
}
/* Réponse écrite acceptée : sans accents ni article, une lettre d'écart au plus, ou l'autre nom de la même chose. */
function sameAnswer(good, given) {
  const bare = (t) => norm(t.replace(/^\s*(les?|la|l['’]|une?|des?|du|nerfs?|muscles?|canal|os)\s*/i, "")),
    a = bare(good),
    b = bare(given);
  return (
    !!b && (a === b || norm(good) === norm(given) || twins(a).includes(b) || (a.length > 4 && lev1(a, b)))
  );
}

/* ---------- déroulement ---------- */
function startDefi(ep, o = {}) {
  quitDefi(true);
  const n = o.n || defiSize(ep);
  SD = {
    ep,
    n,
    tl: defiPref().tl,
    tour: null,
    from: "cours/si-defi", // où revenir à la fin
    ph: "cd",
    t0: Date.now(),
    ...o,
    units: o.units || drawUnits(ep, n),
  };
  SI = null;
  goTo("cours/si-defi");
  render();
  scrollTo(0, 0);
  defiTimer = setInterval(defiTick, 100);
}
function quitDefi(keep) {
  clearInterval(defiTimer);
  if (!keep) SD = null;
}
function defiTick() {
  if (!SD || !["cd", "mem"].includes(SD.ph)) return clearInterval(defiTimer);
  const spent = (Date.now() - SD.t0) / 1000;
  if (SD.ph === "cd") {
    if ($("#sdcd")) $("#sdcd").textContent = Math.max(1, Math.ceil(COUNTDOWN - spent));
    if (spent < COUNTDOWN) return;
    SD.ph = "mem";
    SD.t0 = Date.now();
    render();
    scrollTo(0, 0);
    return;
  }
  const left = Math.max(0, SD.tl - spent);
  if ($("#sdclk")) $("#sdclk").textContent = `${Math.floor(left / 60)}:${pad(Math.floor(left % 60))}`;
  if ($("#sdbar")) $("#sdbar").style.width = `${(left / SD.tl) * 100}%`;
  if (!left) recallDefi();
}
/* Fin de la mémorisation : le rappel commence, avec son propre temps. */
function recallDefi() {
  clearInterval(defiTimer);
  SD.t = Math.min(SD.tl, (Date.now() - SD.t0) / 1000);
  SD.ph = "rec";
  SD.total = SD.units.reduce((a, u) => a + u.size, 0);
  openSeries({
    mode: "defi",
    qs: shuf(SD.units).map((u) => u.make()),
    limit: Math.max(RECALL_MIN, SD.total * RECALL_EACH),
    from: "si-defi",
  });
  startLimit();
  $("#siw")?.focus({ preventScroll: true });
}
function finishDefi() {
  const s = SI.results.reduce((a, r) => a + r.hits, 0),
    e = { s, n: SD.total, t: Math.round(SD.t * 10) / 10, l: SD.tl },
    before = { best: defiBest(SD.ep), level: defiLevel(SD.ep) },
    p = defiPoints(e);
  logEntry({ d: "sd" + SD.ep, ...e, p });
  SD.res = { ...e, p, before };
  SD.ph = "res";
  if (!SD.tour) return;
  SD.tour.done.push(SD.res);
  if (SD.tour.done.length === DEFI_KEYS.length) {
    const sum = (k) => SD.tour.done.reduce((a, r) => a + r[k], 0);
    SD.tour.before = defiBest("tour");
    logEntry({ d: "sdtour", s: sum("s"), n: sum("n"), t: Math.round(sum("t")), l: sum("l"), p: sum("p") });
  }
}

/* ---------- pages ---------- */
function defiHomeV() {
  const p = defiPref(),
    scopes = [
      ["tout", "Les six cours"],
      ...(sheetsKnown().length >= SCOPE_MIN ? [["vu", "Mes fiches apprises"]] : []),
      ...SOINS.map((c) => [c.id, c.t]),
      ...(findSheet(p.scope) ? [[p.scope, "Fiche : " + findSheet(p.scope).f.t]] : []),
    ],
    seg = (key, list, now) =>
      `<div class="seg">${list.map(([v, t]) => `<button data-a="sdset:${key}.${v}" aria-pressed="${v === now}">${t}</button>`).join("")}</div>`,
    tour = defiBest("tour");
  return `<div class="st" style="gap:44px">${back("cours/si", "Soins infirmiers")}${pageHead("cours", "Compétition", "Mémorise vite, restitue juste.")}
  <section class="st"><h2>Le tournoi</h2><p>Les cinq épreuves à la suite, vingt minutes environ. ${tour ? `Ton record : <b>${fmt(tour)} points</b>.` : "Ton adversaire : ton propre record."}</p><div><button class="b p big1" data-a="sdtour">Commencer le tournoi</button></div></section>
  <section class="st"><h2>Les cinq épreuves</h2><div class="menu">${DEFI_KEYS.map((k) => {
    const lv = defiLevel(k),
      best = defiBest(k);
    return tile({
      go: "sdgo:" + k,
      glyph: DEFIS[k].glyph,
      t: DEFIS[k].n,
      d: `${lv === DEFI_LEVELS.length ? "Dix niveaux réussis" : `Niveau ${lv + 1} : ${defiSize(k)} éléments sans faute`}${best ? `. Record ${fmt(best)} points` : ""}`,
      bar: lv / DEFI_LEVELS.length,
    });
  }).join("")}</div></section>
  <section class="st"><h2>Mes réglages</h2><label class="st" style="gap:6px"><b>Je mémorise</b><select id="sdscope">${scopes.map(([v, t]) => `<option value="${v}" ${v === p.scope ? "selected" : ""}>${t}</option>`).join("")}</select></label>
  <h3>Temps de mémorisation</h3>${seg(
    "tl",
    DEFI_TIMES.map((t) => [t, t / 60 + " min"]),
    p.tl,
  )}<h3>Épreuve Notions</h3>${seg(
    "how",
    [
      ["choix", "Choisir la réponse"],
      ["ecrire", "Écrire la réponse"],
    ],
    p.how,
  )}
  <details><summary>Comment marchent les points</summary><p>Dix points par élément juste. Si tout est juste, le temps que tu n'as pas utilisé ajoute des points, jusqu'à deux fois plus. Un sans-faute en ${LEVEL_TIME / 60} minutes ou moins ouvre le niveau suivant.</p><p>Comme en championnat : une image vive par notion, posée dans un lieu de ton palais. Lis une fois lentement, puis repasse plus vite.</p></details></section>
  ${defiProgressV()}</div>`;
}
/* Vitesse et points récents, toutes épreuves réunies. */
function defiProgressV() {
  const all = S.log
    .filter((e) => !e.x && DEFI_KEYS.includes(e.d.slice(2)) && e.d.startsWith("sd"))
    .slice(-20);
  if (!all.length) return "";
  const top = Math.max(1, ...all.map((e) => e.p)),
    pace = (l) => {
      const right = l.reduce((a, e) => a + e.s, 0);
      return right ? l.reduce((a, e) => a + e.t, 0) / right : 0;
    },
    half = Math.floor(all.length / 2),
    say = (x) => x.toFixed(1).replace(".", ",") + " s";
  return `<section class="st"><h2>Mes progrès</h2><div class="ch">${all.map((e) => `<i class="${e.s === e.n ? "f" : ""}" style="height:${(e.p / top) * 100}%" title="${DEFIS[e.d.slice(2)].n} : ${e.p} points"></i>`).join("")}</div><p class="m">Points de tes ${all.length} dernières épreuves. En jaune : sans faute.</p><p>Vitesse : <b>${say(pace(all.slice(half)))}</b> par élément juste${half > 1 ? `, contre ${say(pace(all.slice(0, half)))} avant` : ""}.</p></section>`;
}
const tourStep = () =>
  SD.tour ? `Tournoi, épreuve ${DEFI_KEYS.indexOf(SD.ep) + 1} sur ${DEFI_KEYS.length}. ` : "";
function defiPlayV() {
  const size = SD.units.reduce((a, u) => a + u.size, 0);
  if (SD.ph === "cd")
    return `<div class="st lesson"><h1>${DEFIS[SD.ep].n}</h1><p>${tourStep()}${size} éléments, ${SD.tl < 60 ? SD.tl + " secondes" : plural(SD.tl / 60, "minute")} pour mémoriser.</p><div class="big" id="sdcd" aria-live="polite">${COUNTDOWN}</div><div><button class="b" data-a="sdquit">Arrêter</button></div></div>`;
  if (SD.ph !== "mem") return defiHomeV();
  const body = SD.units.map((u) => u.show).join("");
  return `<div class="st lesson"><div class="sdtop"><b id="sdclk"></b><span class="tr"><i id="sdbar" style="width:100%"></i></span><button class="b p" data-a="sddone">J'ai fini</button></div><h2>Mémorise ${size} éléments</h2>${SD.ep === "no" ? `<ol class="pairs">${body}</ol>` : body}<div class="r"><button class="b p" data-a="sddone">J'ai fini, je restitue</button><button class="b" data-a="sdquit">Arrêter</button></div></div>`;
}
function defiEndV() {
  const { s, n, t, l, p, before } = SD.res,
    level = defiLevel(SD.ep),
    missed = SI.results.filter((r) => r.hits < r.size),
    unseen = SI.qs.length - SI.results.length,
    news = [
      level > before.level && `Niveau ${level} réussi.`,
      p > before.best && before.best && `Nouveau record, l'ancien était de ${fmt(before.best)} points.`,
      p <= before.best && `Ton record : ${fmt(before.best)} points.`,
      unseen && `Temps écoulé : ${plural(unseen, "question sans réponse", "questions sans réponse")}.`,
    ].filter(Boolean),
    tour = SD.tour,
    over = tour?.done.length === DEFI_KEYS.length,
    next = tour && !over && DEFI_KEYS[tour.done.length];
  return `<div class="box st"><h1>${s === n ? "Sans faute" : DEFIS[SD.ep].n}</h1><div class="big">${fmt(p)}<span style="font-size:.45em"> points</span></div><p><b>${s} sur ${n}</b> justes, mémorisés en ${Math.round(t)} s sur ${l} s${s ? `, soit ${(t / s).toFixed(1).replace(".", ",")} s par élément` : ""}. ${news.join(" ")}</p>
  <div class="r">${next ? `<button class="b p" data-a="sdnext">Épreuve suivante : ${DEFIS[next].n}</button>` : tour ? "" : `<button class="b p" data-a="sdagain">Rejouer</button>${missed.length ? '<button class="b" data-a="sdsame">Refaire les mêmes</button>' : ""}`}<button class="b" data-a="sdquit">${tour && !over ? "Quitter le tournoi" : "Terminer"}</button></div></div>
  ${over ? tourEndV(tour) : ""}${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(missedV).join("")}</ol></section>` : ""}`;
}
function tourEndV({ done, before }) {
  const total = done.reduce((a, r) => a + r.p, 0);
  return `<section class="st"><h2>Tournoi terminé</h2><div class="big">${fmt(total)}<span style="font-size:.45em"> points</span></div><p>${total > before ? (before ? `Nouveau record, l'ancien était de ${fmt(before)}.` : "Ton premier score : c'est lui qu'il faudra battre.") : `Ton record reste ${fmt(before)}.`}</p><table><tbody>${done.map((r, i) => `<tr><td>${DEFIS[DEFI_KEYS[i]].n}</td><td>${r.s} / ${r.n}</td><td>${fmt(r.p)} points</td></tr>`).join("")}</tbody></table></section>`;
}
/* Épreuve conseillée chaque jour, du lundi au samedi : les cinq épreuves, puis le tournoi. */
function defiOfDay() {
  const wd = weekday(today());
  if (wd === 6) return null;
  const k = DEFI_KEYS[wd];
  return k
    ? { t: `Compétition : ${DEFIS[k].n}`, a: "sdgo:" + k, ok: doneToday("sd" + k), s: "soins" }
    : { t: "Compétition : le tournoi", a: "sdtour", ok: doneToday("sdtour"), s: "soins" };
}
Object.assign(act, {
  sdgo(ep) {
    startDefi(ep);
  },
  sdsheet(key) {
    const u = DEFI_UNITS.fi(findSheet(key));
    startDefi("fi", { units: u, n: u[0].size });
  },
  sdtour() {
    startDefi(DEFI_KEYS[0], { tour: { done: [] } });
  },
  sdnext() {
    startDefi(DEFI_KEYS[SD.tour.done.length], { tour: SD.tour });
  },
  sdagain() {
    const { ep, tl, from } = SD;
    startDefi(ep, { tl, from });
  },
  sdsame() {
    const { ep, tl, from, units, n } = SD;
    startDefi(ep, { tl, from, units, n });
  },
  sddone() {
    if (SD?.ph === "mem") recallDefi();
  },
  sdquit() {
    const from = SD?.from || "cours/si-defi";
    clearInterval(examTimer);
    quitDefi();
    SI = null;
    goTo(from);
    render();
    scrollTo(0, 0);
  },
  sdset(x) {
    const [k, v] = x.split(".");
    saveDefi({ [k]: k === "tl" ? +v : v });
    render();
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id !== "sdscope") return;
  saveDefi({ scope: e.target.value });
  render();
});
