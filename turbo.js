/* Turbo : une carte, plusieurs questions en même temps, contre la montre. En plus des entraînements séparés.
   TURBO[famille] = { n: nom, unit, per: secondes par carte, parts: { clé: libellé }, deck(clés): cartes, make(carte, clés): question }.
   Une question : { title, head: html, rows: [{ k, l, ask, good, choices | typed }] }.
   Réglages : S.pref.v.tb = { dur, [famille]: { off: [parties décochées], per } }. Journal : d = "tb" + famille. */
const oneOf = (list, good) => pick(list.filter((x) => x && x !== good).slice(0, 3));
const two = (good, lures) => {
  const other = oneOf(lures, good);
  return other === undefined ? null : shuf([good, other]);
};
/* Une ligne sans mauvaise réponse possible n'est pas posée. */
const turboRow = (k, l, good, lures, o = {}) => {
  const choices = two(good, lures);
  return choices && { k, l, good, choices, ...o };
};
const pairMap = (text, back) =>
  new Map(pairItems(text).map((x) => (back ? [x.tag, x.slot] : [x.slot, x.tag])));
const weakFirst = (list, streak) => shuf(list).sort((a, b) => streak(a) - streak(b)); // les moins sûrs d'abord

const TURBO = {
  pm: {
    n: "Pays du monde",
    unit: "pays",
    per: 12,
    parts: { flag: "Drapeau", cap: "Capitale", area: "Superficie", pop: "Population" },
    deck: () => {
      const zone = inZone();
      return shuf(zone).sort((a, b) => countrySure(a) - countrySure(b));
    },
    make(x, on) {
      const near = countryLures(x),
        row = {
          flag: () =>
            !BORROWED[x.c] &&
            turboRow(
              "flag",
              "Pays",
              x.n,
              countryLures(x, { flag: true }).map((o) => o.n),
            ),
          cap: () =>
            worldStreak(x.c, "cap") >= SURE_FROM
              ? { k: "cap", l: "Capitale", good: x.cap, same: (s) => capitalSame(s, x) }
              : turboRow(
                  "cap",
                  "Capitale",
                  x.cap,
                  near.map((o) => o.cap),
                ),
          area: () =>
            turboRow(
              "area",
              "Superficie",
              areaText(x.c),
              numberLures(x, areaOf, (c) => areaText(c)),
            ),
          pop: () => turboRow("pop", "Population", peopleText(x.c), numberLures(x, peopleOf, peopleText)),
        };
      return {
        title: x.n,
        // Si le drapeau est une question, on ne donne pas le nom.
        head: flagV(x.c, "big") + (on.includes("flag") && !BORROWED[x.c] ? "" : `<h2>${x.n}</h2>`),
        rows: on.map((k) => row[k]()),
      };
    },
  },
  fs: {
    n: "Figures de style",
    unit: "figures",
    per: 25,
    parts: { nom: "Nom", def: "Définition", eff: "Effet", art: "Schéma" },
    deck: () => weakFirst(FIGURES, (f) => figStreak(f.id)),
    make(f, on) {
      const lures = figLures(f),
        plain = (s) => s.replace(/\*/g, ""),
        label = { nom: ["Nom", "n"], def: ["Définition", "d"], eff: ["Effet", "e"], art: ["Schéma", "art"] };
      return {
        title: f.n,
        head: `<p class="say">« ${esc(plain(pick(f.ex).t))} »</p>`,
        rows: on.map((k) => {
          const [l, field] = label[k];
          return turboRow(
            k,
            l,
            plain(f[field]),
            lures.map((o) => plain(o[field])),
          );
        }),
      };
    },
  },
  fr: {
    n: "Français",
    unit: "cartes",
    per: 35,
    parts: { fo: "Orthographe", fg: "Grammaire", fc: "Conjugaison", fv: "Vocabulaire" },
    deck: () => range(200),
    make: (_, on) => ({
      title: "Français",
      head: "",
      rows: on.map((id) => {
        const course = COURSES.find((c) => c.id === id),
          asks = course.l.filter((l) => l.items?.some((x) => x.bad.length)),
          known = asks.filter((l) => lessonUnit(`${id}.${l.id}`)),
          // Au début, les premières leçons de chaque cours.
          l = pick(known.length >= 3 ? known : asks.slice(0, 8)),
          q = pick(l.items.filter((x) => x.bad.length));
        return (
          q &&
          turboRow(id, course.t, q.good, q.bad, {
            ask: frBold(esc(q.ask)),
            why: q.why,
            title: l.t,
            link: `#cours/${id}.${l.id}`,
          })
        );
      }),
    }),
  },
  si: {
    n: "Soins infirmiers",
    unit: "fiches",
    per: 40,
    parts: { qcm: "Question de cours", qui: "Qui suis-je ?", trou: "Mot caché", detail: "Détail à retenir" },
    deck: () => {
      const known = sheetsKnown();
      return shuf(known.length >= 3 ? known : allSheets);
    },
    make(x, on) {
      const kinds = {
          qcm: () => pick(DRILL_KINDS.qcm.make(x)),
          qui: () => pick(DRILL_KINDS.qui.make(x)),
          trou: () => holeQ(x, pick(x.f.e.filter((s) => keywords(s).length))),
          detail: () => holeQ(x, pick(x.f.d.filter((s) => keywords(s).length))),
        },
        has = {
          qcm: x.f.c.length,
          qui: (x.f.q || []).length,
          trou: x.f.e.some((s) => keywords(s).length),
          detail: x.f.d.some((s) => keywords(s).length),
        };
      return {
        title: x.f.t,
        link: "#cours/si-" + x.key,
        head: `<p class="m">${x.c.t}</p><h2>${x.f.t}</h2>`,
        rows: on.map((k) => {
          const q = has[k] && kinds[k]();
          return q && turboRow(k, this.parts[k], q.good, shuf(q.choices), { ask: esc(q.ask), why: q.say });
        }),
      };
    },
  },
  cg: {
    n: "Culture générale",
    unit: "fiches",
    per: 18,
    parts: { nom: "Qui ou quoi", sie: "Siècle", date: "Date", dom: "Domaine" },
    deck: () => bookDeck(CULTURE, (f) => hasDate(f)),
    make(f, on) {
      const c = f.year > 0 && f.year % 100 ? centuryOf(f.year) : 0,
        row = {
          nom: () => turboRow("nom", "Qui ou quoi", capital(f.n), nameLures(f).map(capital)),
          sie: () =>
            c &&
            turboRow(
              "sie",
              "Siècle",
              centuryName(c),
              shuf([c - 2, c - 1, c + 1, c + 2].filter((x) => x > 0 && x < 22)).map(centuryName),
            ),
          date: () => hasDate(f) && turboRow("date", "Date", f.date, dateLures(f)),
          dom: () => domainRow(f, "Domaine"),
        };
      return {
        title: capital(f.n),
        head: `<p class="say">${esc(capital(f.clue))}</p>`,
        rows: on.map((k) => row[k]()),
        why: sheetWhy(f),
      };
    },
  },
  my: {
    n: "Mythologie",
    unit: "fiches",
    per: 18,
    parts: { nom: "Nom", rom: "Nom romain", att: "Attribut", dom: "Quelle mythologie", les: "Chapitre" },
    // Les dieux qui ont un nom romain ou un attribut passent plus souvent.
    deck: () => {
      const rich = bookDeck(MYTHS, (f) => romanOf.has(f.n) || emblemOf.has(f.n));
      return [...new Set(bookDeck(MYTHS, () => true).flatMap((f, i) => (rich[i] ? [rich[i], f] : [f])))];
    },
    make(f, on) {
      const row = {
        nom: () => turboRow("nom", "Nom", capital(f.n), nameLures(f).map(capital)),
        rom: () =>
          romanOf.has(f.n) && turboRow("rom", "Nom romain", romanOf.get(f.n), shuf([...romanOf.values()])),
        att: () =>
          emblemOf.has(f.n) &&
          turboRow(
            "att",
            "Attribut",
            emblemOf.get(f.n),
            shuf(
              pairItems(EMBLEMS)
                .filter((x) => x.tag !== f.n)
                .map((x) => x.slot),
            ),
          ),
        dom: () => domainRow(f, "Quelle mythologie"),
        les: () => chapterRow(f),
      };
      return {
        title: capital(f.n),
        head: `<p class="say">${esc(capital(f.clue))}</p>`,
        rows: on.map((k) => row[k]()),
        why: sheetWhy(f),
      };
    },
  },
  me: {
    n: "Cours de mémoire",
    unit: "cartes",
    per: 15,
    parts: { son: "Sons du nombre", img: "Image du nombre", sie: "Siècle", cal: "Calcul" },
    deck: () => range(200),
    make(_, on) {
      const n = 10 + rnd(90),
        other = shuf(range(100).filter((x) => x >= 10 && x !== n)),
        a = 12 + rnd(88),
        b = 3 + rnd(7),
        y = 1001 + rnd(1020),
        year = y % 100 ? y : y + 1,
        c = centuryOf(year),
        sounds = (x) => [...String(x)].map((d) => DIGIT_SOUNDS[d]).join(" puis "),
        row = {
          son: () =>
            turboRow("son", "Sons du nombre", sounds(n), other.map(sounds), {
              ask: `Quels sons pour ${n} ?`,
            }),
          img: () =>
            turboRow(
              "img",
              "Image du nombre",
              esc(tv(n)),
              other.map((x) => esc(tv(x))),
              { ask: `Ton image pour ${n} ?` },
            ),
          sie: () =>
            turboRow(
              "sie",
              "Siècle",
              centuryName(c),
              shuf([c - 1, c + 1].filter((x) => x > 0 && x < 22)).map(centuryName),
              { ask: `${year}, quel siècle ?` },
            ),
          cal: () =>
            turboRow("cal", "Calcul", String(a * b), shuf([a * b + 10, a * b - 10, a * b + b]).map(String), {
              ask: `${a} × ${b} ?`,
            }),
        };
      return {
        title: "Cours de mémoire",
        head: `<div class="big front">${n}</div>`,
        rows: on.map((k) => row[k]()),
      };
    },
  },
};
const DIGIT_SOUNDS = ["s, z", "t, d", "n", "m", "r", "l", "ch, j", "k, g", "f, v", "p, b"];
const SURE_FROM = 3; // réussites de suite
const countrySure = (x) => WORLD_KINDS.reduce((a, k) => a + worldStreak(x.c, k), 0);
const romanOf = pairMap(GREEK_ROMAN),
  emblemOf = pairMap(EMBLEMS, true);
/* Chapitre d'une fiche ; les compléments et les récits n'en disent rien d'utile. */
const chapterRow = (f) => {
  const named = f.dom.l.filter((l) => !l.id.startsWith("comp-") && !l.story);
  return (
    named.includes(f.les) &&
    turboRow("les", "Chapitre", f.les.t, shuf(named.filter((l) => l !== f.les).map((l) => l.t)))
  );
};
const domainRow = (f, l) =>
  f.dom.id !== "dix" &&
  turboRow(
    "dom",
    l,
    f.dom.t,
    shuf(f.book.domains.filter((d) => d !== f.dom && d.id !== "dix").map((d) => d.t)),
  );
const bookDeck = (b, keep) =>
  weakFirst(
    b.sheets.filter((f) => !NO_NAME.includes(f.k) && keep(f)),
    (f) => sheetStreak(f, "n"),
  );

/* ---------- réglages ---------- */
const TURBO_ALL = "tout";
const turboPref = (f) => ({ off: [], per: TURBO[f]?.per, ...(S.pref.v.tb?.[f] || {}) });
const turboDur = () => S.pref.v.tb?.dur || 180;
const setTurbo = (f, o) =>
  save("pref", {
    ...S.pref.v,
    tb: { ...(S.pref.v.tb || {}), ...(f ? { [f]: { ...(S.pref.v.tb?.[f] || {}), ...o } } : o) },
  });
const turboParts = (f) => Object.keys(TURBO[f].parts).filter((k) => !turboPref(f).off.includes(k));
const turboMixed = () => S.pref.v.tb?.fam || Object.keys(TURBO);
const turboLogs = (f) => S.log.filter((e) => !e.x && e.d === "tb" + f);
const turboBest = (f) => Math.max(0, ...turboLogs(f).map((e) => e.s));
const minutes = (s) => (s < 60 ? `${s} s` : `${s / 60} min`);
const durSeg = () =>
  `<div class="seg">${[60, 180, 300, 600].map((s) => `<button data-a="tbdur:${s}" aria-pressed="${s === turboDur()}">${minutes(s)}</button>`).join("")}</div>`;
/* Le bloc noir et jaune, dans la page de chaque rubrique. */
function turboBox(f) {
  const t = TURBO[f],
    p = turboPref(f),
    best = turboBest(f);
  return `<section class="st"><h2>Tout en même temps</h2><div class="turbo"><h3>⚡ Turbo</h3><p>Une carte, plusieurs questions à la fois, contre la montre. En plus des autres modes. Coche ce que tu veux mélanger :</p><div class="seg">${Object.entries(
    t.parts,
  )
    .map(([k, n]) => {
      const on = !p.off.includes(k);
      return `<button data-a="tbpart:${f}-${k}" aria-pressed="${on}">${on ? "✓ " : ""}${n}</button>`;
    })
    .join("")}</div><p>Temps par carte :</p><div class="seg">${[1.6, 1, 0.65]
    .map((x) => Math.round(t.per * x))
    .map((s) => `<button data-a="tbper:${f}-${s}" aria-pressed="${s === p.per}">${s} s</button>`)
    .join(
      "",
    )}</div><p>Durée :</p>${durSeg()}<button class="b p big1" data-a="tbgo:${f}">Lancer le Turbo</button>${best ? `<p class="m">Record : ${fmt(best)} bonnes réponses.</p>` : ""}</div></section>`;
}

/* Carte de l'accueil : un appui lance le Turbo de la rubrique, avec les derniers réglages. */
function turboCard(f) {
  const t = TURBO[f],
    name = f === "me" ? "Mémoire" : t.n,
    parts = turboParts(f).map((k) => t.parts[k]);
  return `<button class="tbcard" style="--k:${f === "me" ? SEC.seance : famColor(f)}" data-a="tbhome:${f}"><span class="z" aria-hidden="true">⚡</span><span><b>Turbo ${name}</b><small>${parts.join(", ")}. ${minutes(turboDur())}</small></span><span class="go" aria-hidden="true">▶</span></button>`;
}

/* ---------- partie ---------- */
let TB = null, // { f, deck, back: cartes ratées à revoir, q, given, n, ok, total, streak, end, until, shown, by, miss }
  tbTimer = null;
const TB_BACK = 3, // une carte ratée revient trois cartes plus loin
  TB_PAUSE = 700;
function turboNext() {
  const late = TB.back.findIndex((x) => x.at <= TB.n),
    again = late >= 0 ? TB.back.splice(late, 1)[0] : null;
  let card = again?.card,
    q = null;
  for (let tries = 0; !q && tries < 60; tries++) {
    if (!card) {
      const f = TB.f === TURBO_ALL ? pick(TB.fams) : TB.f;
      if (!TB.deck[f]?.length) TB.deck[f] = TURBO[f].deck();
      card = { f, x: TB.deck[f].shift() };
    }
    const made = TURBO[card.f].make(card.x, turboParts(card.f)),
      rows = made.rows.filter(Boolean),
      want = Math.min(2, turboParts(card.f).length);
    // Une carte à une seule question ne sert à rien si on en a coché plusieurs.
    if (rows.length >= want) q = { ...made, rows, card };
    else card = null;
  }
  const per = q.rows.length * (turboPref(q.card.f).per / Object.keys(TURBO[q.card.f].parts).length);
  Object.assign(TB, {
    q,
    given: q.rows.map(() => null),
    n: TB.n + 1,
    shown: false,
    t0: Date.now(),
    per: Math.max(4, per),
  });
}
/* from : adresse où revenir à la fin, si ce n'est pas la page de la rubrique. */
function startTurbo(f, from = "") {
  const fams = f === TURBO_ALL ? turboMixed() : [f];
  TB = {
    f,
    from,
    fams,
    deck: {},
    back: [],
    n: 0,
    ok: 0,
    total: 0,
    streak: 0,
    top: 0,
    by: {},
    miss: [],
    until: Date.now() + turboDur() * 1000,
  };
  turboNext();
  goTo("cours/turbo");
  render();
  scrollTo(0, 0);
  clearInterval(tbTimer);
  tbTimer = setInterval(turboTick, 100);
}
const rowRight = (r, given) => given !== null && (r.same ? r.same(given) : given === r.good);
/* Fin d'une carte : on compte, on range les ratés, puis la suivante. */
function turboClose() {
  const { q, given } = TB,
    right = q.rows.map((r, i) => rowRight(r, given[i])),
    all = right.every(Boolean);
  TB.shown = true;
  q.rows.forEach((r, i) => {
    const key = q.card.f + "." + r.k,
      by = (TB.by[key] = TB.by[key] || {
        l: `${TB.f === TURBO_ALL ? TURBO[q.card.f].n + ", " : ""}${TURBO[q.card.f].parts[r.k]}`,
        ok: 0,
        n: 0,
      });
    by.n++;
    by.ok += right[i];
  });
  TB.ok += right.filter(Boolean).length;
  TB.total += right.length;
  TB.streak = all ? TB.streak + 1 : 0;
  TB.top = Math.max(TB.top, TB.streak);
  if (!all) {
    q.rows.forEach(
      (r, i) =>
        right[i] ||
        TB.miss.push({
          title: r.title || q.title,
          l: r.l,
          ask: r.ask,
          good: r.good,
          why: r.why || q.why,
          link: r.link || q.link,
        }),
    );
    // Les cartes tirées au hasard (français, mémoire) ne reviennent pas à l'identique.
    if (typeof q.card.x === "object") TB.back.push({ card: q.card, at: TB.n + TB_BACK - 1 });
  }
  TB.t1 = Date.now();
  TB.wait = all;
  render();
}
function turboFinish() {
  clearInterval(tbTimer);
  if (!TB.shown && TB.given.some((x) => x !== null)) turboClose();
  TB.end = true;
  logEntry({ d: "tb" + TB.f, s: TB.ok, n: TB.total, t: turboDur(), l: 0, c: TB.n });
  render();
  scrollTo(0, 0);
}
function turboTick() {
  if (!TB || TB.end) return clearInterval(tbTimer);
  const now = Date.now();
  if (now >= TB.until && (TB.shown || now >= TB.t0 + TB.per * 1000)) return turboFinish();
  if (!TB.shown && now >= TB.t0 + TB.per * 1000) return turboClose();
  if (TB.shown && TB.wait && now >= TB.t1 + TB_PAUSE) return act.tbnext();
  const left = Math.max(0, Math.ceil((TB.until - now) / 1000)),
    clock = $("#tbclock"),
    bar = $("#tbbar");
  if (clock) clock.textContent = `${Math.floor(left / 60)}:${pad(left % 60)}`;
  if (bar && !TB.shown) bar.style.width = `${Math.max(0, 1 - (now - TB.t0) / (TB.per * 1000)) * 100}%`;
}
function turboRowV(r, i) {
  const given = TB.given[i],
    done = given !== null || TB.shown,
    right = rowRight(r, given),
    mark = !done ? "" : right ? "✓ Juste" : given === null ? "Trop tard" : "✗ Raté";
  return `<div class="q4"><h3><span>${r.l}</span><span class="${right ? "good" : "wrong"}">${mark}</span></h3>${r.ask ? `<p>${r.ask}</p>` : ""}${
    r.same
      ? done
        ? `<p class="yes"><b>${r.good}</b>${right || given === null ? "" : `, et non « ${esc(given)} »`}</p>`
        : `<form data-tb="${i}" class="r"><input type="text" id="tbsaid" autocomplete="off" autocapitalize="words" aria-label="${r.l}" placeholder="Écris-la"><button class="b">OK</button></form>`
      : `<div class="o ${r.choices.some((c) => c.length > 26) ? "long" : ""}">${r.choices
          .map(
            (c, k) =>
              `<button data-a="tbpick:${i}-${k}" ${done ? "disabled" : ""} class="${done ? (c === r.good ? "yes" : c === given ? "bad" : "") : ""}">${esc(c)}</button>`,
          )
          .join("")}</div>`
  }</div>`;
}
function turboPlayV() {
  const { q } = TB,
    left = Math.max(0, Math.ceil((TB.until - Date.now()) / 1000));
  return `<div class="st turboplay" style="--sec:${famColor(q.card.f)}"><div class="tbtop"><b>${plural(TB.ok, "juste")}</b><b>${TB.streak > 1 ? `Série × ${TB.streak}` : ""}</b><b id="tbclock">${Math.floor(left / 60)}:${pad(left % 60)}</b><button class="b" data-a="tbquit">Arrêter</button></div>
  <span class="tr full" aria-hidden="true"><i id="tbbar" style="width:${TB.shown ? 0 : 100}%"></i></span>
  <div class="tbhead">${TB.f === TURBO_ALL ? `<p class="m">${TURBO[q.card.f].n}</p>` : ""}${q.head}</div>
  ${q.rows.map(turboRowV).join("")}${TB.shown && !TB.wait ? '<button class="b p big1" data-a="tbnext">Suivant</button>' : ""}</div>`;
}
function turboEndV() {
  const by = Object.values(TB.by).sort((a, b) => a.ok / a.n - b.ok / b.n),
    weak = by[0],
    miss = TB.miss.slice(0, 30);
  return `<div class="st" style="gap:36px"><section class="st"><h1>Turbo terminé</h1><div class="big">${TB.ok}<span style="font-size:.45em"> / ${TB.total}</span></div><p>${plural(TB.n, "carte")} en ${minutes(turboDur())}. Meilleure série : ${TB.top}. Record : ${turboBest(TB.f)}.</p><div class="r"><button class="b p big1" data-a="tbgo:${TB.f}">Rejouer</button><button class="b" data-a="tbquit">Terminer</button></div></section>
  <section class="st"><h2>Où tu en es</h2><table><tbody>${by.map((x) => `<tr><td>${x.l}</td><td>${x.ok} / ${x.n}</td></tr>`).join("")}</tbody></table>${weak && weak.ok < weak.n ? `<p>À travailler en premier : <b>${weak.l}</b>.</p>` : ""}</section>
  ${miss.length ? `<section class="st"><h2>À revoir</h2><ol class="miss">${miss.map((m) => `<li><p class="m">${m.title}, ${m.l}</p>${m.ask ? `<p>${m.ask}</p>` : ""}<p><b>${esc(m.good)}</b></p>${m.why ? `<p class="m">${esc(m.why)}</p>` : ""}${m.link ? `<p><a href="${m.link}">Revoir la leçon</a></p>` : ""}</li>`).join("")}</ol></section>` : ""}</div>`;
}
/* Page « Turbo » : le grand mélange, puis chaque rubrique. */
function turboHubV() {
  const fams = turboMixed();
  return `<div class="st" style="gap:44px">${back("cours", "Cours")}${pageHead("cours", "⚡ Turbo", "Il s'ajoute à chaque rubrique. Les entraînements séparés restent.")}
  <section class="st"><h2>Grand mélange</h2><div class="turbo"><h3>⚡ Toute l'appli</h3><p>Coche les rubriques à mélanger :</p><div class="seg">${Object.entries(
    TURBO,
  )
    .map(
      ([f, t]) =>
        `<button data-a="tbfam:${f}" aria-pressed="${fams.includes(f)}">${fams.includes(f) ? "✓ " : ""}${t.n}</button>`,
    )
    .join(
      "",
    )}</div><p>Durée :</p>${durSeg()}<button class="b p big1" data-a="tbgo:${TURBO_ALL}">Lancer le grand mélange</button></div></section>
  <section class="st"><h2>Une seule rubrique</h2><div class="menu">${Object.entries(TURBO)
    .map(([f, t]) =>
      tile({ go: "tbgo:" + f, glyph: "⚡", t: t.n, d: Object.values(t.parts).join(", "), c: famColor(f) }),
    )
    .join("")}</div></section></div>`;
}
const turboV = () => (!TB ? turboHubV() : TB.end ? turboEndV() : turboPlayV());
function turboRoute(v, s) {
  if (v === "cours" && s === "turbo") return;
  TB = null;
  clearInterval(tbTimer);
}
function turboAnswer(i, said) {
  if (TB.given[i] !== null || TB.shown) return;
  TB.given[i] = said;
  TB.given.every((x) => x !== null) ? turboClose() : render();
}
Object.assign(act, {
  tbpart(x) {
    const [f, k] = x.split("-"),
      { off } = turboPref(f),
      next = off.includes(k) ? off.filter((y) => y !== k) : [...off, k];
    // Il faut garder au moins une question.
    if (next.length < Object.keys(TURBO[f].parts).length) setTurbo(f, { off: next });
    render();
  },
  tbper(x) {
    const [f, s] = x.split("-");
    setTurbo(f, { per: +s });
    render();
  },
  tbdur(s) {
    setTurbo("", { dur: +s });
    render();
  },
  tbfam(f) {
    const now = turboMixed(),
      next = now.includes(f) ? now.filter((x) => x !== f) : [...now, f];
    if (next.length) setTurbo("", { fam: next });
    render();
  },
  tbgo(f) {
    // Rejouer garde l'endroit d'où l'on vient.
    startTurbo(f, TB?.from);
  },
  tbhome(f) {
    startTurbo(f, "seance");
  },
  tbpick(x) {
    const [i, k] = x.split("-").map(Number);
    turboAnswer(i, TB.q.rows[i].choices[k]);
  },
  tbnext() {
    if (Date.now() >= TB.until) return turboFinish();
    turboNext();
    render();
    scrollTo(0, 0);
  },
  tbquit() {
    const home = TB.from || TURBO_HOMES[TB.f] || "cours/turbo";
    if (!TB.end && TB.total) logEntry({ d: "tb" + TB.f, s: TB.ok, n: TB.total, t: 0, l: 0, c: TB.n });
    TB = null;
    clearInterval(tbTimer);
    goTo(home);
    render();
    scrollTo(0, 0);
  },
});
const TURBO_HOMES = {
  ...Object.fromEntries(Object.keys(TURBO).map((f) => [f, "cours/" + f])),
  me: "cours/turbo",
};
document.addEventListener("submit", (e) => {
  if (e.target.dataset.tb === undefined) return;
  e.preventDefault();
  const said = $("#tbsaid").value.trim();
  if (said) turboAnswer(+e.target.dataset.tb, said);
});
for (const [f, t] of Object.entries(TURBO)) PRACTICE["tb" + f] = `Turbo, ${t.n}`;
PRACTICE["tb" + TURBO_ALL] = "Turbo, grand mélange";
