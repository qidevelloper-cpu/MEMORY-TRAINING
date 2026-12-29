/* Longue durée : apprendre des textes au mot près (Bible, textes, nombres) et les garder à vie.
   Méthodes : un lieu par verset (parcours), indices qui s'effacent, « règle de cinq » pour les révisions. */

/* ---------- moteur de révision ---------- */
// Révisions : le lendemain, à une semaine, un mois, trois mois, six mois, puis chaque année.
const STEPS = [1, 7, 30, 90, 180, 365];
const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
const dayLabel = (n) =>
  n <= 0
    ? "aujourd'hui"
    : n === 1
      ? "demain"
      : n < 45
        ? `dans ${n} jours`
        : `dans ${Math.round(n / 30)} mois`;
/* Une unité apprise = [étape, jour de la prochaine révision, jour de la dernière]. */
const newUnit = () => [0, today() + STEPS[0], today()];
function graded(unit, grade) {
  const [step] = unit;
  if (grade === 2) {
    const next = Math.min(step + 1, STEPS.length - 1);
    return [next, today() + STEPS[next], today()];
  }
  if (grade === 1) return [step, today() + Math.max(1, Math.round(STEPS[step] / 3)), today()];
  return [0, today() + 1, today()];
}

/* ---------- ce qui est appris ---------- */
// Documents : "b43" = un livre de la Bible ; "t…" = un texte personnel ; "cours" = les leçons ; "soins" = les fiches infirmières.
const LESSON_DOCS = ["cours", "soins", "fiches"]; // révisés dans leur propre rubrique
const unitsOf = (id) => S.docs[id]?.v.u || {};
const saveDoc = (id, v) => {
  S.docs = { ...S.docs, [id]: { t: later(S.docs[id]), v } };
  save();
};
const setUnit = (id, key, unit) =>
  saveDoc(id, { ...(S.docs[id]?.v || {}), u: { ...unitsOf(id), [key]: unit } });
const texts = () => Object.entries(S.docs).filter(([id, d]) => id[0] === "t" && !d.v.x);
const byKey = (a, b) => {
  const [c1, v1] = a.split(".").map(Number),
    [c2, v2] = b.split(".").map(Number);
  return c1 - c2 || (v1 || 0) - (v2 || 0);
};
function dueList(limit = today()) {
  const out = [];
  for (const [id, d] of Object.entries(S.docs)) {
    if (d.v.x || LESSON_DOCS.includes(id)) continue;
    for (const key of Object.keys(unitsOf(id)).sort(byKey))
      if (unitsOf(id)[key][1] <= limit) out.push({ id, key });
  }
  return out;
}
const learnedCount = (id) => Object.keys(unitsOf(id)).length;
const bibleTotal = BIBLE.reduce((a, b) => a + b[2].reduce((x, y) => x + y, 0), 0);
const bibleLearned = () => BIBLE.reduce((a, _, i) => a + learnedCount("b" + i), 0);
const newToday = () =>
  Object.keys(S.docs)
    .filter((id) => !LESSON_DOCS.includes(id))
    .reduce(
      (a, id) => a + Object.values(unitsOf(id)).filter((u) => u[0] === 0 && u[2] === today()).length,
      0,
    );

/* ---------- textes ---------- */
const packs = {};
function loadPack(n) {
  if (!packs[n])
    packs[n] = fetch(`bible/pack-${n}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("paquet " + n))))
      .catch((e) => {
        delete packs[n];
        throw e;
      });
  return packs[n];
}
async function textOf(id, key) {
  if (id[0] === "t") return S.docs[id].v.l[+key - 1] || "";
  const [c, v] = key.split(".").map(Number),
    b = +id.slice(1);
  return (await loadPack(BIBLE[b][1]))[b][c - 1][v - 1] || "";
}
const refOf = (id, key) =>
  id[0] === "t"
    ? `${S.docs[id].v.n || "Texte"}, ${S.docs[id].v.num ? "tranche" : "ligne"} ${key}`
    : `${BIBLE[+id.slice(1)][0]} ${key.replace(".", ":")}`;
const isNumber = (id) => !!S.docs[id]?.v.num;
function previousKey(key) {
  if (!key.includes(".")) return +key > 1 ? String(+key - 1) : null;
  const [c, v] = key.split(".").map(Number);
  return v > 1 ? `${c}.${v - 1}` : null;
}
// Lieu du parcours : un verset (ou une ligne) par lieu, dans l'ordre.
function placeOf(id, key) {
  const [c, v] = key.includes(".") ? key.split(".") : ["", key],
    p = S.pal.v.find((x) => x.i === (S.pref.v.lieux || {})[c ? `${id}.${c}` : id]);
  if (!p) return "";
  const l = lo(p);
  return l.length ? l[(+v - 1) % l.length] : "";
}
/* Indices qui s'effacent : tout, un mot sur deux, initiales, rien. */
const maskWord = (w) => w.replace(/[\p{L}\p{N}]+/gu, (m) => m[0] + "·".repeat(Math.min(m.length - 1, 6)));
function hintText(text, stage) {
  if (stage === 0) return text;
  return text
    .split(" ")
    .map((w, i) => (stage === 1 && i % 2 === 0 ? w : maskWord(w)))
    .join(" ");
}
/* Comparaison mot à mot : renvoie les mots attendus, justes ou non, et le nombre d'erreurs. */
function compareWords(expected, given) {
  const a = expected.split(/\s+/).filter((w) => norm(w)),
    b = given.split(/[\s'’-]+/).filter((w) => norm(w)),
    A2 = a.flatMap((w, i) =>
      w
        .split(/['’-]/)
        .filter((x) => norm(x))
        .map((x) => ({ w: norm(x), i })),
    ),
    n = A2.length,
    m = b.length,
    T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      T[i][j] = A2[i].w === norm(b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const missed = new Set();
  let i = 0,
    j = 0;
  while (i < n) {
    if (j < m && A2[i].w === norm(b[j])) {
      i++;
      j++;
    } else if (j < m && T[i][j + 1] >= T[i + 1][j]) j++;
    else missed.add(A2[i++].i);
  }
  return { words: a.map((w, k) => ({ w, ok: !missed.has(k) })), errors: missed.size, extra: m - T[0][0] };
}

/* ---------- séance d'apprentissage ou de révision ---------- */
// LS = { mode: "learn" | "review", list: [{id, key}], i, stage, shown, results, chain }
let LS = null;
async function openSession(mode, list) {
  if (!list.length) return;
  LS = { mode, list, i: 0, stage: 0, shown: false, typed: null, results: [], chain: false };
  if (view() !== "bible") location.hash = "bible";
  await showSession();
  scrollTo(0, 0);
}
async function showSession() {
  const { id, key } = LS.list[LS.i] || {};
  LS.error = false;
  try {
    if (id) {
      LS.text = await textOf(id, key);
      const p = previousKey(key);
      LS.before = p && !isNumber(id) ? await textOf(id, p) : "";
    }
  } catch {
    LS.error = true;
  }
  render();
}
function sessionV() {
  const { mode, list, i, results } = LS,
    end = i >= list.length;
  if (end) return sessionEndV();
  const { id, key } = list[i],
    place = placeOf(id, key),
    head = `<div class="bar"><b>${LS.chain ? "Tout réciter" : mode === "learn" ? "Apprendre" : "Réviser"}, ${i + 1} / ${list.length}</b><span class="tr"><i style="width:${(i / list.length) * 100}%"></i></span><button class="b" data-a="lquit">Arrêter</button></div>`;
  if (LS.error)
    return `<div class="stage">${head}<h2>Le texte ne se charge pas</h2><p>Vérifie ta connexion, puis réessaie. Rien n'est perdu.</p><div><button class="b p" data-a="lretry">Réessayer</button></div></div>`;
  const cue = LS.before
      ? `<p class="m">Juste avant : … ${esc(LS.before.split(" ").slice(-7).join(" "))}</p>`
      : "",
    where = place ? `<p class="lieu">Lieu : <b>${esc(place)}</b></p>` : "",
    title = `<h2>${esc(refOf(id, key))}</h2>${where}${cue}`,
    big = (t) => `<p class="verse${isNumber(id) ? " num" : ""}">${esc(t)}</p>`;
  if (mode === "learn" && !LS.chain) {
    const steps = [
      [
        "Lis à voix haute deux fois. Imagine une scène vive et absurde sur le premier mot et l'idée du verset" +
          (place ? ", posée à ce lieu." : "."),
        "Cacher un mot sur deux",
      ],
      ["Récite en complétant les mots cachés.", "Ne garder que les initiales"],
      ["Récite avec les seules initiales.", "Tout cacher"],
    ];
    if (LS.stage < 3)
      return `<div class="stage">${head}${title}<p>${steps[LS.stage][0]}</p>${big(hintText(LS.text, LS.stage))}<div class="r"><button class="b p" data-a="lstage:${LS.stage + 1}">${steps[LS.stage][1]}</button>${LS.stage ? `<button class="b" data-a="lstage:${LS.stage - 1}">Revenir</button>` : ""}${speakButton()}</div></div>`;
  }
  return `<div class="stage">${head}${title}${LS.shown ? shownV(big) : hiddenV()}</div>`;
}
const speakButton = () =>
  "speechSynthesis" in self ? '<button class="b" data-a="lsay">Écouter</button>' : "";
function hiddenV() {
  const hint = LS.hint ? `<p class="verse">${esc(hintText(LS.text, 2))}</p>` : "";
  return `<p>Récite de mémoire, à voix haute. Tu peux aussi l'écrire pour un contrôle au mot près.</p>${hint}
  <textarea id="recite" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Ton texte" placeholder="Facultatif : écris ici">${esc(LS.draft || "")}</textarea>
  <div class="r"><button class="b p" data-a="lshow">Vérifier</button>${LS.hint ? "" : '<button class="b" data-a="lhint">Voir les initiales</button>'}</div>`;
}
function shownV(big) {
  const t = LS.typed;
  const body = t
    ? `<p class="verse">${t.words.map((x) => (x.ok ? esc(x.w) : `<mark>${esc(x.w)}</mark>`)).join(" ")}</p><p class="m">${t.errors ? `${t.errors} mot${t.errors > 1 ? "s" : ""} manquant${t.errors > 1 ? "s" : ""} ou faux, surligné${t.errors > 1 ? "s" : ""}.` : t.extra ? `Texte juste, avec ${t.extra} mot${t.extra > 1 ? "s" : ""} en trop.` : "Au mot près, bravo."}</p>`
    : big(LS.text);
  return `${body}<p>Comment c'était ?</p><div class="r"><button class="b" data-a="lgrade:0">Oublié</button><button class="b" data-a="lgrade:1">Hésitant</button><button class="b p" data-a="lgrade:2">Par cœur</button></div>`;
}
function sessionEndV() {
  const good = LS.results.filter((x) => x === 2).length,
    learn = LS.mode === "learn";
  if (learn && !LS.chain && LS.list.length > 1)
    return `<div class="stage"><h1>${LS.list.length} appris</h1><p>Première révision, la plus importante : récite tout à la suite, maintenant.</p><div class="r"><button class="b p" data-a="lchain">Tout réciter</button><button class="b" data-a="lquit">Plus tard</button></div></div>`;
  return `<div class="stage"><h1>${learn ? "C'est ancré pour aujourd'hui" : "Révisions terminées"}</h1><div class="big">${good}<span style="font-size:.45em"> / ${LS.results.length}</span></div><p>récités par cœur. ${learn ? "Ils reviennent demain, puis dans une semaine, un mois, trois mois et six mois." : "Ce qui a été oublié revient demain."}</p><div><button class="b p" data-a="lquit">Terminer</button></div></div>`;
}

/* ---------- page ---------- */
let bookOpen = null;
const bpref = () => ({ book: 42, ch: 0, n: 3, ...(S.pref.v.bible || {}) });
/* Prochains versets à apprendre, à partir du livre et du chapitre choisis. */
function nextVerses(count) {
  const p = bpref(),
    id = "b" + p.book,
    seen = unitsOf(id),
    out = [];
  for (let c = p.ch; c < BIBLE[p.book][2].length && out.length < count; c++)
    for (let v = 1; v <= BIBLE[p.book][2][c] && out.length < count; v++)
      if (!seen[`${c + 1}.${v}`]) out.push({ id, key: `${c + 1}.${v}` });
  return out;
}
function projection() {
  const n = bpref().n,
    left = bibleTotal - bibleLearned(),
    years = left / n / 365;
  return `À ${n} verset${n > 1 ? "s" : ""} nouveau${n > 1 ? "x" : ""} par jour, la Bible entière demande ${years < 1.5 ? Math.round(years * 12) + " mois" : years.toFixed(1).replace(".", ",") + " ans"}, sans jour manqué. Compte aussi environ ${n * STEPS.length} révisions par jour en régime de croisière.`;
}
function palaceSelect(key, label) {
  if (!S.pal.v.length)
    return `<p class="m">Crée d'abord un palais dans l'Atelier : tu poseras un verset par lieu.</p>`;
  const cur = (S.pref.v.lieux || {})[key] || "";
  return `<label class="st" style="gap:6px"><b>${label}</b><select data-lieu="${key}"><option value="">Sans palais</option>${S.pal.v.map((p) => `<option value="${esc(p.i)}" ${p.i === cur ? "selected" : ""}>${esc(p.n || "Sans nom")}, ${lo(p).length} lieux</option>`).join("")}</select></label>`;
}
function longV() {
  if (LS) return sessionV();
  const due = dueList(),
    p = bpref(),
    book = BIBLE[p.book],
    next = nextVerses(p.n),
    first = next[0]?.key.split(".")[0],
    week = [1, 2, 3, 4, 5, 6, 7].map((d) => dueList(today() + d).length - dueList(today() + d - 1).length),
    top = Math.max(1, ...week);
  const known = bibleLearned();
  return `<div class="st" style="gap:44px">${pageHead("bible", "Bible", `${fmt(known)} verset${known > 1 ? "s" : ""} appris sur ${fmt(bibleTotal)}`)}
  <section class="st"><h2>1. Réviser</h2><p>${due.length ? `<b>${due.length} passage${due.length > 1 ? "s" : ""}</b> à réciter aujourd'hui.` : "Rien à réviser aujourd'hui."}</p>${due.length ? '<div><button class="b p big1" data-a="lreview">Réviser maintenant</button></div>' : ""}
  <details><summary>Quand un verset revient-il ?</summary><p>Le lendemain, puis après une semaine, un mois, trois mois, six mois, et chaque année.</p>${week.some(Boolean) ? `<h3 style="margin-top:14px">Les sept prochains jours</h3><div class="wk" aria-label="Révisions des sept prochains jours">${week.map((x, i) => `<span><i style="height:${(x / top) * 56 + 2}px"></i>${x}<small>${i ? "+" + (i + 1) + " j" : "demain"}</small></span>`).join("")}</div>` : ""}</details></section>
  <section class="st"><h2>2. Apprendre</h2>${next.length ? `<div><button class="b p big1" data-a="blearn">Commencer : ${esc(refOf(next[0].id, next[0].key))}${next.length > 1 ? ` et ${next.length - 1} de plus` : ""}</button></div>` : "<p>Tout ce passage est appris. Choisis un autre livre ou chapitre.</p>"}<h3>Choisir le passage</h3>
  <div class="opt"><label class="st" style="gap:6px"><b>Livre</b><select id="bbook">${BIBLE.map((b, i) => `<option value="${i}" ${i === p.book ? "selected" : ""}>${esc(b[0])}</option>`).join("")}</select></label><label class="st" style="gap:6px"><b>Chapitre</b><select id="bch">${book[2].map((n, i) => `<option value="${i}" ${i === p.ch ? "selected" : ""}>${i + 1} (${n} versets)</option>`).join("")}</select></label>
  <div><h3>Versets nouveaux par jour</h3><div class="seg">${[1, 3, 5, 10, 20].map((n) => `<button data-a="bn:${n}" aria-pressed="${n === p.n}">${n}</button>`).join("")}</div></div>${first ? palaceSelect(`b${p.book}.${first}`, `Palais pour ${esc(book[0])} ${first}`) : ""}</div>
  <details><summary>Combien de temps pour toute la Bible ?</summary><p>${projection()} Traduction Louis Segond 1910.</p></details>
  <details class="map"><summary>Ma progression livre par livre</summary><div class="books">${BIBLE.map(
    (b, i) => {
      const t = b[2].reduce((x, y) => x + y, 0),
        l = learnedCount("b" + i);
      return `<button data-a="bopen:${i}"><span>${esc(b[0])}</span><span class="tr"><i style="width:${(l / t) * 100}%"></i></span><span>${l} / ${t}</span></button>`;
    },
  ).join("")}</div></details></section>
  <section class="st"><h2>3. Mes textes</h2><p>Un discours, un cours, un poème, ou les décimales de π.</p>
  ${texts().map(textCard).join("")}
  <div class="r"><button class="b p" data-a="tnew">Ajouter un texte</button>${texts().some(([, d]) => d.v.num) ? "" : '<button class="b" data-a="tpi">Ajouter 1 000 décimales de π</button>'}</div></section><p class="m" id="sync"></p></div>`;
}
function textCard([id, d]) {
  const l = learnedCount(id),
    t = d.v.l.length,
    left = d.v.l.map((_, i) => String(i + 1)).filter((k) => !unitsOf(id)[k]),
    step = Math.min(left.length, d.v.num ? 2 : 3);
  if (d.v.edit)
    return `<div class="box st"><input type="text" id="tn${id}" data-x="n:${id}" value="${esc(d.v.n)}" aria-label="Titre" placeholder="Titre"><textarea id="tl${id}" data-x="l:${id}" rows="8" aria-label="Texte, une ligne par lieu" placeholder="Colle ton texte : une ligne par lieu">${esc(d.v.l.join("\n"))}</textarea><div class="r"><button class="b p" data-a="tok:${id}">Enregistrer</button><button class="b" data-a="tdel:${id}">Supprimer</button></div></div>`;
  return `<div class="box st"><div class="r sp"><h3>${esc(d.v.n || "Sans titre")}</h3><span class="m">${l} / ${t}${d.v.num ? " tranches de 20 chiffres" : " lignes"}</span></div><span class="tr full"><i style="width:${t ? (l / t) * 100 : 0}%"></i></span>${palaceSelect(id, "Palais")}<div class="r">${step ? `<button class="b p" data-a="tlearn:${id}">Apprendre ${step} de plus</button>` : ""}${l ? `<button class="b" data-a="trecite:${id}">Tout réciter</button>` : ""}${d.v.num ? `<button class="b" data-a="tdel:${id}">Supprimer</button>` : `<button class="b" data-a="tedit:${id}">Modifier</button>`}</div></div>`;
}
/* π par la formule de Machin, en entiers : aucune décimale recopiée à la main. */
function piDigits(n) {
  const one = 10n ** BigInt(n + 10),
    arctan = (x) => {
      let term = one / x,
        sum = term,
        k = 1n,
        sign = -1n;
      const x2 = x * x;
      while (term > 0n) {
        term /= x2;
        k += 2n;
        sum += (sign * term) / k;
        sign = -sign;
      }
      return sum;
    };
  return String(4n * (4n * arctan(5n) - arctan(239n))).slice(1, n + 1);
}

/* ---------- actions ---------- */
const learnable = (id, count) =>
  S.docs[id].v.l
    .map((_, i) => ({ id, key: String(i + 1) }))
    .filter((x) => !unitsOf(id)[x.key])
    .slice(0, count);
Object.assign(act, {
  lreview: () => openSession("review", dueList()),
  blearn: () => openSession("learn", nextVerses(bpref().n)),
  bn(n) {
    save("pref", { ...S.pref.v, bible: { ...bpref(), n: +n } });
    render();
  },
  bopen(i) {
    save("pref", { ...S.pref.v, bible: { ...bpref(), book: +i, ch: 0 } });
    render();
    scrollTo(0, 0);
  },
  lstage(n) {
    LS.stage = +n;
    render();
  },
  lhint() {
    LS.draft = $("#recite")?.value || "";
    LS.hint = true;
    render();
  },
  lshow() {
    const v = $("#recite")?.value.trim();
    LS.typed = v
      ? compareWords(
          LS.text,
          isNumber(LS.list[LS.i].id) ? v.replace(/\D/g, "").replace(/(\d{2})(?=\d)/g, "$1 ") : v,
        )
      : null;
    LS.shown = true;
    render();
  },
  lgrade(n) {
    const { id, key } = LS.list[LS.i],
      known = unitsOf(id)[key];
    // La récitation finale d'un apprentissage ne repousse pas la révision du lendemain.
    if (LS.mode === "learn") setUnit(id, key, newUnit());
    else if (known && !(LS.free && known[1] > today())) setUnit(id, key, graded(known, +n));
    LS.results.push(+n);
    LS.i++;
    Object.assign(LS, { stage: 0, shown: false, hint: false, typed: null, draft: "" });
    if (LS.i >= LS.list.length && (LS.mode === "review" || LS.chain || LS.list.length === 1))
      logPractice(
        LS.mode === "learn" ? "app" : "rev",
        LS.results.filter((x) => x === 2).length,
        LS.results.length,
      );
    showSession();
    scrollTo(0, 0);
  },
  lchain() {
    Object.assign(LS, { chain: true, i: 0, results: [] });
    showSession();
  },
  lretry: () => showSession(),
  lsay() {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(LS.text);
      u.lang = "fr-FR";
      speechSynthesis.speak(u);
    } catch {}
  },
  lquit() {
    self.speechSynthesis?.cancel();
    LS = null;
    render();
    scrollTo(0, 0);
  },
  tnew() {
    const id = "t" + Date.now().toString(36);
    saveDoc(id, { n: "", l: [], u: {}, edit: 1 });
    render();
    $("#tn" + id).focus();
  },
  tedit(id) {
    saveDoc(id, { ...S.docs[id].v, edit: 1 });
    render();
  },
  tok(id) {
    const { edit, ...v } = S.docs[id].v;
    v.l = $("#tl" + id)
      .value.split("\n")
      .map((x) => x.trim())
      .filter(Boolean);
    // Une ligne déplacée garde ses révisions : on la retrouve par son texte.
    const old = S.docs[id].v,
      kept = {};
    v.l.forEach((line, i) => {
      const was = old.l.indexOf(line);
      if (was >= 0 && old.u[was + 1]) kept[i + 1] = old.u[was + 1];
    });
    v.u = kept;
    saveDoc(id, v);
    render();
  },
  tdel(id, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Vraiment supprimer ?";
      return;
    }
    saveDoc(id, { x: 1, n: "", l: [], u: {} });
    render();
  },
  tpi() {
    const d = piDigits(1000);
    saveDoc("t" + Date.now().toString(36), {
      n: "Décimales de π",
      num: 1,
      l: d.match(/.{20}/g).map((x) => x.match(/../g).join(" ")),
      u: {},
    });
    render();
  },
  tlearn: (id) => openSession("learn", learnable(id, isNumber(id) ? 2 : 3)),
  async trecite(id) {
    await openSession(
      "review",
      Object.keys(unitsOf(id))
        .sort(byKey)
        .map((key) => ({ id, key })),
    );
    LS.free = true; // récitation libre : ne touche pas aux dates déjà fixées
  },
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "bbook") save("pref", { ...S.pref.v, bible: { ...bpref(), book: +t.value, ch: 0 } });
  else if (t.id === "bch") save("pref", { ...S.pref.v, bible: { ...bpref(), ch: +t.value } });
  else if (t.dataset.lieu)
    save("pref", { ...S.pref.v, lieux: { ...(S.pref.v.lieux || {}), [t.dataset.lieu]: t.value } });
  else return;
  render();
});
document.addEventListener("input", (e) => {
  const x = e.target.dataset.x;
  if (!x) return;
  const [f, id] = x.split(":");
  if (f === "n") saveDoc(id, { ...S.docs[id].v, n: e.target.value });
});
