/* Culture générale, 2e partie : lecture des fiches, dates, réponses écrites, mauvaises réponses et leçons (cours « cg »).
   Une fiche : { id: "univers:3", k: genre, n: nom, names, clue, date, year, more, img, old, les, dom, bad }.
   Le rang d'une fiche dans sa leçon sert au suivi (S.pref.v.cgm) : ajouter toujours à la fin d'une leçon. */
const CULTURE = []; // les domaines : { id, t, l: [{ id, t, dom, list }] }
(function readCulture() {
  let dom, les, sheet;
  const part = (s) => s.split(" | ").map((x) => x.trim());
  for (const row of [CULTURE_1, CULTURE_2, CULTURE_3, CULTURE_4, CULTURE_5].join("\n").split("\n")) {
    const [, mark, rest] = /^(##|#|>|!|[POELNC]) (.+)$/.exec(row) || [];
    if (!mark) continue;
    if (mark === "##") {
      const [id, t] = part(rest);
      dom = CULTURE.find((x) => x.id === id);
      if (!dom) CULTURE.push((dom = { id, t, l: [] }));
    } else if (mark === "#") {
      const [id, t] = part(rest);
      dom.l.push((les = { id, t, dom, list: [] }));
    } else if (mark === ">") sheet.img = rest;
    else if (mark === "!") sheet.old = rest;
    else {
      const [first, clue, third, more] = rest.split("|").map((x) => x.trim()),
        names = mark === "C" ? [clue] : first.split(" / ");
      sheet = { id: `${les.id}:${les.list.length}`, k: mark, n: names[0], names, more: more || "", les, dom };
      if (mark === "C")
        Object.assign(sheet, { clue: first, date: "", bad: third.split(";").map((x) => x.trim()) });
      else Object.assign(sheet, { clue, date: third || "" });
      sheet.year = cultureYear(sheet.date);
      les.list.push(sheet);
    }
  }
})();
const SHEETS = CULTURE.flatMap((d) => d.l.flatMap((l) => l.list)),
  SHEET = Object.fromEntries(SHEETS.map((f) => [f.id, f]));

/* ---------- dates ---------- */
/* Année (négative avant J.-C.), ou null si la date ne donne pas d'année. Pour une vie, c'est la naissance. */
function cultureYear(s) {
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
const cultureKey = (s) =>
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
const SAID = new Map(); // réponse simplifiée : les fiches qui l'acceptent
for (const f of SHEETS)
  if (f.k !== "C")
    for (const n of new Set([...f.names, f.k === "P" ? familyName(f.n) : ""].filter(Boolean).map(cultureKey)))
      SAID.set(n, [...(SAID.get(n) || []), f]);
/* Accents, articles et majuscules ne comptent pas. Une faute de frappe passe, sauf si elle donne un autre nom. */
function cultureSame(given, f) {
  const said = cultureKey(given);
  if (!said) return false;
  const known = SAID.get(said);
  if (known) return known.includes(f) || f.names.map(cultureKey).includes(said);
  return [...f.names, f.k === "P" ? familyName(f.n) : ""]
    .map(cultureKey)
    .some((n) => n.length >= SLIP_FROM && oneSlip(said, n));
}
const LONGEST_TYPED = 24;
/* Seuls les noms courts se demandent à l'écrit : pour « vote des femmes en France », la formule exacte serait injuste. */
const canType = (f) =>
  f.k !== "C" &&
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
  const near = (list) => list.filter((o) => o !== f && o.k === f.k),
    lesson = near(f.les.list),
    out = [...lesson].sort((a, b) => steady(f.id, a.id) - steady(f.id, b.id)).slice(0, 9);
  for (const pool of [near(f.dom.l.flatMap((l) => l.list)), near(SHEETS)]) {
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
    dated = SHEETS.filter((o) => hasDate(o) && o.date !== f.date).sort(
      (a, b) => Math.abs(a.year - f.year) - Math.abs(b.year - f.year),
    );
  for (const pool of [dated.filter((o) => dateShape(o.date) === shape), dated])
    for (const o of pool) {
      if (out.length >= 5) return out.map((x) => x.date);
      if ([f, ...out].every((x) => Math.abs(x.year - o.year) >= DATE_GAP(f.year))) out.push(o);
    }
  return out.map((x) => x.date);
}
const sheetWhy = (f) =>
  [
    f.k === "C" ? "" : `${f.n}${f.date ? ` (${f.date})` : ""} : ${f.clue}.`,
    f.more,
    f.img ? `À retenir : ${f.img}` : "",
  ]
    .filter(Boolean)
    .join(" ");
const nameAsk = (f) =>
  f.k === "C" ? f.clue : `${ASK_NAME[f.k]} ${capital(f.clue)}${f.date ? ` (${f.date})` : ""}`;
const dateAsk = (f) => `Quelle date ? ${capital(f.n)}`;

/* ---------- leçons ---------- */
const sheetCard = (f) =>
  `<section class="land fiche"><h3>${f.k === "C" ? f.clue : capital(f.n)}</h3>${f.k === "C" ? `<p class="cap">${f.n}</p>` : f.date ? `<p class="cap">${f.date}</p>` : ""}${f.k === "C" ? "" : `<p>${capital(f.clue)}.</p>`}${f.more ? `<p>${f.more}</p>` : ""}${f.img ? `<p class="lieu"><b>Image.</b> ${f.img}</p>` : ""}${f.old ? `<p class="m">Mis à jour. Le livre de 2009 disait : ${f.old}</p>` : ""}</section>`;
const DATES_PER_LESSON = 4;
/* Une question par fiche, puis quelques dates. Calculées à l'ouverture : 2 000 fiches d'avance seraient lourdes. */
function lessonItems(les) {
  const names = les.list.map((f) => ({
      ask: nameAsk(f),
      good: f.n,
      bad: nameLures(f).slice(0, 3),
      also: [],
      why: sheetWhy(f),
    })),
    dates = les.list
      .filter(hasDate)
      .filter((_, i, all) => i % Math.ceil(all.length / DATES_PER_LESSON) === 0)
      .map((f) => ({
        ask: dateAsk(f),
        good: f.date,
        bad: dateLures(f).slice(0, 3),
        also: [],
        why: sheetWhy(f),
      }));
  return [...names, ...dates.filter((q) => q.bad.length === 3)];
}
function cultureLesson(les) {
  let items = null;
  return {
    id: les.id,
    t: les.t,
    dom: les.dom,
    list: les.list,
    get read() {
      return `<p>${les.list.length} fiches. Lis le titre, cache le reste, dis ce que tu sais, puis vérifie. Invente une image drôle pour chaque nom difficile.</p>${les.list.map(sheetCard).join("")}`;
    },
    get items() {
      return (items ??= lessonItems(les));
    },
  };
}
const CULTURE_METHOD = lecon(
  "methode",
  "Retenir 2 000 fiches : la méthode",
  `
- *Une image par nom* : « Newton » devient une tonne de pommes. Plus c'est drôle, mieux ça tient.
- *Un palais par domaine* : la musique dans ton salon, la philosophie dans ta cuisine. Une fiche par meuble.
- *La date en images* : ta table 00–99 change 1515 en deux personnages. Place-les dans l'image du nom.
- *Un seul fil* : relie chaque nouveau nom à un nom que tu connais déjà. Qui vivait en même temps ? Qui a été son élève ?
- *Cache et cherche* : essaie de répondre avant de lire. C'est l'effort qui fixe.
- *Écris le nom* : choisir une réponse est facile, l'écrire prouve que tu sais.
- *Raconte* : explique une fiche à un ami en une phrase.
- *Reviens* après 1, 7 et 30 jours : l'appli te le rappelle.
> Quinze minutes par jour valent mieux que trois heures le dimanche.`,
  `
Pour prouver que je sais, je dois || écrire le nom sans aide | relire la fiche | choisir au hasard
Je range chaque domaine dans || un palais | un seul mot | un tableau vide
Une bonne image est || drôle et exagérée | sérieuse et grise | la même pour tous
Pour une date, je me sers de || ma table 00–99 | ma calculatrice | mon calendrier
Avant de lire la réponse, je || cherche dans ma tête | tourne la page | recopie la fiche
Je revois une leçon après || 1, 7 et 30 jours | 1, 2 et 3 heures | un an
Le meilleur rythme || un peu chaque jour | tout le dimanche | la veille
Pour retenir un nom nouveau, je || le relie à un nom connu | l'apprends tout seul | l'oublie`,
);
const CULTURE_LESSONS = [CULTURE_METHOD, ...CULTURE.flatMap((d) => d.l.map(cultureLesson))];
