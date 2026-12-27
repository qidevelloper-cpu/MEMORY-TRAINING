/* Atelier, système de chiffres de Daniel : 109 personnages (0 à 99, et 100, 200… 900), chacun avec son action.
   Les scènes 101 à 999 naissent de deux personnages : la centaine et le reste.
     Façon A : la centaine fait l'action du petit nombre, avec lui.   Façon B : elle fait sa propre action sur lui.
   Rangement dans S.tab.v : [0 à 99] = table existante (w, p, a, e) ; h1 à h9 = centaines (p, a, e) ;
     s101 à s999 = { a, b : textes réécrits à la main ; off : façon supprimée ; e : poids des erreurs }. */
const HUNDREDS = range(9).map((i) => (i + 1) * 100);
const numSlot = (n) => (n < 100 ? n : n % 100 ? "s" + n : "h" + n / 100);
const numEntry = (n) => S.tab.v[numSlot(n)] || {};
const heroOf = (n) => (numEntry(n).p || "").trim();
const moveOf = (n) => (numEntry(n).a || "").trim();
const heroReady = (n) => !!(heroOf(n) && moveOf(n));
const saveNum = (n, o) => save("tab", { ...S.tab.v, [numSlot(n)]: { ...numEntry(n), ...o } });
/* Le nombre se découpe en personnages : 342 = 300 + 42. */
const numParts = (n) => (n < 100 || n % 100 === 0 ? [n] : [n - (n % 100), n % 100]);
const missingHeroes = (n) => numParts(n).filter((x) => !heroReady(x));

/* ---------- scènes ---------- */
const ARTICLE = /^(un|une|le|la|les|l['’]|mon|ma|mes|des|du|notre)(?=\s|['’]|$)/i;
/* « Un roi » au milieu d'une phrase devient « un roi » ; un prénom garde sa majuscule. */
const heroInside = (p) => (ARTICLE.test(p) ? p[0].toLowerCase() + p.slice(1) : p);
const heroFirst = (p) => p[0].toUpperCase() + p.slice(1);
const INFINITIVE =
  /(er|ir|oir|dre|ttre|oire)$|^(lire|rire|dire|faire|écrire|conduire|vivre|suivre|cuire|détruire|construire|sourire)$/iu;
const lowerFirst = (s) => s[0].toLowerCase() + s.slice(1);
/* L'action peut être écrite « danse », « danser », « se lave » ou « un ballon ». */
function moveText(a) {
  const text = lowerFirst(a.replace(/[.\s]+$/, "") || a),
    [first, second = ""] = text.split(/\s+/),
    verb = first === "se" ? second : first.replace(/^s['’]/, "");
  if (INFINITIVE.test(verb)) return `est en train ${/^[aeiouyéèêâîô]/.test(text) ? "d'" : "de "}${text}`;
  return ARTICLE.test(text) ? "fait " + text : text;
}
const WAYS = {
  a: {
    n: "A",
    d: "la centaine fait l'action du petit nombre, avec lui",
    make: (big, small) =>
      `${heroFirst(heroOf(big))} ${moveText(moveOf(small))} avec ${heroInside(heroOf(small))}.`,
  },
  b: {
    n: "B",
    d: "la centaine fait sa propre action sur le petit nombre",
    make: (big, small) =>
      `${heroFirst(heroOf(big))} ${moveText(moveOf(big))} sur ${heroInside(heroOf(small))}.`,
  },
};
/* Les images d'un nombre : [{ way, text, mine }]. Vide s'il manque un personnage et que rien n'est écrit. */
function numScenes(n) {
  const [big, small] = numParts(n),
    own = numEntry(n);
  if (small === undefined)
    return heroReady(n)
      ? [{ way: "", text: `${heroFirst(heroOf(n))} ${moveText(moveOf(n))}.`, mine: true }]
      : n < 100 && !heroOf(n)
        ? [{ way: "", text: tv(n), mine: false }]
        : [];
  const ready = !missingHeroes(n).length;
  return Object.keys(WAYS)
    .filter((w) => own.off !== w && (own[w] || ready))
    .map((w) => ({ way: w, text: own[w] || WAYS[w].make(big, small), mine: !!own[w] }));
}
const numText = (n) =>
  numScenes(n)
    .map((x) => x.text)
    .join(" ou ");
const numReady = (n) => (n < 100 ? heroReady(n) : numScenes(n).length > 0);

/* ---------- liste collée ---------- */
/* Une ligne : « 100 un roi ; lève son épée ». Le séparateur peut être ; | : ou une tabulation. */
function readHeroes(text) {
  const good = [],
    bad = [];
  for (const line of text.split("\n").map((x) => x.trim())) {
    if (!line) continue;
    const m = /^(\d{1,3})\s*[.):=–-]?\s*(.+)$/.exec(line),
      n = m && +m[1],
      [p, ...rest] = m ? m[2].split(/\s*[;|\t]\s*|\s+[:–-]\s+/) : [],
      a = rest.join(" ").trim();
    if (!m || !p) bad.push(line);
    else if (n < 100 || n % 100 === 0) good.push({ n, o: a ? { p: p.trim(), a } : { p: p.trim() } });
    else good.push({ n, o: { a: m[2].trim() } }); // une scène déjà écrite
  }
  return { good, bad };
}

/* ---------- pages ---------- */
let numHundred = 100, // série affichée
  numTens = 0, // dizaine affichée
  numEdit = null, // { n, way } : scène en cours de réécriture
  numNote = "", // retour après une liste collée
  NT = null; // entraînement en cours
const numHeroRow = (n) =>
  `<div class="pao hero"><b>${n}</b><input type="text" id="np${n}" data-num="p:${n}" value="${esc(numEntry(n).p || "")}" placeholder="Personnage" aria-label="Personnage de ${n}"><input type="text" id="na${n}" data-num="a:${n}" value="${esc(numEntry(n).a || "")}" placeholder="Son action" aria-label="Action de ${n}"></div>`;
const segOf = (action, list, now) =>
  `<div class="seg">${list.map(([v, t]) => `<button data-a="${action}:${v}" aria-pressed="${String(v) === String(now)}">${t}</button>`).join("")}</div>`;
function heroesV() {
  const big = HUNDREDS.filter(heroReady).length,
    small = range(100).filter(heroReady).length,
    scenes = big * small;
  return `<div class="st" style="gap:44px">${back("atelier", "Atelier")}${pageHead("atelier", "Mes personnages", `${big + small} sur 109. ${scenes ? `Ils donnent déjà ${plural(scenes, "nombre")} de plus.` : "Ajoute-les : l'appli créera tes scènes."}`)}
  <section class="st"><h2>Les centaines</h2><p>Neuf personnages, avec leur action.</p><div>${HUNDREDS.map(numHeroRow).join("")}</div></section>
  <section class="st"><h2>De 0 à 99</h2><p>Les personnages de ta table 00–99. ${small} sur 100.</p>${segOf(
    "numtens",
    range(10).map((d) => [d, d ? d * 10 : "0"]),
    numTens,
  )}<div>${range(10)
    .map((u) => numHeroRow(numTens * 10 + u))
    .join("")}</div></section>
  <section class="st"><h2>Coller ma liste</h2><p>Une ligne par nombre : le nombre, le personnage, un point-virgule, l'action.</p><textarea id="numlist" rows="5" aria-label="Ma liste de personnages" placeholder="100 un roi ; lève son épée&#10;1 un boulanger ; pétrit du pain"></textarea><div class="r"><button class="b p" data-a="numpaste">Ajouter ma liste</button></div><p class="m" id="nummsg" role="status">${numNote}</p></section>
  <section class="st"><h2>Et après ?</h2><div class="menu">${tile({ go: "#atelier/scenes", glyph: "101", t: "Voir mes scènes", d: "L'appli mélange tes personnages." })}${tile({ go: "#atelier/chiffres", glyph: "▶", t: "Entraîner mes chiffres", d: "Centaines, 0 à 99, séries, longues suites." })}</div></section></div>`;
}
function sceneV(n) {
  const list = numScenes(n),
    own = numEntry(n),
    missing = missingHeroes(n);
  if (!list.length)
    return `<li class="scene"><b>${n}</b><p class="m">Il manque ${missing.length > 1 ? "tes personnages" : "ton personnage"} ${missing.join(" et ")}, avec ${missing.length > 1 ? "leurs actions" : "son action"}.</p></li>`;
  const line = ({ way, text, mine }) =>
    numEdit?.n === n && numEdit.way === way
      ? `<div class="way2"><textarea id="numtext" rows="2" aria-label="Scène ${n}">${esc(text)}</textarea><div class="r"><button class="b p" data-a="numsave">Enregistrer</button><button class="b" data-a="numcancel">Annuler</button></div></div>`
      : `<div class="way2"><p><i class="num">${way.toUpperCase()}</i> ${esc(text)}${mine ? ' <span class="m">(la tienne)</span>' : ""}</p><div class="r"><button class="b" data-a="numedit:${n}-${way}">Modifier</button>${list.length > 1 ? `<button class="b" data-a="numoff:${n}-${way}">Supprimer</button>` : ""}${mine ? `<button class="b" data-a="numauto:${n}-${way}">Remettre l'idée de l'appli</button>` : ""}</div></div>`;
  return `<li class="scene"><b>${n}</b>${list.map(line).join("")}${own.off ? `<div><button class="b" data-a="numon:${n}">Remettre l'image ${own.off.toUpperCase()}</button></div>` : ""}</li>`;
}
function scenesV() {
  const h = numHundred,
    from = h + numTens * 10,
    list = range(10)
      .map((u) => from + u)
      .filter((n) => n % 100);
  return `<div class="st" style="gap:36px">${back("atelier/personnages", "Mes personnages")}${pageHead("atelier", `Mes scènes ${h + 1}–${h + 99}`, "Deux images par nombre. Garde les deux, ou supprime celle qui ne te parle pas.")}
  <section class="st">${segOf(
    "numhun",
    HUNDREDS.map((x) => [x, x]),
    h,
  )}${segOf(
    "numtens",
    range(10).map((d) => [d, h + d * 10]),
    numTens,
  )}</section>
  <div class="imgs2"><div class="box"><b>A</b><p>${heroFirst(WAYS.a.d)}.</p></div><div class="box"><b>B</b><p>${heroFirst(WAYS.b.d)}.</p></div></div>
  <ol class="scenes">${list.map(sceneV).join("")}</ol>
  <p class="m">Tu changes un personnage ? Ses scènes se refont toutes seules. Celles que tu as modifiées ne bougent pas.</p>
  <div><a class="b p big1" href="#atelier/chiffres">Entraîner mes chiffres</a></div></div>`;
}

/* ---------- entraînement ---------- */
const NUM_ROUND = 20,
  NUM_SLOW_MS = 3000;
const NUM_SCOPES = {
  cent: { t: "Les centaines seulement", d: "100, 200… 900", list: () => HUNDREDS },
  base: { t: "0 à 99 seulement", d: "Tes 100 personnages", list: () => range(100) },
  serie: {
    t: "Une série de scènes",
    d: "Par exemple 101 à 199",
    list: () => range(99).map((i) => numPref().h + i + 1),
  },
  tout: { t: "Tout mélanger", d: "De 0 à 999", list: () => range(1000) },
  lent: {
    t: "Mes lents, mes ratés",
    d: "Ceux qui te freinent",
    list: () => range(1000).filter((n) => numEntry(n).e > 0),
  },
};
const numPref = () => ({ sc: "base", way: "ns", h: 100, len: 9, ...(S.pref.v.num || {}) });
const setNumPref = (o) => save("pref", { ...S.pref.v, num: { ...numPref(), ...o } });
const numPool = (scope = numPref().sc) => NUM_SCOPES[scope].list().filter(numReady);
const numLogs = () => S.log.filter((e) => !e.x && e.d === "num" && e.t);
const secText = (t) => t.toFixed(1).replace(".", ",") + " s";
function numTrainV() {
  if (NT?.long) return longNumV();
  if (NT) return numCardV();
  const p = numPref(),
    pool = numPool(),
    last = numLogs().slice(-10),
    mean = last.length ? last.reduce((a, e) => a + e.t, 0) / last.length : 0;
  return `<div class="st" style="gap:44px">${back("atelier", "Atelier")}${pageHead("atelier", "Entraîner mes chiffres", mean ? `Temps moyen : ${secText(mean)}. But : 1,5 s.` : "Vise 1,5 seconde par nombre.")}
  <section class="st"><h2>Quoi travailler ?</h2><div class="menu">${Object.entries(NUM_SCOPES)
    .map(([k, x], i) => {
      const n = numPool(k).length;
      return `<button class="tile choice" data-a="numscope:${k}" aria-pressed="${k === p.sc}"><span class="gl">${k === p.sc ? "✓" : i + 1}</span><span class="tx"><b>${x.t}</b><span>${x.d}. ${n ? `${fmt(n)} prêt${n > 1 ? "s" : ""}` : k === "lent" ? "Aucun pour l'instant" : "Aucun pour l'instant : ajoute tes personnages"}.</span></span></button>`;
    })
    .join("")}</div>${
    p.sc === "serie"
      ? segOf(
          "numserie",
          HUNDREDS.map((x) => [x, `${x + 1}–${x + 99}`]),
          p.h,
        )
      : ""
  }</section>
  <section class="st"><h2>Dans quel sens ?</h2>${segOf(
    "numway",
    [
      ["ns", "Nombre → image"],
      ["sn", "Image → nombre"],
      ["mix", "Les deux"],
    ],
    p.way,
  )}<div class="r">${pool.length ? `<button class="b p big1" data-a="numgo">Commencer, ${NUM_ROUND} questions</button>` : '<a class="b p big1" href="#atelier/personnages">Ajouter mes personnages</a>'}</div></section>
  <section class="st"><h2>Longue suite</h2><p>Une suite de chiffres, coupée en groupes de trois. Une scène par groupe.</p>${segOf(
    "numlen",
    [9, 15, 30, 60, 90].map((n) => [n, `${n} chiffres`]),
    p.len,
  )}<div><button class="b" data-a="numlong">Commencer la suite</button></div></section></div>`;
}
/* L'adresse ne change pas pendant une série : il faut un vrai bouton pour en sortir. */
const stopButton = (action) => `<div><button class="b" data-a="${action}">← Arrêter</button></div>`;
function numNext() {
  const pool = numPool(NT.sc);
  let n;
  do n = pick(pool.flatMap((x) => Array(1 + Math.min(6, numEntry(x).e || 0)).fill(x)));
  while (n === NT.n && pool.length > 1);
  Object.assign(NT, { n, dir: NT.way === "mix" ? pick(["ns", "sn"]) : NT.way, open: false, t0: Date.now() });
}
function numCardV() {
  const { n, dir, open, at, ms } = NT,
    parts = numParts(n),
    answer =
      dir === "ns"
        ? `${parts.length > 1 ? `<p>${parts.map((x) => `<b>${x}</b> ${esc(heroOf(x))}`).join(" + ")}</p>` : ""}${numScenes(
            n,
          )
            .map((x) => `<p class="say">${esc(x.text)}</p>`)
            .join('<p class="m">ou</p>')}`
        : `<p class="big front">${n}</p>`;
  return `<div class="st">${stopButton("numstop")}<div class="box st drill"><p class="m">${at + 1} / ${NUM_ROUND}</p>${dir === "ns" ? `<div class="big front">${n}</div>` : `<p class="say">${esc(NT.show)}</p>`}${open ? answer : ""}<div class="r">${open ? '<button class="b" data-a="numok:0">Raté</button><button class="b p" data-a="numok:1">Je l\'avais</button>' : '<button class="b p big1" data-a="numopen">Voir la réponse</button>'}</div><p class="m">${open ? `Réponse en ${secText(ms / 1000)}.` : "Réponds à voix haute avant de regarder."}</p></div></div>`;
}
/* Longue suite : mémoriser, écrire, corriger. */
function longNumV() {
  const { it, ph, given } = NT,
    groups = it.match(/.{1,3}/g),
    head = `${stopButton("numstop")}`;
  if (ph === "mem")
    return `<div class="st">${head}<h2>Mémorise</h2><ol class="long3">${groups.map((x) => `<li><b>${x}</b><details><summary>Mon image</summary><p>${esc(numText(+x)) || "Pas encore de personnage."}</p></details></li>`).join("")}</ol><div><button class="b p big1" data-a="numhide">J'ai mémorisé</button></div></div>`;
  if (ph === "rec")
    return `<div class="st">${head}<h2>Écris la suite</h2><textarea id="numsaid" rows="4" inputmode="numeric" aria-label="Les chiffres dans l'ordre" placeholder="Tape les ${it.length} chiffres"></textarea><div><button class="b p big1" data-a="numcheck">Valider</button></div></div>`;
  const ok = [...it].filter((c, i) => c === given[i]).length;
  return `<div class="st">${head}<h2>${ok === it.length ? "Suite parfaite" : "Suite terminée"}</h2><div class="big">${ok}<span style="font-size:.45em"> / ${it.length}</span></div><p>Mémorisé en ${sec(NT.sec)}.</p><ol class="long3">${groups
    .map((x, i) => {
      const said = given.slice(i * 3, i * 3 + 3);
      return `<li class="${said === x ? "yes" : "bad"}"><b>${x}</b><p>${said === x ? "✓" : `Tu as écrit : ${esc(said) || "rien"}.`} ${esc(numText(+x))}</p></li>`;
    })
    .join("")}</ol><div class="r"><button class="b p" data-a="numlong">Une autre suite</button></div></div>`;
}
function numRoute(v, s) {
  if (v !== "atelier" || s !== "chiffres") NT = null;
  if (v !== "atelier" || s !== "scenes") numEdit = null;
  if (v !== "atelier" || s !== "personnages") numNote = "";
}
const numAnd = (x) => {
  const [n, way] = x.split("-");
  return [+n, way];
};
Object.assign(act, {
  numtens(d) {
    numTens = +d;
    render();
  },
  numhun(h) {
    numHundred = +h;
    render();
  },
  numpaste() {
    const text = $("#numlist").value,
      { good, bad } = readHeroes(text);
    if (!good.length) {
      $("#nummsg").textContent = "Rien reconnu. Exemple : 100 un roi ; lève son épée";
      return;
    }
    const v = { ...S.tab.v };
    for (const { n, o } of good) v[numSlot(n)] = { ...(v[numSlot(n)] || {}), ...o };
    save("tab", v);
    numNote = `${plural(good.length, "ligne ajoutée", "lignes ajoutées")}.${bad.length ? ` Pas compris : ${bad.slice(0, 5).map(esc).join(" / ")}` : ""}`;
    render();
  },
  numedit(x) {
    const [n, way] = numAnd(x);
    numEdit = { n, way };
    render();
    $("#numtext")?.focus();
  },
  numcancel() {
    numEdit = null;
    render();
  },
  numsave() {
    const text = $("#numtext").value.trim();
    if (text) saveNum(numEdit.n, { [numEdit.way]: text });
    numEdit = null;
    render();
  },
  numoff(x) {
    const [n, way] = numAnd(x);
    saveNum(n, { off: way });
    render();
  },
  numon(n) {
    saveNum(+n, { off: "" });
    render();
  },
  numauto(x) {
    const [n, way] = numAnd(x);
    saveNum(n, { [way]: "" });
    render();
  },
  numscope(k) {
    setNumPref({ sc: k });
    render();
  },
  numserie(h) {
    setNumPref({ h: +h });
    render();
  },
  numway(way) {
    setNumPref({ way });
    render();
  },
  numlen(n) {
    setNumPref({ len: +n });
    render();
  },
  /* Depuis le programme : la dernière sélection, ou ce qui est prêt. */
  numday() {
    goTo("atelier/chiffres");
    if (numPool().length) act.numgo();
    else render();
  },
  numgo() {
    const p = numPref();
    NT = { sc: p.sc, way: p.way, at: 0, ok: 0, sum: 0, n: -1 };
    numNext();
    NT.show = pick(numScenes(NT.n)).text;
    render();
    scrollTo(0, 0);
  },
  numstop() {
    NT = null;
    render();
    scrollTo(0, 0);
  },
  numopen() {
    NT.open = true;
    NT.ms = Date.now() - NT.t0;
    render();
  },
  numok(ok) {
    const old = numEntry(NT.n).e || 0,
      e = Math.max(0, old + (+ok ? (NT.ms > NUM_SLOW_MS ? 0 : -1) : 2));
    if (e !== old) saveNum(NT.n, { e });
    NT.at++;
    NT.ok += +ok;
    NT.sum += Math.min(NT.ms, 30000);
    if (NT.at < NUM_ROUND) {
      numNext();
      NT.show = pick(numScenes(NT.n)).text;
    } else {
      logEntry({ d: "num", s: NT.ok, n: NUM_ROUND, t: Math.round(NT.sum / NUM_ROUND / 100) / 10, l: 0 });
      NT = null;
    }
    render();
  },
  numlong() {
    NT = {
      long: 1,
      ph: "mem",
      it: range(numPref().len)
        .map(() => rnd(10))
        .join(""),
      t0: Date.now(),
    };
    render();
    scrollTo(0, 0);
  },
  numhide() {
    NT.ph = "rec";
    NT.sec = (Date.now() - NT.t0) / 1000;
    render();
    scrollTo(0, 0);
    $("#numsaid").focus();
  },
  numcheck() {
    NT.given = $("#numsaid").value.replace(/\D/g, "");
    NT.ph = "end";
    logEntry({
      d: "numl",
      s: [...NT.it].filter((c, i) => c === NT.given[i]).length,
      n: NT.it.length,
      t: Math.round(NT.sec),
      l: 0,
    });
    render();
    scrollTo(0, 0);
  },
});
document.addEventListener("input", (e) => {
  const x = e.target.dataset.num;
  if (!x) return;
  const [f, n] = x.split(":");
  saveNum(+n, { [f]: e.target.value });
});
