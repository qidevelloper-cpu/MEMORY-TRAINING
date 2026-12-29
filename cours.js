/* Rubrique Cours : lire une leçon, suivre un exemple pas à pas, réussir la série, puis la revoir plus tard.
   Progression dans S.docs.cours.u["cours.leçon"] = [étape, jour dû, dernier jour, meilleur temps en s]. */
const COURSES = [
  {
    id: "tr",
    t: "Méthode Trachtenberg",
    about:
      "Multiplier, additionner, diviser et trouver des racines presque sans tables, de tête. La méthode entière.",
    from: "D'après The Trachtenberg Speed System",
    c: "var(--act)",
    l: TRACHTENBERG,
  },
  {
    id: "art",
    t: "L'art de la mémoire",
    about: "Images, palais, noms, textes, discours et cours. La base de tout le reste.",
    from: "D'après les livres de Dominic O'Brien, La Clé de votre mémoire et le manuel USM",
    c: "var(--sun)",
    l: ART_MEMOIRE,
  },
  {
    id: "ch",
    t: "Chiffres et cartes",
    about: "Le code des sons, cent images, personnages et actions, paquets de cartes et binaires.",
    from: "D'après Dominic O'Brien et La Clé de votre mémoire",
    c: "var(--menthe)",
    l: CHIFFRES_CARTES,
  },
  {
    id: "lt",
    t: "Retenir longtemps",
    about: "Révisions, séances, concentration et sommeil. Ce qui fait tenir toute la Bible.",
    from: "D'après Quantum Memory Power, La Clé de votre mémoire et le manuel USM",
    c: "var(--violet)",
    l: LONG_TERME,
  },
  {
    id: "cp",
    t: "Devenir champion",
    about: "Épreuves, tactique, semaine type et chemin jusqu'à une compétition internationale.",
    from: "D'après l'expérience de champion de Dominic O'Brien",
    c: "var(--bleu)",
    l: CHAMPION,
  },
  {
    id: "qu",
    t: "La mémoire au quotidien",
    about: "Capitales, langues, orthographe, itinéraires, rendez-vous, livres lus et culture générale.",
    from: "D'après les 52 étapes de Dominic O'Brien et le manuel USM",
    c: "var(--rose)",
    l: QUOTIDIEN,
  },
  {
    id: "lv",
    t: "Lire et étudier",
    about:
      "Lecture plus rapide sans perdre le sens, cartes d'idées et méthode d'étude. Avec un test de vitesse.",
    from: "D'après le manuel USM et Dominic O'Brien",
    c: "var(--sun)",
    l: LECTURE,
  },
  {
    id: "cm",
    t: "Calcul mental",
    about: "Additions, soustractions, produits près de 100, carrés et pourcentages, de tête.",
    from: "D'après la partie calcul du manuel USM",
    c: "var(--menthe)",
    l: MENTAL,
  },
  // g: "fr" : cours de français, rangés dans leur propre page (francais.js).
  {
    id: "fo",
    g: "fr",
    t: "Orthographe",
    about: "Sons, lettres doubles, lettres muettes, pluriels, homophones et mots pièges.",
    from: "D'après le Bled, Larousse, le Bescherelle et tes autres livres d'orthographe",
    l: [...ORTHOGRAPHE, ...ORTHOGRAPHE_AVANCE],
  },
  {
    id: "fg",
    g: "fr",
    t: "Grammaire",
    about: "Natures, fonctions, accords, participes passés et phrases bien construites.",
    from: "D'après La Grammaire pour les Nuls, l'Abrégé des règles et la Grammaire progressive",
    l: [...GRAMMAIRE, ...GRAMMAIRE_AVANCE],
  },
  {
    id: "fc",
    g: "fr",
    t: "Conjugaison",
    about: "Tous les temps, les verbes difficiles, le subjonctif et la concordance.",
    from: "D'après le Bescherelle, le Précis de conjugaison et Maîtrisez la conjugaison",
    l: [...CONJUGAISON, ...CONJUGAISON_AVANCE],
  },
  {
    id: "fv",
    g: "fr",
    t: "Vocabulaire et style",
    about: "Mot juste, expressions, mots savants, figures de style, lettre, rapport et argumentation.",
    from: "D'après Je suis nul en orthographe, le Bescherelle, La Grammaire pour les Nuls et Maîtrisez la conjugaison",
    l: VOCABULAIRE,
  },
  // g: "fs" : figures de style, dans leur propre page (figures.js).
  {
    id: "fs",
    g: "fs",
    t: "Figures de style",
    about: "Reconnaître, nommer et expliquer chaque figure.",
    from: "D'après le Dictionnaire des figures de style de N. Ricalens-Pourchot et Le petit livre des figures de style de M.-D. Porée",
    l: FIGURE_LESSONS,
  },
  // g: "pm" : pays du monde, dans leur propre page (pays.js).
  {
    id: "pm",
    g: "pm",
    t: "Pays du monde",
    about: "Drapeaux, capitales, superficies et populations.",
    from: "Banque mondiale, CIA World Factbook, ONU",
    l: WORLD_LESSONS,
  },
  // g: "cg" : culture générale, dans une page de fiches (fiches-page.js).
  {
    id: "cg",
    g: "cg",
    t: "Culture générale",
    about: "Personnes, œuvres, événements, lieux et notions, en treize domaines.",
    from: "D'après La Culture générale pour les Nuls, 2e édition, de F. Braunstein et J.-F. Pépin",
    l: CULTURE.lessons,
  },
  // g: "my" : mythologie, dans la même sorte de page (fiches-page.js).
  {
    id: "my",
    g: "my",
    t: "Mythologie",
    about: "Dieux, héros, monstres et récits du monde entier.",
    from: "D'après La Mythologie pour les Nuls, d'A. H. Blackwell et G. Van Heems",
    l: MYTHS.lessons,
  },
];
const MEMORY_COURSES = COURSES.filter((c) => !c.g),
  FRENCH_COURSES = COURSES.filter((c) => c.g === "fr");
const PASS = 0.8, // part de bonnes réponses pour acquérir une leçon
  SERIES = 10,
  MASTERED = 3; // étape de révision à partir de laquelle une leçon est maîtrisée
const allLessons = COURSES.flatMap((c) => c.l.map((l) => ({ c, l, key: c.id + "." + l.id })));
const findLesson = (key) => allLessons.find((x) => x.key === key);
const lessonUnit = (key) => unitsOf("cours")[key];
const lessonsDue = () => allLessons.filter((x) => lessonUnit(x.key)?.[1] <= today());
const nextLesson = (c) => c.l.find((l) => !lessonUnit(c.id + "." + l.id));
/* Leçon conseillée : une révision due, sinon la suite du dernier cours suivi. */
function suggestedLesson() {
  const due = lessonsDue().find((x) => !x.c.g);
  if (due) return due;
  const last = MEMORY_COURSES.find((c) => c.id === S.pref.v.cours) || MEMORY_COURSES[0],
    c = nextLesson(last) ? last : MEMORY_COURSES.find(nextLesson);
  return c && findLesson(c.id + "." + nextLesson(c).id);
}
// Leçon ouverte : { key, ph: "read" | "demo" | "ex" | "end", … } ; null = liste des cours.
let LE = null;

/* ---------- questions ---------- */
function quizRun([i], lesson) {
  const [q, good, ...bad] = lesson.quiz[i];
  return {
    head: esc(q),
    steps: [{ say: `Réponse : ${esc(good)}.` }],
    ans: [good],
    choices: shuf([good, ...bad]),
    text: 1,
  };
}
/* Question de français : à choix ou à écrire. Après les questions de la leçon viennent les formes tirées au hasard. */
function frenchRun(i, lesson) {
  const x = lesson.items[i] || verbQuestion(lesson.verbs.t, lesson.verbs.v);
  if (!lesson.items[i]) x.why = "";
  return {
    head: (x.flag ? flagV(x.flag, "big") : "") + frBold(esc(x.ask)),
    steps: x.why ? [{ say: esc(x.why) }] : [],
    ans: [x.good],
    choices: x.bad.length ? shuf([x.good, ...x.bad]) : null,
    text: 1,
    also: x.also,
    place: x.place,
    id: lesson.items[i] ? `${LE.key}.${i}` : "",
  };
}
function makeQuestion(lesson, k) {
  if (lesson.items) return frenchRun(LE.order[k], lesson);
  if (lesson.exam) {
    const source = TRACHTENBERG.find((l) => l.id === lesson.exam[k]);
    return source.run(source.gen(5));
  }
  return lesson.quiz ? quizRun([LE.order[k]], lesson) : lesson.run(lesson.gen(k), lesson);
}
const seriesLength = (l) =>
  (l.items ? l.items.length + (l.verbs?.n || 0) : l.quiz?.length) || l.exam?.length || l.n || SERIES;
const cleanAnswer = (x) => norm(String(x)).replace(/[\s\u202f\u00a0]/g, "");
const isRight = (q, given) => (q.also ? frRight(q, given[0]) : isRightAnswer(q, given));
/* En français, un accent ou une lettre compte. */
const frRight = (q, given) =>
  q.choices
    ? given === q.ans[0]
    : q.place
      ? capitalSame(given ?? "", COUNTRY[q.place])
      : frSame(given ?? "", q.ans[0], q.also);
const isRightAnswer = (q, given) => q.ans.every((a, i) => cleanAnswer(a) === cleanAnswer(given[i] ?? ""));

/* ---------- affichage d'un calcul ---------- */
/* Le tableau : chiffres du haut, multiplicateur, réponse en construction. */
function board(q, step) {
  if (!q.d)
    return `<div class="big calc">${q.head}</div>${step?.out ? `<p class="outn">${esc(step.out)}</p>` : ""}`;
  const out = String(step?.out || ""),
    width = Math.max(q.d.length, out.length),
    cell = (x, c = "") => `<i class="${c}">${x}</i>`,
    top = range(width).map((i) => {
      const j = i - (width - q.d.length);
      return cell(q.d[j] ?? "", step?.on?.includes(j) ? "on" : step?.by?.includes(j) ? "by" : "");
    }),
    low = range(width).map((i) => cell(out[i - (width - out.length)] ?? ""));
  return `<div class="board"><div>${top.join("")}</div><div class="mul">×${q.m.map((x, i) => cell(x, step?.mon?.includes(i) ? "on" : "")).join("")}</div><div class="low">${low.join("")}</div></div>`;
}
const stepList = (steps) => `<ol class="way">${steps.map((s) => `<li>${s.say}</li>`).join("")}</ol>`;

/* ---------- pages ---------- */
function lessonState(key) {
  const u = lessonUnit(key);
  if (!u) return "";
  if (u[1] <= today()) return "À revoir";
  return u[0] >= MASTERED ? "Maîtrisée" : "Acquise";
}
function coursesV() {
  if (LE) return lessonV();
  if (sub().startsWith("mf-")) return memoV();
  if (isNursing()) return nursingV();
  if (isFrench()) return frenchV();
  if (isFigures()) return figuresV();
  if (isWorld()) return worldV();
  if (sub() === "turbo") return turboV();
  if (bookOf(sub())) return sheetsV(bookOf(sub()));
  const open = COURSES.find((c) => c.id === sub());
  if (open) return courseV(open);
  const next = suggestedLesson(),
    done = allLessons.filter((x) => lessonUnit(x.key)).length;
  return `<div class="st" style="gap:44px">${pageHead("cours", "Cours", `${done} leçon${done > 1 ? "s" : ""} acquise${done > 1 ? "s" : ""} sur ${allLessons.length}`)}
  ${next ? `<section class="st"><h2>${lessonUnit(next.key) ? "À revoir" : "Ma prochaine leçon"}</h2><div><button class="b p big1" data-a="cropen:${next.key}">${lessonUnit(next.key) ? "Revoir" : "Commencer"} : ${next.l.t}</button></div></section>` : ""}
  ${memoBox("me")}
  <section class="st"><h2>Tout mélanger</h2><div>${tile({ go: "#cours/turbo", c: "var(--noir)", glyph: "⚡", t: "Turbo", d: "Toutes les rubriques, contre la montre." })}</div></section>
  <section class="st"><h2>Mes études</h2><div class="menu">${tile({ go: "#cours/si", c: famColor("si"), glyph: "+", t: "Soins infirmiers", d: `${sheetsKnown().length} sur ${allSheets.length} fiches`, bar: sheetsKnown().length / allSheets.length })}${frenchTile()}${figuresTile()}${worldTile()}${Object.values(SHEET_BOOKS).map(sheetTile).join("")}</div></section>
  <section class="st"><h2>Les ${MEMORY_COURSES.length} cours de mémoire</h2><p>Lis la leçon, suis l'exemple, puis réussis huit réponses sur dix.</p><div class="menu">${MEMORY_COURSES.map(
    (c, i) => {
      const known = c.l.filter((l) => lessonUnit(c.id + "." + l.id)).length;
      return tile({
        go: "#cours/" + c.id,
        c: famColor("me"),
        glyph: i + 1,
        t: c.t,
        d: `${known} sur ${c.l.length} leçons`,
        bar: known / c.l.length,
      });
    },
  ).join("")}</div></section></div>`;
}
function courseV(c) {
  const row = (l, i) => {
    const key = c.id + "." + l.id,
      state = lessonState(key);
    return `<li><button data-a="cropen:${key}" class="${state && state !== "À revoir" ? "ok" : ""}"><i class="num">${i + 1}</i><span>${l.t}</span><small>${state}</small></button></li>`;
  };
  return `<div class="st">${c.g ? back("cours/fr", "Français") : back("cours", "Tous les cours")}${pageHead("cours", c.t, c.about)}<section class="st"><h2>Les ${c.l.length} leçons</h2><ol class="less">${c.l.map(row).join("")}</ol></section><p class="m">${c.from}, réécrit avec d'autres mots et d'autres exemples.</p></div>`;
}
function lessonV() {
  const { c, l } = findLesson(LE.key),
    where = `${c.t}, leçon ${c.l.indexOf(l) + 1} sur ${c.l.length}`,
    title = LE.ph === "read" ? pageHead("cours", l.t, where) : `<h2>${l.t}</h2>`;
  return `<div class="st lesson">${back("cours/" + c.id, "Les leçons")}${title}${{ read: readV, demo: demoV, ex: exerciseV, end: lessonEndV, speed: speedV }[LE.ph](l)}</div>`;
}
function readV(l) {
  const u = lessonUnit(LE.key),
    count = seriesLength(l);
  return `<article class="read">${l.read}</article>${u ? `<p class="m">Leçon acquise. Prochaine révision ${dayLabel(u[1] - today())}${u[3] ? `, meilleur temps ${sec(u[3])}` : ""}.</p>` : ""}
  <div class="r">${l.run ? '<button class="b" data-a="crdemo">Exemple pas à pas</button>' : ""}${l.speed ? '<button class="b" data-a="crspeed">Test de lecture</button>' : ""}<button class="b p" data-a="crex">${l.exam ? "Passer l'examen" : `Les ${count} questions`}</button>${l.go ? `<button class="b" data-a="${l.go[1]}">${l.go[0]}</button>` : ""}</div>`;
}
function demoV(l) {
  const { q, at } = LE,
    step = q.steps[at - 1],
    end = at === q.steps.length;
  return `<div class="box st">${board(q, step)}<div aria-live="polite">${at ? stepList(q.steps.slice(0, at)) : "<p>Cherche d'abord la première étape de tête, puis vérifie.</p>"}</div>
  ${end ? `<p><b>Réponse : ${q.ans.map((a, i) => (q.lab?.[i] ? q.lab[i].toLowerCase() + " " : "") + (typeof a === "number" ? fmt(a) : esc(a))).join(", ")}.</b></p>` : ""}
  <div class="r">${end ? '<button class="b p" data-a="crdemo">Autre exemple</button>' : '<button class="b p" data-a="crstep">Étape suivante</button>'}<button class="b" data-a="crback" ${at ? "" : "disabled"}>Étape d'avant</button></div></div>
  ${l.free ? `<div class="box st"><h3>Avec tes nombres</h3><div class="r">${l.free.map(([name, size], i) => `<label class="free">${name}<input type="text" id="crf${i}" inputmode="numeric" autocomplete="off" maxlength="${size}"></label>`).join("")}<button class="b" data-a="crfree">Montrer les étapes</button></div><p class="m" id="crmsg" role="status"></p></div>` : ""}
  <div class="r"><button class="b" data-a="crread">Relire la leçon</button><button class="b p" data-a="crex">Les questions</button></div>`;
}
function exerciseV() {
  const { q, n, len, given } = LE,
    right = given && isRight(q, given);
  const form = q.choices
    ? `<div class="r">${q.choices.map((c, i) => `<button class="b" data-a="crpick:${i}">${esc(c)}</button>`).join("")}</div>`
    : `<div class="r">${q.ans.map((_, i) => `<label class="free">${q.lab?.[i] || "Réponse"}<input type="text" id="cra${i}" ${q.text ? "" : 'inputmode="numeric"'} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>`).join("")}<button class="b p" data-a="crok">Valider</button></div>`;
  const reply = given
    ? `<div class="st" role="status"><p><b>${right ? "Juste." : `Pas encore. Réponse : ${q.ans.map((a, i) => (q.lab?.[i] ? q.lab[i].toLowerCase() + " " : "") + (typeof a === "number" ? fmt(a) : esc(a))).join(", ")}.`}</b></p>${right ? "" : (q.also && !q.choices ? `<p>Tu as écrit : ${esc(given[0])}</p>` : "") + (q.steps.length ? stepList(q.steps) : "")}<div><button class="b p" data-a="crnext">${n + 1 === len ? "Voir le résultat" : "Question suivante"}</button></div></div>`
    : form;
  return `<p class="m">Question ${n + 1} sur ${len}, ${LE.ok} juste${LE.ok > 1 ? "s" : ""}</p><div class="box st"><div class="big calc ${q.choices && q.text ? "ask" : ""}">${q.head}</div>${reply}</div><div><button class="b" data-a="crread">Relire la leçon</button></div>`;
}
function lessonEndV(l) {
  const { c } = findLesson(LE.key),
    won = LE.ok / LE.len >= PASS,
    next = c.l[c.l.indexOf(l) + 1],
    u = lessonUnit(LE.key);
  return `<div class="box st"><div class="big">${LE.ok}<span style="font-size:.45em"> / ${LE.len}</span></div><p>${won ? `Leçon acquise en ${LE.t > 99 ? Math.round(LE.t / 60) + " min" : sec(LE.t)}. Elle revient ${dayLabel(u[1] - today())}.` : `Il faut ${Math.ceil(PASS * LE.len)} bonnes réponses. Relis la règle, suis un exemple, puis recommence.`}</p>
  <div class="r">${won && next ? `<button class="b p" data-a="cropen:${c.id}.${next.id}">Suivante : ${next.t}</button>` : ""}<button class="b ${won ? "" : "p"}" data-a="crex">Refaire la série</button><button class="b" data-a="crread">Relire la leçon</button>${won && l.go ? `<button class="b" data-a="${l.go[1]}">${l.go[0]}</button>` : ""}</div></div>`;
}

/* ---------- test de lecture ---------- */
// Récits de la Bible : [rang du livre, nombre de chapitres utilisés].
const READING = [
  [7, 4],
  [31, 4],
  [40, 16],
  [43, 28],
];
const READING_VERSES = 12;
async function readingTest() {
  const [b, chapters] = pick(READING),
    ch = rnd(chapters),
    total = BIBLE[b][2][ch],
    from = 1 + rnd(Math.max(1, total - READING_VERSES)),
    keys = range(Math.min(READING_VERSES, total)).map((i) => `${ch + 1}.${from + i}`),
    text = await Promise.all(keys.map((k) => textOf("b" + b, k)));
  // Trois phrases à trou : un mot long caché, trois autres mots du même passage pour hésiter.
  const words = [...new Set(text.join(" ").match(/[\p{L}]{6,}/gu))],
    holes = shuf(text.filter((t) => /[\p{L}]{6,}/u.test(t)))
      .slice(0, 3)
      .map((t) => {
        const good = pick(t.match(/[\p{L}]{6,}/gu));
        return {
          t: t.replace(good, "……"),
          good,
          choices: shuf([
            good,
            ...others(
              words.filter((w) => !t.includes(w)),
              good,
            ),
          ]),
        };
      });
  return {
    ref: `${BIBLE[b][0]} ${ch + 1}`,
    text: text.join(" "),
    count: text.join(" ").split(/\s+/).length,
    holes,
  };
}
function speedV() {
  const s = LE.s;
  if (LE.at === "error")
    return '<p>Le texte n\'a pas pu se charger.</p><div class="r"><button class="b p" data-a="crspeed">Réessayer</button><button class="b" data-a="crread">Relire la leçon</button></div>';
  if (!s) return "<p>Je choisis un passage…</p>";
  if (LE.at === "ready")
    return `<div class="box st"><p>Un passage de ${s.ref}, ${s.count} mots. Lis pour comprendre, une seule fois, puis appuie sur « J'ai fini ». Trois questions suivent.</p><div><button class="b p" data-a="crgo">Commencer à lire</button></div></div>`;
  if (LE.at === "text")
    return `<div class="box st"><p class="speed">${esc(s.text)}</p><div><button class="b p" data-a="crfin">J'ai fini</button></div></div>`;
  if (LE.n < s.holes.length) {
    const h = s.holes[LE.n];
    return `<p class="m">Question ${LE.n + 1} sur ${s.holes.length}</p><div class="box st"><p class="speed">${esc(h.t)}</p><div class="r">${h.choices.map((w, i) => `<button class="b" data-a="crhole:${i}">${esc(w)}</button>`).join("")}</div></div>`;
  }
  const best = S.pref.v.wpm;
  return `<div class="box st"><div class="big">${LE.wpm}</div><p>mots par minute, ${LE.ok} réponse${LE.ok > 1 ? "s" : ""} juste${LE.ok > 1 ? "s" : ""} sur ${s.holes.length}. ${LE.ok === s.holes.length ? "Texte compris : essaie un peu plus vite." : LE.ok === 2 ? "Garde cette vitesse." : "Ralentis : la vitesse ne compte que si tu comprends."}</p>${best ? `<p class="m">Meilleure vitesse avec le texte compris : ${best}.</p>` : ""}<div class="r"><button class="b p" data-a="crspeed">Autre passage</button><button class="b" data-a="crread">Relire la leçon</button></div></div>`;
}

/* ---------- déroulement ---------- */
function showLesson(patch) {
  LE = { ...LE, ...patch };
  render();
  scrollTo(0, 0);
}
function answer(given) {
  if (LE.given) return;
  LE.given = given;
  const right = isRight(LE.q, given);
  LE.ok += +right;
  if (LE.q.id && findLesson(LE.key).c.g === "fr") frRemember(LE.q.id, right);
  render();
  $('[data-a="crnext"]')?.focus({ preventScroll: true });
}
function askNext() {
  const { l } = findLesson(LE.key);
  LE.q = makeQuestion(l, LE.n);
  LE.given = null;
  render();
  $("#cra0")?.focus({ preventScroll: true });
}
function finishSeries() {
  const spent = (Date.now() - LE.t0) / 1000,
    old = lessonUnit(LE.key),
    won = LE.ok / LE.len >= PASS;
  logPractice("cou", LE.ok, LE.len);
  if (won || old) {
    // Refaire une leçon avant la date prévue ne repousse pas sa révision.
    const early = old && old[1] > today(),
      unit = !old ? newUnit() : early && won ? old.slice(0, 3) : graded(old, won ? 2 : 0),
      best = won ? Math.min(old?.[3] || Infinity, spent) : old?.[3] || 0;
    setUnit("cours", LE.key, [...unit, Math.round(best)]);
  }
  showLesson({ ph: "end", t: spent });
}
/* Nombres choisis par l'utilisateur : même calcul, étapes montrées. */
function freeExample() {
  const { l } = findLesson(LE.key),
    v = l.free.map((_, i) => +$("#crf" + i).value.replace(/\D/g, "")),
    size = l.free.map(([, s]) => s),
    msg = (t) => ($("#crmsg").textContent = t);
  if (v.some((x) => !x)) return msg("Écris un nombre plus grand que zéro dans chaque case.");
  if (v.some((x, i) => String(x).length > size[i])) return msg("Un des nombres est trop long.");
  if (l.id.startsWith("div")) {
    if (v[0] < v[1]) return msg("Le dividende doit être plus grand que le diviseur.");
    if (l.id !== "divsimple" && String(v[1]).length !== size[1])
      return msg(`Le diviseur doit avoir ${size[1]} chiffres.`);
  }
  showLesson({ q: l.run(v, l), at: 0 });
}
Object.assign(act, {
  cropen(key) {
    goTo("cours/" + key);
    if (!findLesson(key).c.g) save("pref", { ...S.pref.v, cours: key.split(".")[0] });
    LE = null;
    showLesson({ key, ph: "read" });
  },
  crquit() {
    LE = null;
    goTo("cours");
    render();
  },
  crread() {
    showLesson({ ph: "read" });
  },
  crdemo() {
    const { l } = findLesson(LE.key);
    showLesson({ ph: "demo", at: 0, q: l.run(l.gen(4), l) });
  },
  crstep() {
    LE.at++;
    render();
  },
  crback() {
    LE.at = Math.max(0, LE.at - 1);
    render();
  },
  crfree: freeExample,
  crex() {
    const { l } = findLesson(LE.key),
      len = seriesLength(l);
    LE = { key: LE.key, ph: "ex", n: 0, ok: 0, len, t0: Date.now(), order: shuf(range(len)) };
    askNext();
    scrollTo(0, 0);
  },
  crpick(i) {
    answer([LE.q.choices[+i]]);
  },
  crok() {
    const given = LE.q.ans.map((_, i) => $("#cra" + i).value.trim());
    if (given.every(Boolean)) answer(given);
  },
  crnext() {
    LE.n++;
    if (LE.n >= LE.len) finishSeries();
    else askNext();
  },
  async crspeed() {
    showLesson({ ph: "speed", at: "", s: null, n: 0, ok: 0 });
    const asked = LE;
    try {
      const s = await readingTest();
      if (LE === asked) showLesson({ s, at: "ready" });
    } catch {
      if (LE === asked) showLesson({ at: "error" });
    }
  },
  crgo() {
    showLesson({ at: "text", t0: Date.now() });
  },
  crfin() {
    showLesson({ at: "holes", wpm: Math.round(LE.s.count / ((Date.now() - LE.t0) / 60000)) });
  },
  crhole(i) {
    const h = LE.s.holes[LE.n];
    LE.ok += +(h.choices[+i] === h.good);
    LE.n++;
    if (LE.n === LE.s.holes.length) {
      logPractice("lec", LE.ok, LE.n);
      if (LE.ok === LE.n && LE.wpm > (S.pref.v.wpm || 0)) save("pref", { ...S.pref.v, wpm: LE.wpm });
    }
    render();
  },
  goBible() {
    location.hash = "bible";
  },
  goChamp() {
    location.hash = "championnat";
  },
  goDuel() {
    location.hash = "duel";
  },
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" || !/^cr[af]\d$/.test(e.target.id)) return;
  e.preventDefault(); // sinon la même touche appuierait aussi sur le bouton qui prend la main
  const [, kind, i] = e.target.id.match(/(cr.)(\d)/),
    after = $("#" + kind + (+i + 1));
  if (after && !after.value) after.focus();
  else if (kind === "cra") act.crok();
  else act.crfree();
});
