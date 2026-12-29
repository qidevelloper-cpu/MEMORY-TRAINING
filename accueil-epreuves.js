/* « Jouer librement », sur l'accueil : les épreuves des soins infirmiers et du français à côté des épreuves de mémoire.
   Même parcours : une carte, un réglage (#seance/sd-no, #seance/fr-mo), 3 secondes, une minute, le rappel. */
const QUICK_TIMES = [30, 60, 120, 300];
const QUICK = {
  sd: {
    n: "Soins infirmiers",
    games: DEFIS,
    tints: { no: "#ffb59e", li: "#ffe28a", ta: "#9fc0ff", sc: "#d3c1ff", fi: "#9fe8d0" },
    levels: () => DEFI_LEVELS,
    level: defiLevel,
    unit: "éléments",
    best: (ep) => (defiBest(ep) ? `Ton record : ${fmt(defiBest(ep))} points.` : ""),
    start: (ep, n, tl) => startDefi(ep, { n, tl, from: "seance" }),
    more: ["#cours/si-defi", "Choisir le cours à travailler"],
  },
  fr: {
    n: "Français",
    games: FR_GAMES,
    tints: Object.fromEntries(FR_KEYS.map((k) => [k, FR_GAMES[k].c])),
    levels: (ep) => FR_GAMES[ep].L,
    level: frLevel,
    unit: "éléments",
    best: (ep) =>
      frBest(ep) ? `Ton record : ${frBest(ep).s} sur ${frBest(ep).n} en ${sec(frBest(ep).t)}.` : "",
    start: (ep, n, tl) => startFrGame(ep, { n, tl, from: "seance" }),
    more: ["#cours/fr", "Voir les cours de français"],
  },
};
QUICK.fs = {
  n: "Figures de style",
  games: FIG_GAMES,
  tints: Object.fromEntries(FJ_KEYS.map((k) => [k, FIG_GAMES[k].c])),
  levels: (ep) => FIG_GAMES[ep].L,
  level: figGameLevel,
  unit: "éléments",
  best: (ep) =>
    figGameBest(ep)
      ? `Ton record : ${figGameBest(ep).s} sur ${figGameBest(ep).n} en ${sec(figGameBest(ep).t)}.`
      : "",
  start: (ep, n, tl) => startFigGame(ep, { n, tl, from: "seance" }),
  more: ["#cours/fs", "Voir les figures de style"],
};
QUICK.pm = {
  n: "Pays du monde",
  games: WORLD_GAMES,
  tints: Object.fromEntries(WG_KEYS.map((k) => [k, WORLD_GAMES[k].c])),
  levels: (ep) => WORLD_GAMES[ep].L,
  level: (ep) => figGameLevel(ep, "pm"),
  unit: "éléments",
  best: (ep) => {
    const b = figGameBest(ep, "pm");
    return b ? `Ton record : ${b.s} sur ${b.n} en ${sec(b.t)}.` : "";
  },
  start: (ep, n, tl) => startFigGame(ep, { f: "pm", n, tl, from: "seance" }),
  more: ["#cours/pm", "Choisir la zone"],
};
for (const b of Object.values(SHEET_BOOKS))
  QUICK[b.id] = {
    n: b.t,
    games: b.games,
    tints: Object.fromEntries(Object.entries(b.games).map(([k, d]) => [k, d.c])),
    levels: (ep) => b.games[ep].L,
    level: (ep) => figGameLevel(ep, b.id),
    unit: "éléments",
    best: (ep) => {
      const top = figGameBest(ep, b.id);
      return top ? `Ton record : ${top.s} sur ${top.n} en ${sec(top.t)}.` : "";
    },
    start: (ep, n, tl) => startFigGame(ep, { f: b.id, n, tl, from: "seance" }),
    more: ["#cours/" + b.id, "Choisir le domaine"],
  };
let quick = null; // réglage ouvert : { f: famille, ep, n }
const quickTime = (f) => S.pref.v.qk?.[f] || 60;
const quickSize = (f, ep) => QUICK[f].levels(ep)[Math.min(9, QUICK[f].level(ep))];
/* Lit l'adresse « sd-no » ou « fr-mo ». */
function quickRoute(v, s) {
  const [f, ep] = s.split("-");
  if (v !== "seance" || !QUICK[f]?.games[ep]) quick = null;
  else if (quick?.f !== f || quick.ep !== ep) quick = { f, ep, n: quickSize(f, ep) };
}
const playedToday = (d) => S.log.some((e) => !e.x && e.d === d && e.j === day());
/* Les cartes d'une famille, dans le même habit que les six épreuves de mémoire. */
const quickRooms = (f) =>
  `<h3 class="band" style="--k:${famColor(f === "sd" ? "si" : f)}">${QUICK[f].n}</h3><div class="rooms">${memoCard(f === "sd" ? "si" : f)}${turboCard(f === "sd" ? "si" : f)}${Object.entries(
    QUICK[f].games,
  )
    .map(([ep, d]) => {
      const on = playedToday(f + ep);
      return `<button class="room sticker" style="--c:${QUICK[f].tints[ep]}" data-a="qkset:${f}-${ep}"><svg class="pic" viewBox="0 8 120 72" aria-hidden="true"><path d="M0 75h120v9H0z" fill="#16151322"/>${QUICK_ART[f + ep]}</svg>${on ? SMILE : ""}<span class="lab"><b>${d.n}</b><span>${on ? "Fait" : `Niveau ${Math.min(10, QUICK[f].level(ep) + 1)}`}</span></span></button>`;
    })
    .join("")}</div>`;
function quickSetV() {
  const { f, ep, n } = quick,
    q = QUICK[f],
    d = q.games[ep],
    lv = q.level(ep),
    seg = (a, list, now) =>
      `<div class="seg">${list.map(([v, t]) => `<button data-a="${a}:${v}" aria-pressed="${v === now}">${t}</button>`).join("")}</div>`,
    say = (t) => (t < 60 ? `${t} s` : `${t / 60} min`);
  return `<div class="st">${back("seance", "Accueil")}${pageHead("seance", d.n, d.how || d.d)}<p>${lv === 10 ? "Les 10 niveaux sont réussis : joue la vitesse." : `Niveau ${lv + 1} sur 10 : ${q.levels(ep)[lv]} ${d.u || q.unit} sans faute en une minute.`} ${q.best(ep)}</p>
  <div class="opt"><div><h3>Quantité</h3>${seg(
    "qkn",
    q.levels(ep).map((x) => [x, x]),
    n,
  )}</div><div><h3>Temps de mémorisation</h3>${seg(
    "qkt",
    QUICK_TIMES.map((t) => [t, say(t)]),
    quickTime(f),
  )}</div></div>
  <div class="r"><button class="b p big1" data-a="qkgo">Commencer</button><a class="b" href="${q.more[0]}">${q.more[1]}</a></div></div>`;
}
/* Dessins des cartes, faits pour l'appli. */
const QUICK_ART = {
  sdno: '<rect x="22" y="20" width="44" height="30" rx="6" fill="#fff" stroke="#161513" stroke-width="3"/><text x="44" y="43" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="24" fill="#c22a3c">?</text><rect x="56" y="38" width="44" height="30" rx="6" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M68 53l7 7 14-15" fill="none" stroke="#161513" stroke-width="5"/>',
  sdli: '<rect x="30" y="14" width="60" height="58" rx="6" fill="#fff" stroke="#161513" stroke-width="3"/><g fill="#c22a3c"><circle cx="42" cy="29" r="4"/><circle cx="42" cy="43" r="4"/><circle cx="42" cy="57" r="4"/></g><path d="M52 29h28M52 43h28M52 57h18" stroke="#161513" stroke-width="4"/>',
  sdta: '<rect x="22" y="18" width="76" height="52" rx="5" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M22 34h76M22 52h76M48 18v52M74 18v52" stroke="#161513" stroke-width="3"/><path d="M50 36h22v14H50z" fill="#ffd23f"/><path d="M24 20h72v12H24z" fill="#2f5fe0"/>',
  sdsc: '<path d="M38 22c-8-8-20 2-12 10-8 8 4 18 12 10l34 12c-6 8 8 18 14 8 12 2 14-14 4-16 2-12-12-14-16-6z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M60 34V18h34" fill="none" stroke="#c22a3c" stroke-width="3"/><rect x="82" y="11" width="28" height="14" rx="4" fill="#ffd23f" stroke="#161513" stroke-width="2"/>',
  sdfi: '<rect x="28" y="16" width="64" height="54" rx="6" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M38 28h44M38 60h26" stroke="#161513" stroke-width="4"/><path d="M66 24L46 48h14l-6 20 24-28H62z" fill="#ffd23f" stroke="#161513" stroke-width="2.500"/>',
  frmo: '<g font-family="Poppins,sans-serif" font-weight="800" fill="#161513"><rect x="14" y="26" width="28" height="34" rx="6" fill="#fff" stroke="#161513" stroke-width="3"/><rect x="46" y="26" width="28" height="34" rx="6" fill="#ffd23f" stroke="#161513" stroke-width="3"/><rect x="78" y="26" width="28" height="34" rx="6" fill="#fff" stroke="#161513" stroke-width="3"/><text x="28" y="52" text-anchor="middle" font-size="24">é</text><text x="60" y="52" text-anchor="middle" font-size="24">t</text><text x="92" y="52" text-anchor="middle" font-size="24">é</text></g>',
  frdi: '<path d="M20 20h62v50H20z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M28 33h44M28 45h44M28 57h22" stroke="#2f5fe0" stroke-width="3"/><path d="M62 62l34-38 9 8-34 38-12 3z" fill="#c22a3c" stroke="#161513" stroke-width="2.500"/>',
  frpa: '<g stroke="#161513" stroke-width="3"><circle cx="30" cy="44" r="14" fill="#fff"/><path d="M50 44h16M60 37l8 7-8 7" fill="none"/><circle cx="84" cy="34" r="12" fill="#ffd23f"/><circle cx="98" cy="54" r="12" fill="#fff"/></g><text x="30" y="51" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="18" fill="#161513">1</text>',
  frtr: '<g font-family="Poppins,sans-serif" font-weight="800"><path d="M14 18h44v36H40l-10 12V54H14z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M62 24h44v36H90l-2 12-12-12H62z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><text x="36" y="44" text-anchor="middle" font-size="22" fill="#161513">a</text><text x="84" y="50" text-anchor="middle" font-size="22" fill="#c22a3c">à</text></g>',
  frve: '<g stroke="#161513" stroke-width="3"><circle cx="60" cy="44" r="27" fill="#fff"/><path d="M60 26v18l13 9" fill="none" stroke-width="4"/></g><path d="M16 44h12M92 44h12" stroke="#c22a3c" stroke-width="5"/><circle cx="60" cy="44" r="4" fill="#c22a3c"/>',
  fssu: '<g stroke="#161513" stroke-width="3"><rect x="14" y="40" width="28" height="30" rx="5" fill="#fff"/><rect x="46" y="28" width="28" height="42" rx="5" fill="#ffd23f"/><rect x="78" y="16" width="28" height="54" rx="5" fill="#fff"/></g><g font-family="Poppins,sans-serif" font-weight="800" fill="#161513"><text x="28" y="62" text-anchor="middle" font-size="18">1</text><text x="60" y="56" text-anchor="middle" font-size="18">2</text><text x="92" y="50" text-anchor="middle" font-size="18">3</text></g>',
  fspa: '<path d="M16 18h54v30H38L28 60V48H16z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M27 28h32M27 38h22" stroke="#2f5fe0" stroke-width="4"/><path d="M58 50h34l12 11-12 11H58z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><circle cx="90" cy="61" r="3" fill="#161513"/>',
  fsex: '<rect x="18" y="16" width="38" height="24" rx="5" fill="#fff" stroke="#161513" stroke-width="3"/><rect x="64" y="16" width="38" height="24" rx="5" fill="#fff" stroke="#161513" stroke-width="3"/><rect x="41" y="46" width="38" height="24" rx="5" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M52 58l6 6 12-12" fill="none" stroke="#161513" stroke-width="5"/>',
  fsde: '<path d="M60 26c-8-7-22-8-38-6v46c16-2 30-1 38 6 8-7 22-8 38-6V20c-16-2-30-1-38 6z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M60 26v46M31 32h18M31 43h18M71 32h18M71 43h12" stroke="#161513" stroke-width="3"/>',
  fsau: '<path d="M92 14C62 16 44 34 36 62c26-2 48-16 56-48z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M26 74C40 52 56 38 78 28" fill="none" stroke="#161513" stroke-width="3"/><path d="M20 74h40" stroke="#c22a3c" stroke-width="4"/>',
  pmdr: '<path d="M30 12v62" stroke="#161513" stroke-width="5"/><path d="M32 16h20v36H32z" fill="#ff8a1f"/><path d="M52 16h20v36H52z" fill="#fff"/><path d="M72 16h20v36H72z" fill="#1fa463"/><path d="M32 16h60v36H32z" fill="none" stroke="#161513" stroke-width="3"/>',
  pmca: '<path d="M22 72V44h20v28zM78 72V44h20v28z" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M44 72V34l16-14 16 14v38z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M55 72V56h10v16z" fill="#161513"/><path d="M60 20V10" stroke="#161513" stroke-width="3"/><path d="M61 10l12 4-12 4z" fill="#c22a3c"/>',
  pmdc: '<path d="M20 16v52" stroke="#161513" stroke-width="5"/><path d="M22 18h36v24H22z" fill="#2f5fe0" stroke="#161513" stroke-width="3"/><path d="M62 30h14M70 23l8 7-8 7" fill="none" stroke="#161513" stroke-width="4"/><path d="M84 68V38l12-10 12 10v30z" fill="#ffd23f" stroke="#161513" stroke-width="3"/>',
  pmsu: '<path d="M26 26l22-10 24 8 22-6-4 40-24 12-20-8-22 6z" fill="#7fd6a8" stroke="#161513" stroke-width="3"/><path d="M36 60l44-32M36 60l10-1M36 60l3-9M80 28l-10 1M80 28l-3 9" stroke="#161513" stroke-width="4"/>',
  pmpo: '<g stroke="#161513" stroke-width="3"><circle cx="32" cy="34" r="9" fill="#ffd23f"/><path d="M16 70c0-24 32-24 32 0z" fill="#ffd23f"/><circle cx="88" cy="34" r="9" fill="#fff"/><path d="M72 70c0-24 32-24 32 0z" fill="#fff"/><circle cx="60" cy="28" r="11" fill="#c22a3c"/><path d="M40 72c0-30 40-30 40 0z" fill="#c22a3c"/></g>',
  cgqu: '<circle cx="60" cy="34" r="14" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M34 74c0-34 52-34 52 0z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><text x="60" y="42" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="20" fill="#c22a3c">?</text>',
  cgoe: '<rect x="16" y="18" width="44" height="42" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M22 54l12-18 8 10 6-6 8 14z" fill="#2f5fe0"/><path d="M68 32l18-14 18 14z" fill="#c22a3c" stroke="#161513" stroke-width="3"/><path d="M72 34v32M86 34v32M100 34v32" stroke="#161513" stroke-width="5"/><path d="M66 70h40" stroke="#161513" stroke-width="5"/>',
  cgda: '<rect x="30" y="20" width="60" height="50" rx="5" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M31 21h58v14H31z" fill="#c22a3c"/><path d="M44 14v12M76 14v12" stroke="#161513" stroke-width="4"/><text x="60" y="60" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="20" fill="#161513">1515</text>',
  cgno: '<path d="M60 14c-26 0-26 32-10 38v8h20v-8c16-6 16-38-10-38z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M50 66h20M53 72h14" stroke="#161513" stroke-width="4"/><path d="M20 30h10M90 30h10M28 12l7 7M92 12l-7 7" stroke="#c22a3c" stroke-width="4"/>',
  cgfr: '<path d="M10 46h96M98 38l8 8-8 8" fill="none" stroke="#161513" stroke-width="4"/><g stroke="#161513" stroke-width="3"><circle cx="26" cy="46" r="8" fill="#fff"/><circle cx="54" cy="46" r="8" fill="#ffd23f"/><circle cx="82" cy="46" r="8" fill="#c22a3c"/></g><path d="M26 36V22M54 56v14M82 36V22" stroke="#161513" stroke-width="3"/>',
  myqu: '<circle cx="60" cy="36" r="15" fill="#fff" stroke="#161513" stroke-width="3"/><path d="M34 76c0-32 52-32 52 0z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M42 26c4-10 32-10 36 0" fill="none" stroke="#1fa463" stroke-width="6"/><path d="M54 40c4 4 8 4 12 0" fill="none" stroke="#161513" stroke-width="3"/>',
  mygr: '<g stroke="#161513" stroke-width="3"><path d="M16 26l20-12 20 12z" fill="#2f5fe0"/><path d="M20 28v34M36 28v34M52 28v34M14 66h44" stroke-width="5"/><path d="M66 66V36c0-20 38-20 38 0v30z" fill="#ffd23f"/><path d="M76 66V46c0-9 18-9 18 0v20z" fill="#161513"/></g>',
  myem: '<path d="M62 10L34 46h20l-8 30 38-42H62l10-24z" fill="#ffd23f" stroke="#161513" stroke-width="3"/><path d="M14 24h12M12 40h12M96 40h12M94 56h12" stroke="#c22a3c" stroke-width="4"/>',
  myli: '<path d="M14 72l28-44 14 20 10-14 40 38z" fill="#7fd6a8" stroke="#161513" stroke-width="3"/><path d="M42 28l-9 14 9-3 7 4z" fill="#fff"/><path d="M78 40V24M70 26h16M78 24v-8" stroke="#161513" stroke-width="3"/><circle cx="96" cy="22" r="8" fill="#ffd23f" stroke="#161513" stroke-width="3"/>',
  mysu: '<g stroke="#161513" stroke-width="3"><circle cx="28" cy="34" r="10" fill="#fff"/><circle cx="60" cy="34" r="10" fill="#ffd23f"/><circle cx="92" cy="34" r="10" fill="#c22a3c"/></g><g text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="18" fill="#161513"><text x="28" y="68">1</text><text x="60" y="68">2</text><text x="92" y="68">3</text></g>',
};
Object.assign(act, {
  qkset(id) {
    const [f, ep] = id.split("-");
    quick = { f, ep, n: quickSize(f, ep) };
    goTo("seance/" + id);
    render();
    scrollTo(0, 0);
  },
  qkn(n) {
    quick.n = +n;
    render();
  },
  qkt(t) {
    save("pref", { ...S.pref.v, qk: { ...S.pref.v.qk, [quick.f]: +t } });
    render();
  },
  qkgo() {
    const { f, ep, n } = quick;
    QUICK[f].start(ep, n, quickTime(f));
  },
});
