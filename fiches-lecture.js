/* Fiches à apprendre : lecture, dates, réponses écrites, mauvaises réponses et leçons.
   Moteur commun à la culture générale (culture.js) et à la mythologie (mythologie.js). Un livre de fiches :
     { …réglages, domains: [{ id, t, l: [{ id, t, dom, list, story }] }], sheets, byId, said, lessons }.
   Une fiche : { id: "univers:3", k: genre, n: nom, names, clue, date, year, more, img, old, les, dom, book, bad }.
   Genre R, étape d'un récit : clue est un épisode, n l'épisode suivant.
   Le rang d'une fiche dans sa leçon sert au suivi (S.pref.v.cgm) : ajouter toujours à la fin d'une leçon. */
const NO_NAME = ["C", "R"]; // une question ou un épisode : pas de nom à retenir
const ROW = /^(##|#|=|-|>|!|[POELNC]) (.+)$/;
function readSheet(mark, rest, les) {
  const [first, clue, third = "", more = ""] = rest.split("|").map((x) => x.trim()),
    names = mark === "C" ? [clue] : first.split(" / "),
    base = { k: mark, n: names[0], names, more, les, dom: les.dom };
  return mark === "C"
    ? { ...base, clue: first, date: "", bad: third.split(";").map((x) => x.trim()) }
    : { ...base, clue, date: third };
}
function storySheet(les) {
  const [clue, n] = les.story.steps.slice(-2);
  return { k: "R", n, names: [n], clue, date: "", more: "", les, dom: les.dom };
}
function readSheets(book) {
  let dom, les, sheet;
  const add = (f) => {
    sheet = { id: `${les.id}:${les.list.length}`, ...f, year: sheetYear(f.date), book };
    les.list.push(sheet);
  };
  const read = {
    "##"(id, t) {
      dom = book.domains.find((x) => x.id === id);
      if (!dom) book.domains.push((dom = { id, t, l: [], book }));
    },
    "#"(id, t) {
      dom.l.push((les = { id, t, dom, list: [] }));
    },
  };
  for (const row of book.texts.join("\n").split("\n")) {
    const [, mark, rest] = ROW.exec(row) || [];
    if (!mark) continue;
    if (read[mark]) read[mark](...rest.split(" | "));
    else if (mark === "=") les.story = { t: rest, steps: [] };
    else if (mark === ">") sheet.img = rest;
    else if (mark === "!") sheet.old = rest;
    else if (mark !== "-") add(readSheet(mark, rest, les));
    else if (les.story.steps.push(rest) > 1) add(storySheet(les));
  }
}
/* Ouvre un livre : fiches lues, réponses acceptées, leçons. */
function sheetBook(settings) {
  const book = { ...settings, domains: [], said: new Map() };
  readSheets(book);
  book.sheets = book.domains.flatMap((d) => d.l.flatMap((l) => l.list));
  book.byId = Object.fromEntries(book.sheets.map((f) => [f.id, f]));
  for (const f of book.sheets)
    if (!NO_NAME.includes(f.k))
      for (const n of new Set([...f.names, f.k === "P" ? familyName(f.n) : ""].filter(Boolean).map(nameKey)))
        book.said.set(n, [...(book.said.get(n) || []), f]);
  book.lessons = [book.method, ...book.domains.flatMap((d) => d.l.map(sheetLesson))];
  return book;
}

/* ---------- dates ---------- */
/* Année (négative avant J.-C.), ou null si la date ne donne pas d'année. Pour une vie, c'est la naissance. */
function sheetYear(s) {
  const ago = /il y a [^\d]*([\d\s\u202f,]+)(milliard|million)?/.exec(s);
  if (ago)
    return (
      -parseFloat(ago[1].replace(/[\s\u202f]/g, "").replace(",", ".")) *
      ({ milliard: 1e9, million: 1e6 }[ago[2]] || 1)
    );
  const before = /(\d+)(?:-(?:v\. )?\d+)? av\./.exec(s);
  if (before) return -before[1];
  const age = /([IVX]+)ᵉ.*siècle(.*av\.)?/.exec(s);
  if (age) {
    const v = { I: 1, V: 5, X: 10 },
      n = [...age[1]].reduce((a, c, i, all) => a + (v[c] < v[all[i + 1]] ? -v[c] : v[c]), 0);
    return (age[2] ? -1 : 1) * (n * 100 - 50);
  }
  const long = /\d{3,4}/.exec(s) || /^(?:vers |v\. )?(\d+)(?:-|$)/.exec(s);
  return long ? +(long[1] || long[0]) : null;
}
const dateShape = (s) => s.replace(/\d+/g, "9").replace(/[IVX]+ᵉʳ?/g, "S");
const hasDate = (f) => f.year !== null;
const DATE_GAP = (year) => (year < -3000 ? 300 : year < 1000 ? 40 : 7); // des dates proposées toujours nettement différentes

/* ---------- réponses écrites ---------- */
const SMALL_WORDS = /^(l|la|le|les|d|de|du|des|un|une|et|a|au|aux|en)$/;
const nameKey = (s) =>
  String(s)
    .split(/[\s'’\-,.()«»]+/)
    .map(norm)
    .filter((w) => w && !SMALL_WORDS.test(w))
    .join("");
/* Le nom de famille seul suffit, s'il n'appartient qu'à une personne. */
const familyName = (n) => {
  const words = n.split(" "),
    last = words.at(-1);
  return words.length > 1 && words.length < 4 && words.every((w) => /^[A-ZÀ-ÖØ-Þ]/.test(w)) && last.length > 3
    ? last
    : "";
};
/* Accents, articles et majuscules ne comptent pas. Une faute de frappe passe, sauf si elle donne un autre nom. */
function sheetSame(given, f) {
  const said = nameKey(given);
  if (!said) return false;
  const known = f.book.said.get(said);
  if (known) return known.includes(f) || f.names.map(nameKey).includes(said);
  return [...f.names, f.k === "P" ? familyName(f.n) : ""]
    .map(nameKey)
    .some((n) => n.length >= SLIP_FROM && oneSlip(said, n));
}
const LONGEST_TYPED = 24;
/* Seuls les noms courts se demandent à l'écrit : pour « vote des femmes en France », la formule exacte serait injuste. */
const canType = (f) =>
  !NO_NAME.includes(f.k) &&
  f.k !== "E" &&
  f.names.some((n) => n.length <= LONGEST_TYPED && n.split(/[\s-]/).length <= 4);

/* ---------- questions ---------- */
const ASK_NAME = {
  P: "Qui est-ce ?",
  O: "Quelle œuvre ?",
  E: "Quel événement ?",
  L: "Quel lieu ?",
  N: "Quel mot, quelle idée ?",
};
const capital = (s) => s[0].toUpperCase() + s.slice(1);
/* Même genre et même leçon d'abord, puis même domaine, puis toute l'appli. */
function nameLures(f) {
  if (f.k === "C") return f.bad;
  if (f.k === "R") return f.les.story.steps.filter((x) => x !== f.n && x !== f.clue);
  const near = (list) => list.filter((o) => o !== f && o.k === f.k),
    lesson = near(f.les.list),
    out = [...lesson].sort((a, b) => steady(f.id, a.id) - steady(f.id, b.id)).slice(0, 9);
  for (const pool of [near(f.dom.l.flatMap((l) => l.list)), near(f.book.sheets)]) {
    if (out.length >= 6) break;
    out.push(
      ...pool
        .filter((o) => !out.includes(o))
        .sort((a, b) => steady(f.id, a.id) - steady(f.id, b.id))
        .slice(0, 6 - out.length),
    );
  }
  return out.map((o) => o.n);
}
function dateLures(f) {
  const shape = dateShape(f.date),
    out = [],
    dated = f.book.sheets
      .filter((o) => hasDate(o) && o.date !== f.date)
      .sort((a, b) => Math.abs(a.year - f.year) - Math.abs(b.year - f.year));
  for (const pool of [dated.filter((o) => dateShape(o.date) === shape), dated])
    for (const o of pool) {
      if (out.length >= 5) return out.map((x) => x.date);
      if ([f, ...out].every((x) => Math.abs(x.year - o.year) >= DATE_GAP(f.year))) out.push(o);
    }
  return out.map((x) => x.date);
}
const sheetWhy = (f) =>
  [
    NO_NAME.includes(f.k) ? "" : `${capital(f.n)}${f.date ? ` (${f.date})` : ""} : ${f.clue}.`,
    f.more,
    f.img ? `À retenir : ${f.img}` : "",
  ]
    .filter(Boolean)
    .join(" ");
function nameAsk(f) {
  if (f.k === "C") return f.clue;
  if (f.k === "R") return `${f.les.story.t}. Que se passe-t-il juste après ? « ${f.clue} »`;
  return `${ASK_NAME[f.k]} ${capital(f.clue)}${f.date ? ` (${f.date})` : ""}`;
}
/* Seconde question d'une fiche, au choix du livre : sa date, ou ce que son nom veut dire. */
const SECOND = {
  date: {
    has: hasDate,
    ask: (f) => `Quelle date ? ${capital(f.n)}`,
    good: (f) => f.date,
    lures: dateLures,
  },
  sens: {
    has: (f) => !NO_NAME.includes(f.k),
    ask: (f) => `${f.k === "P" ? "Qui est-ce" : "Qu'est-ce que c'est"} ? ${capital(f.n)}`,
    good: (f) => f.clue,
    lures: (f) => {
      const names = nameLures(f);
      return f.book.sheets
        .filter((o) => o.k === f.k && names.includes(o.n) && o.clue !== f.clue)
        .map((o) => o.clue);
    },
  },
};

/* ---------- leçons ---------- */
function sheetCard(f) {
  if (f.k === "C")
    return `<section class="land fiche"><h3>${f.clue}</h3><p class="cap">${f.n}</p>${sheetNotes(f)}</section>`;
  if (f.k === "R")
    return `<section class="land fiche"><h3>${f.les.story.t}</h3><p>${f.clue}</p><p><b>Puis :</b> ${f.n}</p></section>`;
  return `<section class="land fiche"><h3>${capital(f.n)}</h3>${f.date ? `<p class="cap">${f.date}</p>` : ""}<p>${capital(f.clue)}.</p>${sheetNotes(f)}</section>`;
}
const sheetNotes = (f) =>
  `${f.more ? `<p>${f.more}</p>` : ""}${f.img ? `<p class="lieu"><b>Image.</b> ${f.img}</p>` : ""}${f.old ? `<p class="m">Corrigé. Le livre disait : ${f.old}</p>` : ""}`;
const SECOND_PER_LESSON = 4;
/* Une question par fiche, puis quelques secondes questions. Calculées à l'ouverture : des milliers de fiches d'avance seraient lourdes. */
function lessonItems(les, second) {
  const item = (f, ask, good, bad) => ({ ask, good, bad: bad.slice(0, 3), also: [], why: sheetWhy(f) });
  return [
    ...les.list.map((f) => item(f, nameAsk(f), f.n, nameLures(f))),
    ...les.list
      .filter(second.has)
      .filter((_, i, all) => i % Math.ceil(all.length / SECOND_PER_LESSON) === 0)
      .map((f) => item(f, second.ask(f), second.good(f), second.lures(f)))
      .filter((q) => q.bad.length === 3),
  ];
}
const storyV = ({ steps }) =>
  `<p>${steps.length} épisodes. Place chacun dans une pièce de ton palais, puis raconte l'histoire sans regarder.</p><ol class="story">${steps.map((x) => `<li>${x}</li>`).join("")}</ol>`;
function sheetLesson(les) {
  let items = null;
  return {
    id: les.id,
    t: les.t,
    dom: les.dom,
    list: les.list,
    story: les.story,
    get read() {
      return les.story
        ? storyV(les.story)
        : `<p>${les.list.length} fiches. Lis le titre, cache le reste, dis ce que tu sais, puis vérifie. Invente une image drôle pour chaque nom difficile.</p>${les.list.map(sheetCard).join("")}`;
    },
    get items() {
      return (items ??= lessonItems(les, SECOND[les.dom.book.second]));
    },
  };
}
