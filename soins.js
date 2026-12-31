/* Soins infirmiers, 2e partie : pages, séries, récitation et examen blanc.
   Progression : S.docs.soins.u["os.forme"] = [étape, jour dû, dernier jour, meilleur score sur 100, premier jour]. */
const sheetUnit = (key) => unitsOf("soins")[key];
const sheetsDue = () => allSheets.filter((x) => sheetUnit(x.key)?.[1] <= today());
const sheetsKnown = () => allSheets.filter((x) => sheetUnit(x.key));
const plural = (n, one, many = one + "s") => `${n} ${n > 1 ? many : one}`;
const DOUBLE_PICK_MS = 250, // un double appui ne doit pas répondre aussi à la question suivante
  EXAM_SECONDS = 15 * 60,
  REVIEW_SHEETS = 6, // fiches par série de révision, pour rester sous dix minutes
  ALMOST = 0.5; // sous ce score, une fiche révisée repart du début
// Série ouverte, ou null : { mode, qs, n, ok, given, results, title, from, … }. Modes : fiche, revision, exo, examen, reciter.
let SI = null,
  examTimer = null;
// Séries sans correction avant la fin, avec un temps limite.
const SILENT = ["examen", "defi"];

/* ---------- adresses : #cours/si, si-os, si-os.forme, si-prog, si-serie, si-diapos-os ---------- */
function nursingRoute(v, s) {
  if (v !== "cours" || s !== "si-serie") SI = null;
  if (v !== "cours" || s !== "si-" + SL?.id) SL = null;
  if (v !== "cours" || !["si-defi", "si-serie"].includes(s)) quitDefi();
  if (!SI && ["rec", "res"].includes(SD?.ph)) quitDefi(); // touche Retour pendant le rappel
}
const isNursing = () => /^si(-|$)/.test(sub());
function nursingV() {
  const s = sub().slice(3);
  if (s === "serie" && SI)
    return `<div class="st lesson">${SI.mode === "reciter" ? reciteV() : seriesV()}</div>`;
  if (s === "prog") return nursePlansV();
  if (s === "defi") return SD?.ph ? defiPlayV() : defiHomeV();
  if (s.startsWith("diapos-")) return slidesV(s.slice(7));
  const x = findSheet(s),
    c = findCourse(s);
  return x ? sheetV(x) : c ? nurseCourseV(c) : nurseHomeV();
}

/* ---------- pages ---------- */
function nurseHomeV() {
  const known = sheetsKnown().length;
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "Soins infirmiers", `${plural(known, "fiche apprise", "fiches apprises")} sur ${allSheets.length}`)}
  ${memoBox("si")}
  ${coursesHomeV()}
  ${decksHomeV()}
  ${nurseTodayV()}
  ${turboBox("si")}
  <section class="st"><h2>Compétition</h2><p>Mémorise un paquet de notions contre la montre, puis restitue tout. Points, niveaux et records.</p><div><a class="b p big1" href="#cours/si-defi">Entrer en compétition</a></div></section>
  <section class="st"><h2>Mes six cours</h2><div class="menu">${SOINS.map((c, i) => {
    const n = c.f.filter((f) => sheetUnit(`${c.id}.${f.id}`)).length;
    return tile({
      go: `#cours/si-${c.id}`,
      glyph: i + 1,
      t: c.t,
      d: `${n} sur ${c.f.length} fiches`,
      bar: n / c.f.length,
    });
  }).join("")}</div></section>
  <section class="st"><h2>Examen blanc</h2><p>${EXAM_QUESTIONS} questions, ${EXAM_SECONDS / 60} minutes. La correction vient à la fin.</p><div class="r">${known ? '<button class="b p" data-a="siexam:vu">Sur mes fiches apprises</button>' : ""}<button class="b ${known ? "" : "p"}" data-a="siexam:tout">Sur les six cours</button></div></section>
  ${slidesHomeV()}</div>`;
}
/* « À faire aujourd'hui », ou le choix du programme si aucun n'est commencé. */
function nurseTodayV() {
  const p = nursePlan();
  if (!p)
    return `<section class="st"><h2>Mon programme</h2><p>Dix programmes au choix : express, par région du corps, longue durée…</p><div><a class="b p big1" href="#cours/si-prog">Choisir mon programme</a></div></section>`;
  return `<section class="st"><h2>À faire aujourd'hui</h2><p><b>${p.n}</b>. ${nursePlanState(p)}</p><div class="tasks" style="--c:${colorOf("cours")}">${taskButtons(nurseTasks(p))}</div><div><a class="b" href="#cours/si-prog">Mon programme et mon calendrier</a></div></section>`;
}
function sheetState(key) {
  const u = sheetUnit(key);
  if (!u) return "";
  return u[1] <= today() ? "À revoir" : u[0] >= MASTERED ? "Maîtrisée" : "Apprise";
}
function nurseCourseV(c) {
  const next = c.f.find((f) => !sheetUnit(`${c.id}.${f.id}`)),
    known = c.f.filter((f) => sheetUnit(`${c.id}.${f.id}`)).length,
    row = (f, i) => {
      const key = `${c.id}.${f.id}`,
        state = sheetState(key);
      return `<li><a href="#cours/si-${key}" class="${state && state !== "À revoir" ? "ok" : ""}"><i class="num">${i + 1}</i><span>${f.t}</span><small>${state}</small></a></li>`;
    };
  return `<div class="st" style="gap:44px">${back("cours/si", "Soins infirmiers")}${pageHead("cours", c.t, c.about)}
  ${next ? `<section class="st"><h2>Ma prochaine fiche</h2><div><a class="b p big1" href="#cours/si-${c.id}.${next.id}">Ouvrir : ${next.t}</a></div></section>` : ""}
  <section class="st"><h2>Les ${c.f.length} fiches</h2><ol class="less">${c.f.map(row).join("")}</ol></section>
  <section class="st"><h2>Aller plus loin</h2><div class="r"><button class="b" data-a="siexam:${c.id}">Examen blanc de ce cours</button><a class="b" href="#cours/si-diapos-${c.id}">Les ${c.slides} diapos</a></div>
  ${S.pal.v.length ? `<p>Range les fiches dans un palais : le lieu s'affiche quand tu récites.</p><div class="box st">${palaceSelect(`si.${c.id}`, `Palais de « ${c.t} »`)}</div>` : `<p>Avec un palais, chaque fiche a son lieu. <a href="#atelier/palais">Créer un palais</a></p>`}</section>
  <p class="m">${plural(known, "fiche apprise", "fiches apprises")}. Résumés écrits d'après les cours de M. Kouakou Alexis, INFAS de Daloa.</p></div>`;
}
/* Lieu d'une fiche dans le palais choisi pour son cours. */
function sheetPlace(x) {
  const p = S.pal.v.find((y) => y.i === S.pref.v.lieux?.[`si.${x.c.id}`]),
    l = p ? lo(p) : [];
  return l.length ? l[x.c.f.indexOf(x.f) % l.length] : "";
}
const sheetTable = ([title, head, rows]) =>
  `<h3>${title}</h3><div class="grid2"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
const sheetList = ([title, items, any]) =>
  `<h3>${title}</h3><${any ? "ul" : "ol"}>${items.map((x) => `<li>${x}</li>`).join("")}</${any ? "ul" : "ol"}>`;
function sheetV(x) {
  const { c, f, key } = x,
    u = sheetUnit(key),
    where = sheetPlace(x),
    drills = Object.entries(DRILL_KINDS).filter(([, d]) => d.make(x).length),
    next = c.f[c.f.indexOf(f) + 1];
  return `<div class="st lesson" style="gap:36px">${back("cours/si-" + c.id, c.t)}${pageHead("cours", f.t, `Fiche ${c.f.indexOf(f) + 1} sur ${c.f.length}`)}
  ${u ? `<p>${sheetState(key)}. Prochaine révision ${dayLabel(u[1] - today())}, meilleur score ${u[3]} %.</p>` : ""}${where ? `<p class="lieu">Lieu : <b>${esc(where)}</b></p>` : ""}
  <section class="st read"><h2>L'essentiel</h2><ul>${f.e.map((s) => `<li>${boldText(s)}</li>`).join("")}</ul></section>
  ${schemasOf(x)
    .map((s) => `<section class="st"><h2>Schéma</h2>${schemaSvg(s)}${schemaLegend(s)}</section>`)
    .join("")}
  ${sheetSlides(x)}
  <section class="st read"><h2>Les détails</h2><ul>${f.d.map((s) => `<li>${boldText(s)}</li>`).join("")}</ul>${(f.a || []).map(sheetTable).join("")}${(f.l || []).map(sheetList).join("")}${f.n ? `<p class="lieu"><b>À vérifier.</b> ${f.n}</p>` : ""}</section>
  <section class="st"><h2>${u ? "Revoir la fiche" : "Apprendre la fiche"}</h2><p>Récite d'abord l'essentiel. Puis réponds aux questions : à 80 % de réponses justes, la fiche est apprise.</p><div class="r"><button class="b" data-a="sirecite:${key}">Réciter l'essentiel</button><button class="b p" data-a="sisheet:${key}">Répondre aux questions</button></div></section>
  <section class="st"><h2>S'entraîner</h2><div class="menu">${tile({ go: "sdsheet:" + key, glyph: "⏱", t: "Contre la montre", d: "Mémorise cette fiche en deux minutes, puis restitue-la." })}${tile({ go: "sihole:" + key, glyph: "…", t: "Texte à trous", d: "Trois niveaux, de plus en plus vide." })}${drills
    .map(([k, d]) => tile({ go: `sidrill:${key}.${k}`, glyph: DRILL_GLYPHS[k], t: d.t, d: d.d }))
    .join("")}</div></section>
  ${next ? `<div><a class="b" href="#cours/si-${c.id}.${next.id}">Fiche suivante : ${next.t}</a></div>` : ""}</div>`;
}
const DRILL_GLYPHS = { qcm: "✓", qui: "?", liste: "1", tableau: "▦", schema: "✎" };

/* ---------- série de questions ---------- */
function openSeries(o) {
  clearInterval(examTimer);
  SI = { n: 0, ok: 0, given: null, results: [], from: sub(), t0: Date.now(), ...o };
  prepareQuestion();
  goTo("cours/si-serie");
  render();
  scrollTo(0, 0);
}
/* Cases vides de la question à cases : la première est choisie. */
function prepareQuestion() {
  const q = SI.qs?.[SI.n];
  SI.shownAt = Date.now();
  SI.given = null;
  SI.put = q?.kind === "place" ? q.slots.map(() => null) : null;
  SI.cur = 0;
}
function seriesV() {
  const { qs, n, mode } = SI;
  if (n >= qs.length) return seriesEndV();
  const q = qs[n],
    x = findSheet(q.key),
    exam = SILENT.includes(mode),
    body = { choice: choiceV, place: placeV, write: writeV }[q.kind](q);
  return `<div class="bar"><b>${n + 1} / ${qs.length}</b><span class="tr"><i style="width:${(n / qs.length) * 100}%"></i></span>${exam ? '<b id="siclk"></b>' : ""}<button class="b" data-a="siquit">Arrêter</button></div>
  <p class="m">${mode === "fiche" || mode === "exo" ? x.f.t : exam ? x.c.t : `${x.c.t}, ${x.f.t}`}</p><div class="box st">${body}</div>`;
}
const QUESTION_LEAD = { qui: "Qui suis-je ?", trou: "Complète la phrase" };
function choiceV(q) {
  const lead = QUESTION_LEAD[q.type] ? `<p class="note2">${QUESTION_LEAD[q.type]}</p>` : "";
  if (SI.given === null)
    return `${lead}<div class="big calc ask">${esc(q.ask)}</div><div class="opts">${q.choices.map((c, i) => `<button class="b" data-a="sipick:${i}">${esc(c)}</button>`).join("")}</div>`;
  const right = SI.given === q.good;
  return `${lead}<div class="big calc ask">${esc(q.ask)}</div><div class="opts">${q.choices
    .map(
      (c) =>
        `<span class="${c === q.good ? "yes" : c === SI.given ? "bad" : ""}">${c === q.good ? "✓ " : c === SI.given ? "✗ " : ""}${esc(c)}</span>`,
    )
    .join(
      "",
    )}</div><div role="status"><p><b>${right ? "Juste." : "Pas encore."}</b> ${esc(q.say)}</p></div>${nextButton()}`;
}
const nextButton = () =>
  `<div><button class="b p" data-a="sinext">${SI.n + 1 === SI.qs.length ? "Voir le résultat" : "Question suivante"}</button></div>`;
/* Réponse écrite, sans choix proposés. */
const writeV = (q) =>
  `<div class="big calc ask">${esc(q.ask)}</div><label class="free wide">Ta réponse<input type="text" id="siw" autocomplete="off" autocapitalize="off" spellcheck="false"></label><div class="r"><button class="b p" data-a="siwrite">Valider</button></div>`;
/* Une case : vide, remplie, ou corrigée. */
function slotV(q, i, right) {
  const g = SI.put[i],
    text = g === null ? "" : esc(q.pool[g]);
  if (!SI.given)
    return `<button class="slot ${i === SI.cur ? "cur" : ""}" data-a="sislot:${i}" aria-label="Case ${i + 1}${text ? " : " + text : ", vide"}">${text || "…"}</button>`;
  return right[i]
    ? `<span class="slot yes">${text}</span>`
    : `<span class="slot bad">${text ? `<s>${text}</s> ` : ""}${q.any ? "✗" : esc(q.good[i])}</span>`;
}
function placeV(q) {
  const right = SI.given ? placedRight(q, SI.put) : [],
    slot = (i) => slotV(q, i, right),
    rows = () => q.slots.map((s, i) => `<li><b>${esc(s)}</b>${slot(i)}</li>`).join(""),
    views = {
      list: () => `<ol class="fill">${rows()}</ol>`,
      schema: () =>
        `${schemaSvg(
          SCHEMAS.find((s) => s.id === q.schema),
          SI.given ? -1 : SI.cur,
        )}<ol class="fill">${rows()}</ol>`,
      table: () =>
        `<ol class="fill wide">${q.rows.map((r, i) => `<li><span>${r.map((v, j) => (j === q.col ? "" : j ? `<small>${q.head[j]} : ${v}</small>` : `<b>${v}</b>`)).join("")}</span>${slot(i)}</li>`).join("")}</ol>`,
      text: () =>
        `<div class="clz">${q.parts.map((line) => `<p>${line.map((t) => (typeof t === "number" ? slot(t) : esc(t))).join("")}</p>`).join("")}</div>`,
    },
    title = q.view === "table" ? `${q.ask} : ${q.head[q.col].toLowerCase()} ?` : q.ask,
    hint = q.any
      ? "L'ordre ne compte pas. Il y a des intrus."
      : q.view === "list"
        ? "Range dans le bon ordre."
        : "";
  return `<h2>${esc(title)}</h2>${hint ? `<p>${hint}</p>` : ""}${views[q.view]()}${SI.given ? placeResultV(q, right) : poolV(q)}`;
}
function poolV(q) {
  const empty = SI.put.filter((g) => g === null).length;
  const at =
      SI.cur < 0
        ? ""
        : { list: `Case ${SI.cur + 1}`, schema: `Numéro ${SI.cur + 1}`, table: q.slots[SI.cur] }[q.view],
    lead = at ? `<p><b>${esc(at)}</b> : choisis l'étiquette.</p>` : "";
  return `<div class="labels" role="group" aria-label="Étiquettes à placer">${lead}${q.pool.map((w, i) => (SI.put.includes(i) ? "" : `<button class="b" data-a="siput:${i}">${esc(w)}</button>`)).join("")}</div><div><button class="b ${empty ? "" : "p"}" data-a="sicheck">${empty ? `Valider avec ${plural(empty, "case vide", "cases vides")}` : "Valider"}</button></div>`;
}
function placeResultV(q, right) {
  const n = right.filter(Boolean).length,
    missed = q.any ? q.good.filter((g) => !SI.put.some((i) => i !== null && q.pool[i] === g)) : [];
  return `<div role="status"><p><b>${n === right.length ? "Tout est juste." : `${n} sur ${right.length}.`}</b>${missed.length ? ` Il manquait : ${esc(missed.join(", "))}.` : ""}</p></div>${nextButton()}`;
}
/* Les étiquettes restent collées en bas de l'écran : la case à remplir doit rester visible au-dessus. */
function keepSlotVisible() {
  const pool = $(".labels"),
    slot = SI.qs[SI.n].view === "schema" ? $(".schema") : $(".slot.cur");
  if (!pool || !slot) return;
  const a = slot.getBoundingClientRect(),
    low = pool.getBoundingClientRect().top - 12;
  if (a.bottom > low || a.top < 0) scrollBy(0, a.top < 0 ? a.top - 12 : Math.min(a.bottom - low, a.top - 12));
}
/* Une question à cases compte juste à partir de 80 % de cases justes. */
function judge(right, given) {
  record(right, given);
  if (SILENT.includes(SI.mode)) return nextQuestion(); // pas de correction avant la fin
  render();
  $('[data-a="sinext"]')?.focus({ preventScroll: true });
}
/* Garde la réponse ; hits sur size : les cases justes d'une question à cases, ou 0 / 1 sur 1. */
function record(right, given) {
  const q = SI.qs[SI.n],
    place = q.kind === "place",
    hits = place ? placedRight(q, SI.put).filter(Boolean).length : +right;
  SI.given = given;
  SI.ok += +right;
  SI.results.push({ q, right, given, hits, size: place ? q.good.length : 1 });
}
function nextQuestion() {
  SI.n++;
  if (SI.n >= SI.qs.length) finishNursing();
  else prepareQuestion();
  render();
  scrollTo(0, 0);
  $("#siw")?.focus({ preventScroll: true });
}

/* ---------- résultat ---------- */
/* Note une fiche. Réussir avant la date prévue ne repousse pas la révision ; un premier échec n'inscrit rien. */
function gradeSheet(key, ratio) {
  const old = sheetUnit(key),
    won = ratio >= PASS;
  if (!won && !old) return;
  const early = old && old[1] > today(),
    unit = !old ? newUnit() : early && won ? old.slice(0, 3) : graded(old, won ? 2 : ratio >= ALMOST ? 1 : 0);
  setUnit("soins", key, [...unit, Math.max(old?.[3] || 0, Math.round(ratio * 100)), old?.[4] ?? today()]);
}
/* Score de chaque fiche rencontrée : { "os.forme": [justes, posées] }. */
function scoresBySheet() {
  const out = {};
  for (const { q, right } of SI.results) {
    const s = (out[q.key] = out[q.key] || [0, 0]);
    s[0] += +right;
    s[1]++;
  }
  return out;
}
document.addEventListener("keydown", (e) => {
  if (e.target.id !== "siw" || e.key !== "Enter") return;
  e.preventDefault();
  act.siwrite();
});
const NURSE_LOGS = { fiche: "sif", revision: "sir", exo: "sie", examen: "exa" };
function finishNursing() {
  clearInterval(examTimer);
  if (SI.mode === "defi") return finishDefi();
  if (SI.mode === "fiche" || SI.mode === "revision")
    for (const [key, [ok, n]] of Object.entries(scoresBySheet())) gradeSheet(key, ok / n);
  logPractice(NURSE_LOGS[SI.mode], SI.ok, SI.qs.length);
}
function seriesEndV() {
  if (SI.mode === "defi") return defiEndV();
  const { mode, ok, qs, results } = SI,
    won = ok / qs.length >= PASS,
    missed = results.filter((r) => !r.right),
    key = qs[0].key,
    u = sheetUnit(key),
    skipped = qs.length - results.length,
    text = {
      fiche: () =>
        won
          ? `Fiche apprise. Elle revient ${dayLabel(u[1] - today())}.`
          : `Il faut ${Math.ceil(PASS * qs.length)} réponses justes. Relis la fiche, puis recommence.`,
      revision: () => "Les fiches réussies reviennent plus tard, les autres reviennent vite.",
      exo: () => "Exercice terminé. Pour valider la fiche, réponds à toutes ses questions.",
      examen: () =>
        `${skipped ? `Temps écoulé : ${plural(skipped, "question sans réponse", "questions sans réponse")}. ` : ""}Note : ${String(Math.round((ok / qs.length) * 40) / 2).replace(".", ",")} sur 20.`,
    }[mode](),
    next = mode === "fiche" && won ? nextNurseSheet(key) : null;
  return `<div class="box st"><h1>${mode === "examen" ? "Examen terminé" : won ? "Bravo" : "Encore un effort"}</h1><div class="big">${ok}<span style="font-size:.45em"> / ${qs.length}</span></div><p>${text}</p>
  <div class="r">${next ? `<a class="b p" href="#cours/si-${next.key}">Suivante : ${next.f.t}</a>` : ""}${missed.length ? `<button class="b ${next ? "" : "p"}" data-a="siagain">Refaire mes ${missed.length > 1 ? missed.length + " erreurs" : "erreur"}</button>` : ""}<button class="b" data-a="siquit">Terminer</button></div></div>
  ${missed.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${missed.map(missedV).join("")}</ol></section>` : ""}`;
}
function missedV({ q, given }) {
  const x = findSheet(q.key),
    answer = q.kind === "place" ? q.good.join(", ") : q.good;
  return `<li><p>${esc(q.ask)}</p><p><b>${esc(answer)}</b></p>${q.kind !== "place" && given ? `<p class="m">Ta réponse : ${esc(given)}. ${esc(q.say)}</p>` : ""}<p><a href="#cours/si-${q.key}">Relire «\u00a0${x.f.t}\u00a0»</a></p></li>`;
}
/* Horloge des séries sans correction : au bout du temps, ce qui est déjà placé compte. */
function examTick() {
  if (!SI || !SI.limit || SI.n >= SI.qs.length) return clearInterval(examTimer);
  const left = Math.max(0, SI.limit - Math.floor((Date.now() - SI.t0) / 1000));
  if ($("#siclk")) $("#siclk").textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`;
  if (left) return;
  if (SI.put?.some((x) => x !== null)) record(false, true);
  SI.n = SI.qs.length;
  finishNursing();
  render();
}
function startLimit() {
  examTimer = setInterval(examTick, 500);
  examTick();
}

/* ---------- réciter l'essentiel ---------- */
const RECITE_STEPS = [
  ["Lis à voix haute, deux fois.", "Cacher un mot sur deux"],
  ["Récite en complétant les mots.", "Ne garder que les initiales"],
  ["Récite avec les initiales.", "Tout cacher"],
  ["Récite de mémoire, à voix haute.", "Vérifier"],
];
function reciteV() {
  const { x, i, stage, said } = SI,
    lines = x.f.e.map(plainText),
    where = sheetPlace(x),
    bar = `<div class="bar"><b>${Math.min(i + 1, lines.length)} / ${lines.length}</b><span class="tr"><i style="width:${(i / lines.length) * 100}%"></i></span><button class="b" data-a="siquit">Arrêter</button></div>`;
  if (i < lines.length) {
    const shown = stage > 3,
      [help, next] = RECITE_STEPS[Math.min(stage, 3)],
      text = shown || stage === 0 ? lines[i] : hintText(lines[i], stage);
    return `${bar}<h2>${x.f.t}</h2>${where ? `<p class="lieu">Lieu : <b>${esc(where)}</b></p>` : ""}<p>${shown ? "Compare avec ce que tu as dit." : help}</p>${stage === 3 ? "" : `<p class="verse">${esc(text)}</p>`}
    <div class="r">${shown ? '<button class="b" data-a="sistage:0">À refaire</button><button class="b p" data-a="siline">Je l\'ai dit</button>' : `<button class="b p" data-a="sistage:${stage + 1}">${next}</button>${stage ? `<button class="b" data-a="sistage:${stage - 1}">Revenir</button>` : ""}`}</div>`;
  }
  if (!said)
    return `${bar}<h2>Tout réciter d'un coup</h2><p>Dis toute la fiche « ${x.f.t} » à voix haute, sans regarder. Il y a ${lines.length} idées.</p><div><button class="b p big1" data-a="siall">Comparer</button></div>`;
  const n = said.filter(Boolean).length;
  return `<h2>Qu'as-tu dit ?</h2><p>Touche chaque idée que tu as bien dite.</p><div class="opts">${lines.map((l, k) => `<button class="b ${said[k] ? "said" : ""}" data-a="sisaid:${k}" aria-pressed="${!!said[k]}">${said[k] ? "✓ " : ""}${esc(l)}</button>`).join("")}</div><p><b>${n} sur ${lines.length}</b></p>
  <div class="r"><button class="b" data-a="sirecite:${x.key}">Recommencer</button><button class="b p" data-a="sisheet:${x.key}">Répondre aux questions</button></div>`;
}

/* ---------- texte à trous : choix du niveau ---------- */
function openCloze(key, level) {
  const x = findSheet(key);
  openSeries({ mode: "exo", qs: [clozeQ(x, x.f.e, level), clozeQ(x, someOf(x.f.d, 5), level)] });
}
const HOLE_LEVEL_KEY = "sitrou"; // dernier niveau joué, gardé dans les préférences
function openDrill(id) {
  const cut = id.lastIndexOf("."),
    x = findSheet(id.slice(0, cut));
  openSeries({ mode: "exo", qs: DRILL_KINDS[id.slice(cut + 1)].make(x) });
}
function openExam(scope) {
  const sheets =
    { vu: sheetsKnown, tout: () => allSheets }[scope]?.() || allSheets.filter((x) => x.c.id === scope);
  if (!sheets.length) return;
  openSeries({ mode: "examen", qs: examSeries(sheets), limit: EXAM_SECONDS });
  startLimit();
}
Object.assign(act, {
  sisheet(key) {
    openSeries({ mode: "fiche", qs: fullSeries(findSheet(key)) });
  },
  sireview() {
    const due = sheetsDue().slice(0, REVIEW_SHEETS);
    if (due.length) openSeries({ mode: "revision", qs: due.flatMap(shortSeries) });
  },
  siagain() {
    const from = SI.from;
    openSeries({ mode: "exo", qs: SI.results.filter((r) => !r.right).map((r) => r.q) });
    SI.from = from;
  },
  sihole(key) {
    const level = S.pref.v[HOLE_LEVEL_KEY] || 1;
    openCloze(key, level);
    save("pref", { ...S.pref.v, [HOLE_LEVEL_KEY]: (level % 3) + 1 });
  },
  sidrill: openDrill,
  siexam: openExam,
  sipick(i, button) {
    if (SI.given !== null || (button && Date.now() - SI.shownAt < DOUBLE_PICK_MS)) return;
    const q = SI.qs[SI.n],
      given = q.choices[+i];
    judge(given === q.good, given);
  },
  sislot(i) {
    SI.put[+i] = null;
    SI.cur = +i;
    render();
    keepSlotVisible();
  },
  siput(i) {
    if (SI.cur < 0) return;
    SI.put[SI.cur] = +i;
    const after = SI.put.indexOf(null, SI.cur);
    SI.cur = after >= 0 ? after : SI.put.indexOf(null);
    render();
    keepSlotVisible();
  },
  sicheck() {
    if (SI.given) return;
    const right = placedRight(SI.qs[SI.n], SI.put);
    judge(right.filter(Boolean).length / right.length >= PASS, true);
  },
  siwrite() {
    const given = $("#siw").value.trim();
    judge(sameAnswer(SI.qs[SI.n].good, given), given || "rien");
  },
  sinext() {
    if (SI.given !== null) nextQuestion();
  },
  siquit() {
    clearInterval(examTimer);
    const home = SD?.from,
      from = SI?.from;
    quitDefi();
    SI = null;
    goTo(home || "cours/" + (from && from !== "si-serie" && from.startsWith("si") ? from : "si"));
    render();
    scrollTo(0, 0);
  },
  sirecite(key) {
    const from = SI?.from || sub();
    SI = { mode: "reciter", x: findSheet(key), i: 0, stage: 0, said: null, from };
    goTo("cours/si-serie");
    render();
    scrollTo(0, 0);
  },
  sistage(n) {
    SI.stage = +n;
    render();
  },
  siline() {
    SI.i++;
    SI.stage = 0;
    render();
    scrollTo(0, 0);
  },
  siall() {
    logPractice("sic", SI.x.f.e.length, SI.x.f.e.length);
    SI.said = SI.x.f.e.map(() => false);
    render();
  },
  sisaid(k) {
    SI.said[+k] = !SI.said[+k];
    render();
  },
});
