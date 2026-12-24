/* Programme : douze semaines vers la compétition, avec un thème par jour.
   Le rythme hebdomadaire s'inspire de la semaine d'entraînement décrite par Dominic O'Brien. */
const PHASES = [
  {
    n: "Fondations",
    to: 4,
    goal: "Table 00–99 sans hésiter, 4 palais de 20 lieux, sans-faute à petite quantité.",
  },
  {
    n: "Vitesse",
    to: 8,
    goal: "Formats complets en une minute, table à moins d'une seconde, personnages et actions.",
  },
  {
    n: "Endurance",
    to: 11,
    goal: "Épreuves de 5 minutes, plusieurs palais à la suite, précision avant tout.",
  },
  {
    n: "Compétition",
    to: 12,
    goal: "Épreuves officielles à heure fixe, sommeil régulier, aucun nouveau système.",
  },
];
/* Un thème par jour, de dimanche à samedi : [nom, épreuves courtes, épreuve de championnat]. */
const THEMES = [
  ["Chiffres", ["nb"], "nb"],
  ["Cartes", ["ca"], "ca"],
  ["Mots", ["mo"], "mo"],
  ["Chiffres longs et nouveau palais", ["nb"], "pa"],
  ["Noms et visages", ["pr", "ni"], "no"],
  ["Binaires et cartes", ["ca"], "bi"],
  ["Images et dates", ["im"], "da"],
];
const PRACTICE = {
  tab: "Table 00–99",
  rev: "Révisions",
  app: "Apprentissage",
  cc: "Concentration",
  cal: "Calcul rapide",
  cou: "Leçon",
  lec: "Lecture",
};
function logEntry(o) {
  S.log.push({ i: Date.now().toString(36) + rnd(1e6).toString(36), h: Date.now(), j: day(), ...o });
  save();
}
const logPractice = (d, s, n) => logEntry({ d, s, n, t: 0, l: 0 });
const doneToday = (d) => S.log.some((e) => !e.x && e.d === d && e.j === day());
const entryName = (d) => D[d]?.n || PRACTICE[d] || chName(d);
function programme() {
  const start = S.pref.v.start;
  if (!start) return null;
  const week = Math.min(12, Math.floor((today() - start) / 7) + 1),
    phase = PHASES.find((p) => week <= p.to);
  return { week, phase, theme: THEMES[new Date().getDay()] };
}
/* Tâches du jour : { label, action, done }. Tout se coche tout seul. */
function dayTasks({ phase, theme }) {
  const due = dueList().length,
    quota = bpref().n,
    long = [
      { t: due ? `Réviser ${due} passage${due > 1 ? "s" : ""}` : "Révisions à jour", a: "lreview", ok: !due },
      {
        t: `Apprendre ${quota} verset${quota > 1 ? "s" : ""} nouveau${quota > 1 ? "x" : ""}`,
        a: "blearn",
        ok: newToday() >= quota,
      },
    ],
    table = { t: `Table 00–99, ${DRILL_LENGTH} questions`, a: "fsgo", ok: doneToday("tab") },
    short = theme[1].map((k) => ({
      t: `${D[k].n}, ${lvN(k)} ${D[k].u} en une minute`,
      a: "play:" + k,
      ok: doneToday(k),
    })),
    champ = {
      t: `${CH[theme[2]].n}, format compétition`,
      a: "chset:" + theme[2],
      ok: doneToday("c_" + theme[2]),
    },
    focus = { t: "Concentration, 3 minutes", a: "ccgo", ok: doneToday("cc") },
    advice = suggestedLesson(),
    lesson = advice ? [{ t: `Leçon : ${advice.l.t}`, a: "cropen:" + advice.key, ok: doneToday("cou") }] : [];
  const palace =
    new Date().getDay() === 3
      ? [
          {
            t: "Ajouter un palais dans l'Atelier",
            a: "goat",
            ok: S.pal.v.length >= Math.min(12, programme().week),
          },
        ]
      : [];
  if (phase.n === "Fondations") return [focus, table, ...short, ...palace, ...lesson, ...long];
  if (phase.n === "Vitesse") return [focus, table, ...short, champ, ...palace, ...lesson, ...long];
  return [focus, champ, ...short, table, ...palace, ...lesson, ...long];
}
function programmeV() {
  const p = programme();
  if (!p)
    return `<section class="box st"><h2>Programme champion, 12 semaines</h2><p>Environ 45 minutes par jour : un échauffement, un thème, la table des nombres et la Bible. Chaque tâche se coche toute seule.</p><div><button class="b p" data-a="pstart">Commencer le programme</button></div></section>`;
  const tasks = dayTasks(p),
    left = tasks.filter((x) => !x.ok).length;
  return `<section class="st"><div class="r sp"><h2>${left ? "Programme du jour" : "Programme du jour terminé"}</h2><span class="m">Semaine ${p.week} sur 12, ${p.phase.n}</span></div><p>Thème : <b>${p.theme[0]}</b>. Objectif de la phase : ${p.phase.goal}</p><div class="tasks">${tasks.map((x) => `<button data-a="${x.a}" class="${x.ok ? "ok" : ""}"><i aria-hidden="true"></i><span>${x.t}</span><small>${x.ok ? "Fait" : ""}</small></button>`).join("")}</div>${p.week === 12 ? '<div><button class="b" data-a="pstart">Repartir pour 12 semaines</button></div>' : ""}</section>`;
}
/* ---------- sauvegarde entre comptes ---------- */
function backupV() {
  return `<section class="st"><h2>Emporter ma progression</h2><p>Copie ce code et colle-le dans l'appli ouverte depuis un autre compte. Les deux progressions sont réunies, rien n'est effacé.</p><div class="r"><button class="b" data-a="bkcopy">Copier ma progression</button></div><textarea id="bk" rows="3" aria-label="Code de progression" placeholder="Colle ici le code d'un autre compte"></textarea><div><button class="b" data-a="bkload">Réunir avec la mienne</button></div><p class="m" id="bkmsg" role="status"></p></section>`;
}
function readBackup(text) {
  const x = JSON.parse(text);
  if (
    !Array.isArray(x.log) ||
    x.log.some((e) => typeof e.i !== "string" || typeof e.j !== "string" || typeof e.d !== "string")
  )
    throw new Error("format");
  merge("log", { k: "log", l: x.log });
  for (const k of KEYS) if (x[k]?.t && x[k].v) merge(k, { k, t: x[k].t, j: JSON.stringify(x[k].v) });
  for (const [id, d] of Object.entries(x.docs || {}))
    if (/^(b\d{1,2}|t[a-z0-9]+|cours)$/.test(id) && d?.v)
      merge(id, { k: "doc", t: d.t, j: JSON.stringify(d.v) });
  remote = {}; // tout sera renvoyé vers ce compte
  save();
}
Object.assign(act, {
  pstart() {
    save("pref", { ...S.pref.v, start: today() });
    render();
  },
  fsgo() {
    location.hash = "atelier";
    act.fs();
    scrollTo(0, 0);
    setTimeout(() => $(".front")?.scrollIntoView({ block: "center" }), 60);
  },
  goat() {
    location.hash = "atelier";
  },
  async bkcopy() {
    const code = JSON.stringify(S);
    try {
      await navigator.clipboard.writeText(code);
      $("#bkmsg").textContent = "Copié. Colle-le dans l'autre appli.";
    } catch {
      $("#bk").value = code;
      $("#bk").select();
      $("#bkmsg").textContent = "Copie le texte sélectionné ci-dessus.";
    }
  },
  bkload() {
    try {
      readBackup($("#bk").value.trim());
      render();
      $("#bkmsg").textContent = "Progressions réunies.";
    } catch {
      $("#bkmsg").textContent = "Ce code n'est pas complet. Copie-le de nouveau en entier.";
    }
  },
});
