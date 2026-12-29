/* Memory Training : logique de l'application. */

const $ = (s) => document.querySelector(s),
  A = $("#app"),
  esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt() + ";");
const PHOTO_TIMEOUT_MS = 25000,
  DOUBLE_TAP_MS = 700,
  RECALL_S = 240;
const rnd = (n) => Math.floor(Math.random() * n),
  shuf = (a) => {
    a = [...a];
    for (let i = a.length; i > 1; ) {
      const j = rnd(i--);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  pick = (a) => a[rnd(a.length)];
const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/g, "oe")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const pad = (n) => String(n).padStart(2, "0"),
  day = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const sec = (t) => t.toFixed(2).replace(".", ",") + " s";

/* ---------- stockage : appareil + compte ---------- */
let S = {
    log: [],
    pref: { t: 0, v: {} },
    pal: { t: 0, v: [] },
    tab: { t: 0, v: {} },
    seen: { t: 0, v: {} },
    docs: {},
  },
  remote = {},
  put = null,
  sync = "local",
  q = Promise.resolve();
try {
  const x = JSON.parse(localStorage.getItem("palais1"));
  if (x && x.log) S = { ...S, ...x };
} catch {
  // Sauvegarde illisible : on la met de côté avant que la suivante ne l'écrase.
  try {
    localStorage.setItem("palais1-illisible", localStorage.getItem("palais1") || "");
  } catch (e) {
    console.warn("Stockage du navigateur indisponible", e);
  }
}
const KEYS = ["pref", "pal", "tab", "seen"];
const fmt = (x) => x.toLocaleString("fr-FR");
const sig = (l) =>
  l
    .map((e) => e.i + (e.x ? 1 : 0))
    .sort()
    .join();
const months = () => {
  const o = {};
  for (const e of S.log) {
    const m = e.j.slice(0, 7);
    (o[m] = o[m] || []).push(e);
  }
  return o;
};
/* Date d'un changement : toujours après la précédente, même si l'horloge du téléphone retarde. */
const later = (old) => Math.max(Date.now(), (old?.t || 0) + 1);
let unsaved = false; // le téléphone a refusé d'enregistrer
function store() {
  try {
    localStorage.setItem("palais1", JSON.stringify(S));
    unsaved = false;
    $("#plein")?.remove();
  } catch (e) {
    console.warn("Progression non enregistrée", e);
    unsaved = true;
    if (!$("#plein"))
      document.body.insertAdjacentHTML(
        "beforeend",
        '<div class="toast" id="plein" role="alert"><span>Ton téléphone n\'enregistre plus ta progression. Libère de la place, ou copie-la.</span><a class="b y" href="#progres">Progrès</a></div>',
      );
  }
  status();
}
function save(k, v) {
  if (k) S[k] = { t: later(S[k]), v };
  store();
  push();
}
let pt;
function push() {
  if (!put) return;
  clearTimeout(pt);
  pt = setTimeout(() => {
    const out = [];
    for (const [m, l] of Object.entries(months()))
      if (remote["log-" + m] !== sig(l)) out.push(["log-" + m, { k: "log", l }, sig(l)]);
    for (const k of KEYS)
      if (S[k].t > (remote[k] || 0)) out.push([k, { k, t: S[k].t, j: JSON.stringify(S[k].v) }, S[k].t]);
    for (const [id, d] of Object.entries(S.docs))
      if (d.t > (remote[id] || 0)) out.push([id, { k: "doc", t: d.t, j: JSON.stringify(d.v) }, d.t]);
    for (const [id, doc, s] of out)
      q = q
        .then(() => put(id, doc))
        .then(
          () => {
            remote[id] = s;
            sync = "ok";
            status();
          },
          () => {
            sync = "err";
            status();
          },
        );
  }, 400);
}
function merge(id, d) {
  if (d.k === "log" && Array.isArray(d.l)) {
    remote[id] = sig(d.l);
    const m = new Map(S.log.map((e) => [e.i, e]));
    for (const e of d.l) {
      const o = m.get(e.i);
      if (!o || e.x) m.set(e.i, { ...e });
    }
    S.log = [...m.values()].sort((a, b) => a.h - b.h);
  } else if (KEYS.includes(d.k)) {
    remote[d.k] = d.t;
    if (d.t > S[d.k].t)
      try {
        S[d.k] = { t: d.t, v: JSON.parse(d.j) };
      } catch {}
  } else if (d.k === "doc") mergeDoc(id, d);
}
/* Un livre ou un texte modifié sur deux appareils : on garde, passage par passage, la révision la plus récente. */
function mergeDoc(id, d) {
  remote[id] = d.t;
  const mine = S.docs[id];
  if (mine && mine.t === d.t) return;
  let theirs;
  try {
    theirs = JSON.parse(d.j);
  } catch {
    return;
  }
  if (!mine) {
    S.docs[id] = { t: d.t, v: theirs };
    return;
  }
  const newest = d.t > mine.t ? theirs : mine.v,
    u = { ...(theirs.u || {}) };
  for (const [key, unit] of Object.entries(mine.v.u || {}))
    if (!u[key] || unit[2] > u[key][2] || (unit[2] === u[key][2] && mine.t > d.t)) u[key] = unit;
  const v = newest.x
      ? newest
      : {
          ...newest,
          u: newest.l ? Object.fromEntries(Object.entries(u).filter(([k]) => +k <= newest.l.length)) : u,
        },
    same = JSON.stringify(v.u) === JSON.stringify(theirs.u) && newest === theirs;
  S.docs[id] = { t: same ? d.t : Math.max(Date.now(), d.t + 1, mine.t + 1), v };
}
async function cloud() {
  if (!self.claude?.use) return; // version installée : la progression reste sur l'appareil
  try {
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    const base = "data/users/" + id;
    db.collection(base).onSnapshot(
      (s) => {
        const b = JSON.stringify(S);
        s.docs.forEach((x) => merge(x.id, x.data()));
        store();
        if (!s.metadata?.fromCache) {
          put = (i, doc) => db.doc(base + "/" + i).set(doc);
          sync = "ok";
          push();
        }
        status();
        if (
          b !== JSON.stringify(S) &&
          !g &&
          !C &&
          !LS &&
          !fl &&
          !LE &&
          !SI &&
          !SD &&
          !FQ &&
          !FE &&
          !FG &&
          !A.contains(document.activeElement)
        )
          render();
      },
      () => {
        sync = "err";
        status();
      },
    );
  } catch {
    sync = "err";
    status();
  }
}
const status = () => {
  const e = $("#sync");
  if (e)
    e.textContent =
      unsaved && sync !== "ok"
        ? "Ce téléphone n'enregistre plus. Copie ta progression ci-dessus et garde le code dans un message."
        : sync === "ok"
          ? "Progression enregistrée sur ton compte : tu la retrouves sur téléphone et ordinateur."
          : sync === "err"
            ? "La sauvegarde sur ton compte ne répond pas : la progression reste sur cet appareil."
            : "Progression enregistrée sur cet appareil.";
};
const P = (k) => ({ g: D[k].g, v: D[k].v, tl: 60, ...(S.pref.v[k] || {}) }),
  setP = (k, o) => save("pref", { ...S.pref.v, [k]: { ...(S.pref.v[k] || {}), ...o } });
const logs = (k) => S.log.filter((e) => !e.x && (k ? e.d === k : e.d !== "duel"));
const played = () => S.log.filter((e) => !e.x && D[e.d]);
const better = (a, b) => !b || a.s > b.s || (a.s === b.s && a.t < b.t);
const best = (k) =>
  logs(k)
    .filter((e) => e.l <= 60)
    .reduce((b, e) => (better(e, b) ? e : b), null);
const level = (k) => {
  const m = Math.max(
    0,
    ...logs(k)
      .filter((e) => e.l <= 60 && e.s === e.n)
      .map((e) => e.n),
  );
  return D[k].L.filter((x) => x <= m).length;
}; // niveaux réussis 0..10
const lvN = (k) => D[k].L[Math.min(9, level(k))];
const days = () => new Set(logs().map((e) => e.j));
function streak() {
  const s = days(),
    d = new Date();
  let n = 0;
  if (!s.has(day(d))) d.setDate(d.getDate() - 1);
  while (s.has(day(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/* ---------- photos ---------- */
const COLS = 12,
  ROWS = 8,
  PER_SHEET = COLS * ROWS;
const cell = (sheet, i, alt) =>
  `<span class="ph" role="img" aria-label="${esc(alt)}" style="background-image:url(${sheet});background-position:${((i % COLS) / (COLS - 1)) * 100}% ${(Math.floor(i / COLS) / (ROWS - 1)) * 100}%"></span>`;
const objSheet = (i) => `objets-${Math.floor(i / PER_SHEET) + 1}.webp`;
const objet = (i) => cell(objSheet(i), i % PER_SHEET, IMG[i]);
const faceSheet = (i) => `portraits-${Math.floor(i / PER_SHEET) + 1}.webp`;
const portrait = (i) => cell(faceSheet(i), i % PER_SHEET, "Portrait");
const loadOne = (url) =>
  new Promise((ok, ko) => {
    const i = new Image();
    i.onload = ok;
    i.onerror = ko;
    i.src = url;
  });
// Le chrono ne part que lorsque les photos de l'épreuve sont chargées.
async function preload(game) {
  const sheets =
    game.k === "im"
      ? [...new Set(game.it.map(objSheet))]
      : game.k === "pr" || game.k === "ni"
        ? [...new Set(game.it.map((x) => faceSheet(x.f)))]
        : [];
  game.ready = !sheets.length;
  game.failed = false;
  if (game.ready) return;
  const late = new Promise((_, ko) => setTimeout(ko, PHOTO_TIMEOUT_MS));
  try {
    await Promise.race([Promise.all(sheets.map(loadOne)), late]);
    game.ready = true;
  } catch {
    game.failed = true;
  }
}

/* ---------- épreuves ---------- */
let g = null,
  M = null,
  tm = null,
  setup = null;
/* Tirage sans habitude : on sert d'abord ce qui a été vu le moins souvent.
   Un élément ne revient que lorsque tous les autres sont passés. */
const SIZES = { im: IMG.length, fa: FACE_SHEETS * PER_SHEET, mo: WORDS.length };
const CATEGORY = { im: "im", mo: "mo", pr: "fa", ni: "fa" };
const range = (n) => [...Array(n).keys()];
const views = (cat) => {
  const v = S.seen.v[cat];
  return Array.isArray(v) && v.length === SIZES[cat] ? v : Array(SIZES[cat]).fill(0);
};
// Planches les moins vues d'abord : une épreuve n'en charge qu'une ou deux.
function sheetOrder(cat) {
  const v = views(cat),
    total = (s) => v.slice(s * PER_SHEET, (s + 1) * PER_SHEET).reduce((x, y) => x + y, 0);
  return shuf(range(SIZES[cat] / PER_SHEET)).sort((x, y) => total(x) - total(y));
}
// n photos parmi les cases [from, to[ des planches, la moins vue d'abord, sans deux fois le même nom.
function drawPhotos(cat, n, from, to, sheets, name = (i) => i) {
  const v = views(cat),
    ids = sheets.flatMap((sheet, rank) =>
      shuf(range(to - from)).map((i) => ({ i: sheet * PER_SHEET + from + i, rank })),
    ),
    names = new Set(),
    out = [];
  ids.sort((x, y) => v[x.i] - v[y.i] || x.rank - y.rank);
  for (const { i } of ids) {
    if (out.length === n) break;
    if (names.has(name(i))) continue;
    names.add(name(i));
    out.push(i);
  }
  return out;
}
function drawWords(n) {
  const v = views("mo");
  return shuf(
    shuf(range(WORDS.length))
      .sort((x, y) => v[x] - v[y])
      .slice(0, n),
  ).map((i) => WORDS[i]);
}
function markSeen(game) {
  const cat = CATEGORY[game.k];
  if (!cat) return;
  const v = [...views(cat)];
  for (const x of game.it) v[cat === "mo" ? WORDS.indexOf(x) : cat === "fa" ? x.f : x]++;
  save("seen", { ...S.seen.v, [cat]: v });
}
function gen(k, n) {
  if (k === "im") return shuf(drawPhotos("im", n, 0, PER_SHEET, sheetOrder("im").slice(0, 2), (i) => IMG[i]));
  if (k === "ca") return shuf(range(52)).slice(0, n);
  if (k === "mo") return drawWords(n);
  if (k === "nb") return range(n).map(() => rnd(10));
  const men = Math.floor(n / 2),
    sheets = sheetOrder("fa").slice(0, 2),
    names = { h: shuf(N[k].h), f: shuf(N[k].f) };
  return shuf([
    ...drawPhotos("fa", men, 0, MEN_PER_SHEET, sheets).map((f) => ({ f, p: names.h.pop() })),
    ...drawPhotos("fa", n - men, MEN_PER_SHEET, PER_SHEET, sheets).map((f) => ({ f, p: names.f.pop() })),
  ]);
}
const card = (c) =>
  `<span class="ca${(c / 13) & 1 ? " red" : ""}">${RK[c % 13]}<em>${SU[(c / 13) | 0]}</em></span>`;
const show = (k, x, i) =>
  k === "im"
    ? `<span class="im">${objet(x)}</span>`
    : k === "ca"
      ? card(x)
      : k === "nb"
        ? `<span>${x}</span>`
        : k === "mo"
          ? `<span><small>${i + 1}</small>${esc(x)}</span>`
          : `<span class="fa">${portrait(x.f)}${esc(x.p)}</span>`;
function start(k, n, o = {}) {
  const p = P(k);
  g = {
    k,
    n,
    it: gen(k, n),
    gr: p.g,
    v: p.v,
    tl: o.duel ? 60 : p.tl,
    ph: "cd",
    t0: Date.now(),
    pos: 0,
    cur: 0,
    ans: Array(n).fill(null),
    ...o,
  };
  g.ord = shuf([...Array(n).keys()]);
  if (k === "ca") g.ord.sort((a, b) => g.it[a] - g.it[b]);
  setup = null;
  preload(g);
  draw();
  scrollTo(0, 0);
}
function tick() {
  if (!g) return;
  const e = (Date.now() - g.t0) / 1000,
    c = $("#clk");
  if (g.ph === "cd") {
    const x = $(".cd");
    if (g.failed) {
      clearInterval(tm);
      A.innerHTML = `<div class="st"><h2>Les photos ne se chargent pas</h2><p>Vérifie ta connexion, puis réessaie. Chiffres, cartes et mots se jouent sans photo.</p><div class="r"><button class="b p" data-a="retry">Réessayer</button><button class="b" data-a="home">Accueil</button></div></div>`;
    } else if (e >= 3 && g.ready) go("mem");
    else if (x) {
      x.classList.toggle("wait", e >= 3);
      x.textContent = e >= 3 ? "Chargement des photos…" : 3 - Math.floor(e);
    }
    return;
  }
  if (g.ph === "mem" || g.ph === "rec") {
    const L = g.ph === "mem" ? g.tl : RECALL_S,
      r = Math.max(0, L - e);
    if (c) {
      c.textContent =
        L - e > 60 || g.ph === "rec"
          ? Math.floor(Math.ceil(r) / 60) + ":" + pad(Math.ceil(r) % 60)
          : r.toFixed(1).replace(".", ",");
      $("#trk").style.width = (r / L) * 100 + "%";
    }
    if (r <= 0) g.ph === "mem" ? go("rec") : go("res");
  }
}
function go(ph) {
  if (ph === "rec") g.t = Math.min(g.tl, (Date.now() - g.t0) / 1000);
  if (ph === "res") finish();
  if (ph === "mem") markSeen(g);
  g.ph = ph;
  g.t0 = Date.now();
  draw();
  scrollTo(0, 0);
  if (ph === "rec") A.querySelector("input")?.focus({ preventScroll: true });
}
const lev1 = (a, b) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  let x = a.slice(i),
    y = b.slice(i);
  return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1);
};
const WS = new Set(WORDS.map(norm));
function right(i) {
  const a = g.ans[i],
    x = g.it[i];
  if (a === null || a === "") return false;
  if (g.k === "nb") return +a === x;
  if (g.k === "im" || g.k === "ca") return a === i;
  const w = norm(x.p || x),
    z = norm(a);
  return z === w || (g.k === "mo" && w.length > 4 && !WS.has(z) && lev1(z, w));
}
function finish() {
  g.s = g.it.filter((_, i) => right(i)).length;
  g.old = best(g.k);
  g.lv = level(g.k);
  const e = {
    i: Date.now().toString(36) + rnd(1e6).toString(36),
    h: Date.now(),
    j: day(),
    d: g.k,
    s: g.s,
    n: g.n,
    t: Math.round(g.t * 100) / 100,
    l: g.tl,
  };
  if (g.duel) e.m = 1;
  S.log.push(e);
  save();
  g.e = { s: e.s, t: e.t };
  if (g.duel) {
    const c = D[g.k].L[g.op - 1],
      r = c * (0.8 + Math.random() * 0.35),
      os = Math.min(g.n, Math.round(r)),
      ot =
        os < g.n
          ? 55 + Math.random() * 5
          : Math.max(9, 60 * (g.n / r) ** 1.2 * (0.85 + Math.random() * 0.15));
    g.o = { s: os, t: Math.min(60, ot) };
    const w = better(g.e, g.o) ? 0 : 1;
    M.sc[w]++;
    M.h.push([g.k, w]);
  }
}
function memV() {
  const { k, it, gr } = g,
    G = [];
  for (let i = 0; i < it.length; i += gr) G.push(i);
  const one = (i) =>
    `<div class="g">${it
      .slice(i, i + gr)
      .map((x, j) => show(k, x, i + j))
      .join("")}</div>`;
  return `<div class="items on-${k} ${g.v}">${(g.v === "step" ? [G[g.pos]] : G).map(one).join("")}</div>${g.v === "step" ? `<div class="r" style="justify-content:center"><button class="b" data-a="prev" ${g.pos ? "" : "disabled"}>Précédent</button><span>${g.pos + 1} / ${G.length}</span><button class="b p" data-a="next">${g.pos < G.length - 1 ? "Suivant" : "Revoir du début"}</button></div>` : ""}`;
}
function tapV() {
  const at = new Set(g.ans.filter((a) => a !== null));
  $("#slots").innerHTML = g.ans
    .map(
      (a, i) =>
        `<button data-a="slot:${i}" aria-label="Place ${i + 1}"><span class="${a === null ? "em" : g.k === "im" ? "im" : ""}${i === g.cur ? " cur" : ""}" ${a !== null && g.k === "ca" ? 'style="display:block;border-radius:8px"' : ""}>${a === null ? i + 1 : g.k === "im" ? objet(g.it[a]) : card(g.it[a])}</span></button>`,
    )
    .join("");
  $("#pool").innerHTML = g.ord
    .map((i) => `<button data-a="put:${i}" class="${at.has(i) ? "used" : ""}">${show(g.k, g.it[i])}</button>`)
    .join("");
}
function recV() {
  const k = g.k;
  if (k === "im" || k === "ca")
    return `<p class="m">Touche les ${D[k].u} dans l'ordre. Touche une place pour y revenir, ou une seconde fois pour la vider.</p><div class="slots ${k === "ca" ? "cas" : ""}" id="slots"></div><h3>À placer</h3><div class="pool" id="pool"></div>`;
  if (k === "nb") {
    let h = "";
    for (let i = 0; i < g.n; i += g.gr)
      h += `<span>${g.it
        .slice(i, i + g.gr)
        .map(
          (_, j) =>
            `<input type="text" inputmode="numeric" autocomplete="off" id="r${i + j}" data-r="${i + j}" value="${g.ans[i + j] ?? ""}" aria-label="Chiffre ${i + j + 1}">`,
        )
        .join("")}</span>`;
    return `<p class="m">Tape les chiffres à la suite. Tu peux laisser des cases vides.</p><div class="dg">${h}</div>`;
  }
  const inp = (i) =>
    `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" id="r${i}" data-r="${i}" value="${esc(g.ans[i] ?? "")}" aria-label="Réponse ${i + 1}">`;
  return k === "mo"
    ? `<div class="wl">${g.it.map((_, i) => `<label><span>${i + 1}</span>${inp(i)}</label>`).join("")}</div>`
    : `<div class="items">${g.ord.map((i) => `<div class="fa">${portrait(g.it[i].f)}${inp(i)}</div>`).join("")}</div>`;
}
function resV() {
  const k = g.k,
    full = g.s === g.n,
    rec = g.tl <= 60 && g.s > 0 && better(g.e, g.old),
    nl = level(k);
  let nxt = K.find((x) => !logs(x).some((e) => e.j === day()));
  const msg = g.duel
    ? ""
    : g.tl > 60
      ? "Temps long : l'essai compte pour ta série, pas pour les niveaux ni les records."
      : nl > g.lv
        ? nl === 10
          ? "Niveau 10 réussi : format complet ! Place à la vitesse."
          : `Niveau ${nl} réussi. Prochain objectif : ${D[k].L[nl]} ${D[k].u}.`
        : full
          ? "Sans faute. Essaie plus vite, ou avec une plus grande quantité."
          : `Sans faute à ${lvN(k)} ${D[k].u}, tu passes le niveau ${Math.min(10, nl + 1)}.`;
  const cor = g.it
    .map((x, i) => {
      const a = g.ans[i],
        ok = right(i);
      let you =
        a === null || a === ""
          ? "vide"
          : k === "im"
            ? esc(IMG[g.it[a]])
            : k === "ca"
              ? RK[g.it[a] % 13] + SU[(g.it[a] / 13) | 0]
              : esc(a);
      return `<div class="${ok ? "" : "ko"}">${k === "nb" ? `<span class="d">${x}</span>` : k === "mo" ? `<b>${i + 1}. ${esc(x)}</b>` : show(k, x, i)}${ok ? "" : you === "vide" ? '<span class="m">vide</span>' : `<s>${you}</s>`}</div>`;
    })
    .join("");
  let du = "";
  if (g.duel) {
    const w = M.h[M.h.length - 1][1],
      end = over();
    du = `<div class="box st"><h3>${w ? "Manche pour l'adversaire" : "Manche pour toi"}</h3><p>Adversaire simulé : ${g.o.s} / ${g.n} en ${sec(g.o.t)}</p><p style="font-size:26px;font-weight:800">Toi ${M.sc[0]} – ${M.sc[1]} Adversaire</p><div class="r"><button class="b p" data-a="mnext">${end ? "Voir le résultat du match" : "Manche suivante"}</button></div></div>`;
  }
  return `<div class="r sp" style="align-items:end"><div><h2>${D[k].n}</h2><div class="big">${g.s}<span style="font-size:.45em"> / ${g.n}</span></div><p style="font-size:20px;font-weight:700">Mémorisé en ${sec(g.t)}</p>${rec && g.old ? '<p style="color:var(--ok);font-weight:700">Nouveau record personnel</p>' : ""}</div></div>${msg ? `<p>${msg}</p>` : ""}${du || `<div class="r">${nxt ? `<button class="b p" data-a="play:${nxt}">Suite de la séance : ${D[nxt].n}</button>` : ""}<button class="b${nxt ? "" : " p"}" data-a="again">Rejouer</button><button class="b" data-a="set:${k}">Réglages</button><button class="b" data-a="home">Accueil</button></div>`}<h3>Correction</h3><div class="cor">${cor}</div>`;
}
function draw() {
  clearInterval(tm);
  document.body.classList.add("play");
  $("#hero").hidden = true;
  $("#hd").hidden = g.ph !== "res";
  if (g.ph === "cd")
    A.innerHTML = `<div class="stage" style="text-align:center"><h2>${D[g.k].n} : ${g.n} ${D[g.k].u}</h2><div class="cd">3</div></div>`;
  else if (g.ph === "res") A.innerHTML = `<div class="stage">${resV()}</div>`;
  else {
    const m = g.ph === "mem";
    A.innerHTML = `<div class="stage"><div class="bar"><span id="clk"></span><span class="tr"><i id="trk"></i></span><button class="b p" data-a="${m ? "done" : "sub"}">${m ? "J'ai mémorisé" : "Valider"}</button><button class="b" data-a="quit">Quitter</button></div><h2 style="font-size:20px">${m ? "Mémorise" : "Restitue"}</h2><div id="zone" class="stage">${m ? memV() : recV()}</div></div>`;
    if ($("#slots")) tapV();
  }
  if (g.ph !== "res") {
    tm = setInterval(tick, 100);
    tick();
  }
}

/* ---------- duel ---------- */
const over = () => {
  const [a, b] = M.sc;
  return M.lg ? (Math.max(a, b) >= 4 && Math.abs(a - b) >= 2) || a + b >= 8 : Math.max(a, b) >= 2;
};
const OP = [
  ["Plus facile", -2],
  ["À ta hauteur", 0],
  ["Plus fort", 2],
  ["Champion", 99],
];
function duelV() {
  if (!M) {
    const o = S.pref.v.op ?? 1,
      l = S.pref.v.lg ?? 0;
    return `<div class="st">${back("championnat", "Défis")}${pageHead("championnat", "Duel")}<p>Affronte un adversaire simulé par l'appli, comme dans un match de ligue. Le meilleur score gagne la manche ; à égalité, le plus rapide. Toi et lui choisissez l'épreuve à tour de rôle.</p><div class="opt"><div><h3>Adversaire</h3><div class="seg">${OP.map((x, i) => `<button data-a="op:${i}" aria-pressed="${i === o}">${x[0]}</button>`).join("")}</div></div><div><h3>Format</h3><div class="seg"><button data-a="lg:0" aria-pressed="${!l}">Court : 2 manches gagnantes</button><button data-a="lg:1" aria-pressed="${!!l}">Ligue : 4 points, 2 d'écart, 8 manches max</button></div></div></div><div><button class="b p" data-a="mstart">Lancer le match</button></div>${wins()}</div>`;
  }
  const [a, b] = M.sc;
  if (over()) {
    return `<div class="st"><h1>${a > b ? "Match gagné" : a < b ? "Match perdu" : "Match nul"}</h1><div class="big">${a} – ${b}</div><p>${M.h.map(([k, w]) => D[k].n + " : " + (w ? "adversaire" : "toi")).join(" · ")}</p><div class="r"><button class="b p" data-a="mend">Nouveau match</button></div></div>`;
  }
  const me = M.h.length % 2 === M.f;
  return `<div class="st"><h1>Toi ${a} – ${b} Adversaire</h1><p>${me ? "À toi de choisir l'épreuve de cette manche." : "L'adversaire a choisi : " + D[M.pk].n + "."}</p><div class="r">${
    me
      ? K.filter((k) => !M.u.includes(k))
          .map(
            (k) =>
              `<button class="b" style="background:${D[k].c};color:var(--noir)" data-a="mplay:${k}">${D[k].n}</button>`,
          )
          .join("")
      : `<button class="b p" data-a="mplay:${M.pk}">Jouer ${D[M.pk].n}</button>`
  }</div><div><button class="b" data-a="mend">Abandonner le match</button></div></div>`;
}
const wins = () => {
  const l = S.log.filter((e) => e.d === "duel" && !e.x);
  if (!l.length) return "";
  return `<p class="m">Matchs joués : ${l.length}, gagnés : ${l.filter((e) => e.s > e.n).length}.</p>`;
};
function oppPick() {
  M.pk = pick(K.filter((k) => !M.ou.includes(k)));
}

/* ---------- vues ---------- */
/* Une couleur = une rubrique, partout : barre du bas, bandeau de page, tâches du jour, boutons. */
const SEC = {
  seance: "var(--act)",
  cours: "var(--violet)",
  bible: "var(--bleu)",
  championnat: "var(--sun)",
  atelier: "var(--menthe)",
  progres: "var(--rose)",
};
/* Dans « Cours », chaque rubrique a sa propre couleur : son cadre, son titre, ses boutons. */
const FAM_COLORS = {
  si: "var(--rose)",
  fr: "var(--bleu)",
  fs: "var(--sun)",
  pm: "var(--menthe)",
  cg: "var(--act)",
  my: "var(--violet)",
  me: "var(--creme)",
};
const famColor = (f) => FAM_COLORS[f] || SEC.cours;
/* Rubrique d'une adresse : « fo.accents » → fr, « tr.x7 » → me, « pm-atlas » → pm. */
function famOfSub(s) {
  if (s === "mf-jeu") return cardParent(MF?.c.f || "");
  if (s.startsWith("mf-"))
    return cardParent(CARD_FAMS[s.slice(3)] ? s.slice(3) : findCard(s.slice(3))?.f || "");
  const id = s.split(/[.-]/)[0];
  if (/^(fo|fg|fc|fv)$/.test(id)) return "fr";
  return FAM_COLORS[id] ? id : MEMORY_COURSES.some((c) => c.id === id) ? "me" : "";
}
const colorOf = (k) =>
  k === "cours" && view() === "cours" && famOfSub(sub()) ? famColor(famOfSub(sub())) : SEC[k];
const secOf = (v) => ({ duel: "championnat", programme: "seance" })[v] || v;
const icon = (k) => document.querySelector(`nav a[href="#${k}"] svg, a.round[href="#${k}"] svg`).outerHTML;
/* Bandeau en haut de chaque page : on sait tout de suite où l'on est. */
const pageHead = (k, title, sub = "", more = "") =>
  `<header class="head" style="--c:${colorOf(k)}"><span class="ic">${icon(k)}</span><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ""}${more}</header>`;
const back = (hash, label) => `<div><a class="b back" href="#${hash}">← ${label}</a></div>`;
/* Grande ligne à toucher : repère à gauche, titre, une phrase, avancement. */
/* c : couleur d'une rubrique. La ligne devient un grand cadre coloré. */
const tile = ({ go, glyph, t, d = "", bar = null, c = "" }) =>
  `<${go.startsWith("#") ? `a href="${go}"` : `button data-a="${go}"`} class="tile${c ? ` rub" style="--k:${c}` : ""}"><span class="gl">${glyph}</span><span class="tx"><b>${t}</b>${d ? `<span>${d}</span>` : ""}${bar === null ? "" : `<span class="tr full"><i style="width:${bar * 100}%"></i></span>`}</span></${go.startsWith("#") ? "a" : "button"}>`;
function weekRow() {
  const s = days(),
    d = new Date(),
    mon = new Date(d);
  mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return [..."LMMJVSD"]
    .map((x, i) => {
      const e = new Date(mon);
      e.setDate(mon.getDate() + i);
      const j = day(e);
      return `<span class="${s.has(j) ? "on " : ""}${j === day() ? "now" : ""}"><i>${s.has(j) ? "✓" : ""}</i>${x}</span>`;
    })
    .join("");
}
const doneNow = (k) => logs(k).some((e) => e.j === day());
/* Accueil : une seule chose à faire en premier, la prochaine tâche du programme. */
function hero() {
  const n = streak(),
    tasks = todayTasks(),
    left = tasks.filter((x) => !x.ok),
    first = K.find((k) => !doneNow(k)) || "im";
  let title =
      'Que <span style="white-space:nowrap">veux-tu</span> <span class="hl">retenir</span> aujourd\'hui ?',
    note = "Une minute par épreuve",
    main = `<button class="b y" data-a="play:${first}">Commencer : ${lvN(first)} ${D[first].u}</button>`;
  if (tasks.length) {
    title = left.length
      ? 'Ta séance <span class="hl">du jour</span>'
      : 'Séance du jour <span class="hl">terminée</span>';
    note = left.length ? `${tasks.length - left.length} sur ${tasks.length} faits` : "Bravo !";
    main = `<span class="tr full"><i style="width:${(1 - left.length / tasks.length) * 100}%"></i></span>${left.length ? `<button class="b y" data-a="${left[0].a}">${left.length === tasks.length ? "Commencer" : "Continuer"} : ${left[0].t}</button>` : ""}`;
  }
  return `<div class="w"><section class="splash"><svg class="doodle" style="right:14px;top:12px;width:58px" viewBox="0 0 58 44" aria-hidden="true"><path d="M6 36L3 10l14 12L29 5l12 17 14-12-3 26z" fill="#ffd23f"/></svg><p class="note">${note}</p><h1>${title}</h1>${main}
 <div class="weekcard"><div class="week">${weekRow()}</div><p>${n ? `Série en cours : <b>${n} jour${n > 1 ? "s" : ""}</b>` : "Ta série commence avec ta première épreuve."}</p></div></section></div>`;
}
function roomsV() {
  return `<section class="st"><h2>Jouer librement</h2><p>Une épreuve d'une minute, quand tu veux : 3 secondes, une minute pour mémoriser, puis tu restitues.</p><h3 class="band" style="--k:${SEC.seance}">Mémoire</h3><div class="rooms">${memoCard("me")}${turboCard("me")}${K.map(
    (k) => {
      const on = doneNow(k);
      return `<button class="room sticker" style="--c:${D[k].c}" data-a="set:${k}"><svg class="pic" viewBox="0 8 120 72" aria-hidden="true"><path d="M0 75h120v9H0z" fill="#16151322"/>${ROOM[k]}</svg>${on ? SMILE : ""}<span class="lab"><b>${k === "ni" ? "Monde" : D[k].n}</b><span>${on ? "Fait" : `Niveau ${Math.min(10, level(k) + 1)}`}</span></span></button>`;
    },
  ).join(
    "",
  )}</div>${quickRooms("sd")}${quickRooms("fr")}${quickRooms("fs")}${quickRooms("pm")}${Object.keys(SHEET_BOOKS).map(quickRooms).join("")}</section>`;
}
const SMILE =
  '<svg class="badge" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M14 14v4M26 14v4M12 23c4 7 12 7 16 0" fill="none" stroke="#161513" stroke-width="3" stroke-linecap="round"/></svg>';
function setV() {
  const k = setup.k,
    d = D[k],
    p = P(k),
    lv = level(k),
    b = best(k),
    pal = S.pal.v,
    ps = pal.find((x) => x.i === S.pref.v.pal);
  const seg = (a, l, c) =>
    `<div class="seg">${l.map(([v, t]) => `<button data-a="${a}:${v}" aria-pressed="${v === c}">${t}</button>`).join("")}</div>`;
  return `<div class="st">${back("seance", "Accueil")}${pageHead("seance", d.n, d.how)}${stock(k)}<p>${lv === 10 ? "Les 10 niveaux sont réussis : joue la vitesse." : `Niveau ${lv + 1} sur 10 : ${d.L[lv]} ${d.u} sans faute en une minute.`} ${b ? `Ton record : ${b.s} / ${b.n} en ${sec(b.t)}.` : ""}</p>
 <div class="opt"><div><h3>Quantité</h3>${seg(
   "q",
   d.L.map((x) => [x, x]),
   setup.n,
 )}</div><div><h3>Temps de mémorisation</h3>${seg(
   "tl",
   [
     [30, "30 s"],
     [60, "1 min"],
     [120, "2 min"],
     [300, "5 min"],
   ],
   p.tl,
 )}<p class="m">Niveaux et records : 1 minute ou moins.</p></div><div><h3>Affichage</h3>${seg(
   "v",
   [
     ["all", "Tout à la fois"],
     ["step", "Groupe par groupe"],
   ],
   p.v,
 )}</div><div><h3>Taille des groupes</h3>${seg(
   "g",
   range(k === "nb" ? 6 : 4).map((x) => [x + 1, x + 1]),
   p.g,
 )}</div></div>
 <div><button class="b p" data-a="go" style="font-size:18px;min-height:54px">Commencer</button></div>
 ${
   pal.length
     ? `<div class="box st"><label class="st" style="gap:6px"><b>Réviser un palais avant de partir</b><select id="psel"><option value="">Aucun</option>${pal.map((x) => `<option value="${esc(x.i)}" ${ps === x ? "selected" : ""}>${esc(x.n || "Sans nom")}</option>`).join("")}</select></label>${
         ps
           ? `<ol class="loci">${lo(ps)
               .map((x) => `<li>${esc(x)}</li>`)
               .join("")}</ol>`
           : ""
       }</div>`
     : ""
 }</div>`;
}
// Ce qu'il reste à voir avant la première répétition.
function stock(k) {
  const cat = CATEGORY[k];
  if (!cat) return "";
  const v = views(cat),
    min = Math.min(...v),
    fr = (x) => x.toLocaleString("fr-FR"),
    what = { im: "photos", mo: "mots", fa: "visages" }[cat];
  return `<p class="m" style="margin-top:8px">${fr(SIZES[cat])} ${what} en réserve, dont ${fr(v.filter((x) => x === min).length)} à voir avant toute répétition.</p>`;
}
const lo = (p) =>
  String(p.l || "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
let pk = "im";
let histOn = false;
function proV() {
  const l = logs(pk).slice(-30),
    all = logs().slice(-40).reverse(),
    mx = Math.max(1, ...l.map((e) => e.s)),
    l10 = l.slice(-10);
  const versets = bibleLearned(),
    lecons = allLessons.filter((x) => lessonUnit(x.key)).length,
    fact = (x, one, many) => `<span><b>${fmt(x)}</b>${x > 1 ? many : one}</span>`;
  return `<div class="st" style="gap:44px">${pageHead("progres", "Progrès", "", `<div class="facts">${fact(days().size, "jour joué", "jours joués")}${fact(streak(), "jour de série", "jours de série")}${fact(versets, "verset appris", "versets appris")}${fact(lecons, "leçon acquise", "leçons acquises")}${fact(sheetsKnown().length, "fiche infirmière", "fiches infirmières")}</div>`)}<section class="st"><h2>Mes records</h2><p>Touche une épreuve pour voir ses derniers essais.</p><div class="lv">${K.map(
    (k) => {
      const b = best(k),
        v = level(k);
      return `<button data-a="pk:${k}" style="--act:${D[k].c}" aria-pressed="${k === pk}"><b>${D[k].n}</b><span class="tr" title="${v} niveaux réussis sur 10"><i style="width:${v * 10}%"></i></span><span>${b ? `${b.s} / ${b.n}<br>${sec(b.t)}` : "à jouer"}</span></button>`;
    },
  ).join("")}</div>
 <p class="m">La barre montre les niveaux réussis sur 10, à droite ton record en une minute ou moins.</p>
 <h3>${D[pk].n}, derniers essais</h3>${l.length ? `<div class="ch">${l.map((e) => `<i class="${e.s === e.n ? "f" : ""}" style="height:${(e.s / mx) * 100}%" title="${e.j} : ${e.s} / ${e.n} en ${sec(e.t)}"></i>`).join("")}</div><p class="m">Hauteur = score, le plus haut vaut ${mx}. En jaune : sans faute. Moyenne récente : ${(l10.reduce((a, e) => a + e.s, 0) / l10.length).toFixed(1).replace(".", ",")}.</p>` : `<p class="m">Pas encore d'essai.</p><div><button class="b p" data-a="set:${pk}">Jouer ${D[pk].n}</button></div>`}</section>
 ${all.length ? `<section class="st"><h2>Historique</h2><div><button class="b" data-a="hist">${histOn ? "Cacher" : `Voir mes ${all.length} dernières séances`}</button></div>${histOn ? `<table><thead><tr><th>Jour</th><th>Épreuve</th><th>Score</th><th></th></tr></thead><tbody>${all.map((e) => `<tr><td>${esc(e.j.slice(8) + "/" + e.j.slice(5, 7))}</td><td>${entryName(e.d)}${e.m ? " (duel)" : ""}</td><td style="white-space:nowrap">${e.s} / ${e.n}<br>${e.t ? `<span class="m">${e.t > 99 ? Math.round(e.t / 60) + " min" : sec(+e.t)}</span>` : ""}</td><td><button class="b" data-a="del:${esc(e.i)}">Retirer</button></td></tr>`).join("")}</tbody></table>` : ""}</section>` : ""}${backupV()}${offlineV()}<p class="m" id="sync"></p></div>`;
}
const tv = (i) => S.tab.v[i]?.w ?? T0[i];
const VI = { seance: 1, programme: 1, cours: 1, bible: 1, championnat: 1, duel: 1, progres: 1, atelier: 1 },
  place = () => location.hash.slice(1).split("/"), // « cours/tr.x11 » : rubrique, puis détail
  view = () => (VI[place()[0]] ? place()[0] : "seance"),
  sub = () => place()[1] || "";
/* Remet l'écran en accord avec l'adresse, pour que la touche Retour du téléphone remonte d'un cran. */
function route() {
  routeCode(sub());
  const v = view(),
    s = sub();
  if (v !== "seance" || !D[s]) setup = null;
  else if (setup?.k !== s) setup = { k: s, n: lvN(s) };
  if (v !== "championnat" || !CH[s]) chSet = null;
  else if (chSet?.k !== s) chSet = chPick(s);
  nursingRoute(v, s);
  frenchRoute(v, s);
  figuresRoute(v, s);
  worldRoute(v, s);
  sheetsRoute(v, s);
  turboRoute(v, s);
  memoRoute(v, s);
  numRoute(v, s);
  centuriesRoute(v, s);
  quickRoute(v, s);
  if (v !== "cours" || !findLesson(s)) LE = null;
  else if (LE?.key !== s) LE = { key: s, ph: "read" };
}
function goTo(hash) {
  if (location.hash !== "#" + hash) location.hash = hash;
}
function render() {
  if (g) return draw();
  if (C) return chDraw();
  clearInterval(tm);
  clearInterval(chTimer);
  document.body.classList.remove("play");
  $("#hd").hidden =
    !!(LS && view() === "bible") ||
    !!SI ||
    !!SD?.ph ||
    !!FQ ||
    !!FE ||
    !!FG ||
    !!FQS ||
    !!FJ ||
    !!WQ ||
    !!KQ ||
    !!(TB && !TB.end) ||
    !!(MF && MF.ph !== "res");
  const v = view(),
    h = v === "seance" && !setup && !quick;
  document.body.style.setProperty("--sec", colorOf(secOf(v)));
  document
    .querySelectorAll("nav a, a.round")
    .forEach((a) =>
      a.hash === "#" + secOf(v) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"),
    );
  $("#hero").hidden = !h;
  $("#hero").innerHTML = h ? hero() : "";
  A.innerHTML = h
    ? `<div class="st" style="gap:44px">${programmeV()}${installV()}${roomsV()}</div><details class="cred" style="margin-top:36px"><summary>Comment marchent les scores</summary><p>Le plus d'éléments justes gagne. À égalité, le temps de mémorisation départage : arrête le chrono dès que tu es prêt.</p><p>Un sans-faute en une minute ouvre le niveau suivant, jusqu'au format complet : 30 images, 80 chiffres, 52 cartes, 50 mots, 30 prénoms.</p></details><p class="m" id="sync" style="margin-top:20px"></p><details class="cred"><summary>Crédits</summary><p>Portraits et images : photos gratuites de <a href="https://www.pexels.com/fr-fr/license/">Pexels</a>, choisies avec le catalogue <a href="https://github.com/cj-mills/pexels-dataset">pexels-dataset</a>. Les prénoms sont tirés au hasard : ce ne sont pas ceux des personnes photographiées. Bible : Louis Segond 1910, domaine public. Polices : Poppins et Caveat Brush, licence SIL OFL.</p></details>`
    : setup
      ? setV()
      : quick
        ? quickSetV()
        : {
            programme: mixesV,
            cours: coursesV,
            bible: longV,
            championnat: champV,
            duel: duelV,
            progres: proV,
            atelier: atV,
          }[v]();
  noOrphans(A);
  status();
}
/* En français, « : ; ! ? » ne doivent jamais commencer une ligne : espace insécable devant. */
function noOrphans(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const n = walk.currentNode;
    if (/ [:;!?»]|« /.test(n.data) && n.parentNode.tagName !== "TEXTAREA")
      n.data = n.data.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
  }
}
const editPal = (i, o) =>
  save(
    "pal",
    S.pal.v.map((p) => (p.i === i ? { ...p, ...o } : p)),
  );
const act = {
  hist() {
    histOn = !histOn;
    render();
  },
  home() {
    g = null;
    setup = null;
    goTo("seance");
    render();
    scrollTo(0, 0);
  },
  set(k) {
    g = null;
    setup = { k, n: lvN(k) };
    goTo("seance/" + k);
    render();
    scrollTo(0, 0);
  },
  play(k) {
    start(k, lvN(k));
  },
  again() {
    start(g.k, g.n);
  },
  retry() {
    g.t0 = Date.now();
    preload(g);
    draw();
  },
  go() {
    start(setup.k, setup.n);
  },
  q(n) {
    setup.n = +n;
    render();
  },
  tl(n) {
    setP(setup.k, { tl: +n });
    render();
  },
  v(x) {
    setP(setup.k, { v: x });
    render();
  },
  g(n) {
    setP(setup.k, { g: +n });
    render();
  },
  done() {
    go("rec");
  },
  sub(_, b) {
    if (Date.now() - g.t0 < DOUBLE_TAP_MS) return;
    const empty = g.ans.filter((a) => a === null || a === "").length;
    if (empty && !b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = `Valider avec ${empty} vide${empty > 1 ? "s" : ""} ?`;
      return;
    }
    go("res");
  },
  quit(_, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Vraiment quitter ?";
      return;
    }
    const du = g.duel;
    g = null;
    if (du) {
      M = null;
      location.hash = "duel";
    }
    render();
  },
  next() {
    const n = Math.ceil(g.n / g.gr);
    g.pos = (g.pos + 1) % n;
    $("#zone").innerHTML = memV();
  },
  prev() {
    if (g.pos) g.pos--;
    $("#zone").innerHTML = memV();
  },
  slot(i) {
    i = +i;
    if (g.cur === i) g.ans[i] = null;
    g.cur = i;
    tapV();
  },
  put(i) {
    i = +i;
    const at = g.ans.indexOf(i);
    if (at >= 0) {
      g.ans[at] = null;
      g.cur = at;
    } else {
      if (g.cur < 0) return;
      g.ans[g.cur] = i;
      let c = g.ans.indexOf(null, g.cur);
      if (c < 0) c = g.ans.indexOf(null);
      g.cur = c;
    }
    tapV();
  },
  op(i) {
    save("pref", { ...S.pref.v, op: +i });
    render();
  },
  lg(i) {
    save("pref", { ...S.pref.v, lg: +i });
    render();
  },
  mstart() {
    M = { sc: [0, 0], h: [], u: [], ou: [], f: rnd(2), o: OP[S.pref.v.op ?? 1][1], lg: S.pref.v.lg ?? 0 };
    if (M.f) oppPick();
    render();
  },
  mplay(k) {
    (M.h.length % 2 === M.f ? M.u : M.ou).push(k);
    const me = Math.min(10, level(k) + 1),
      op = Math.max(1, Math.min(10, me + M.o));
    start(k, D[k].L[Math.min(9, Math.max(me, op))], { duel: 1, op });
  },
  mnext() {
    g = null;
    location.hash = "duel";
    if (over()) {
      logPractice("duel", M.sc[0], M.sc[1]);
    } else if (M.h.length % 2 !== M.f) oppPick();
    render();
    scrollTo(0, 0);
  },
  mend() {
    M = null;
    render();
  },
  pk(k) {
    pk = k;
    render();
  },
  del(i, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Sûr ?";
      return;
    }
    const e = S.log.find((x) => x.i === i);
    if (e) {
      e.x = 1;
      save();
    }
    render();
  },
  padd() {
    const i = "p" + Date.now().toString(36);
    save("pal", [...S.pal.v, { i, n: "", l: "" }]);
    render();
    $("#n" + i).focus();
  },
  pdel(i, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Vraiment supprimer ?";
      return;
    }
    save(
      "pal",
      S.pal.v.filter((p) => p.i !== i),
    );
    render();
  },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const [a, x] = b.dataset.a.split(":");
  act[a]?.(x, b);
});
document.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.r) {
    const i = +t.dataset.r;
    if (g.k === "nb") {
      const v = t.value.replace(/\D/g, "");
      if (!v) {
        t.value = "";
        g.ans[i] = null;
        return;
      }
      const had = g.ans[i],
        s = v.length === 2 && had !== null ? (v[0] === String(had) ? v[1] : v[0]) : v;
      let j = i;
      for (const c of s) {
        if (j >= g.n) break;
        g.ans[j] = c;
        $("#r" + j).value = c;
        j++;
      }
      $("#r" + Math.min(j, g.n - 1)).focus();
    } else g.ans[i] = t.value;
  } else if (t.dataset.p) {
    const [f, i] = t.dataset.p.split(":");
    editPal(i, { [f]: t.value });
    if (f === "l") $("#c" + i).textContent = lo({ l: t.value }).length + " lieux";
  } else if (t.dataset.t) {
    const i = t.dataset.t;
    save("tab", { ...S.tab.v, [i]: { ...(S.tab.v[i] || {}), w: t.value } });
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "psel") {
    save("pref", { ...S.pref.v, pal: e.target.value });
    render();
  }
});
document.addEventListener("keydown", (e) => {
  const t = e.target;
  if (g?.ph === "mem") {
    if (e.key === "Enter") {
      e.preventDefault();
      go("rec");
    } else if (g.v === "step" && (e.key === "ArrowRight" || e.key === " ")) {
      e.preventDefault();
      act.next();
    } else if (g.v === "step" && e.key === "ArrowLeft") act.prev();
    return;
  }
  if (g?.ph === "rec" && t.dataset.r) {
    const l = [...A.querySelectorAll("[data-r]")],
      n = l.indexOf(t);
    if (e.key === "Enter") {
      e.preventDefault();
      l[n + 1]?.focus();
    } else if (g.k === "nb") {
      if (e.key === "Backspace" && !t.value && n) {
        e.preventDefault();
        const p = l[n - 1];
        p.value = "";
        g.ans[n - 1] = null;
        p.focus();
      } else if (e.key === "ArrowRight") l[n + 1]?.focus();
      else if (e.key === "ArrowLeft") l[n - 1]?.focus();
    }
  }
});
addEventListener("hashchange", () => {
  if ((g && g.ph !== "res") || (C && C.ph !== "res")) return;
  if (C) C = null;
  if (LS && view() !== "bible") LS = null;
  if ((g && view() !== "seance") || g?.ph === "res") g = null;
  route();
  render();
  scrollTo(0, 0);
});
/* Toucher la rubrique où l'on est déjà ramène à son début. */
document.addEventListener("click", (e) => {
  const a = e.target.closest("nav a, a.brand, a.round");
  if (!a || a.hash !== location.hash) return;
  LE = setup = quick = chSet = fl = null;
  render();
  scrollTo(0, 0);
});
