/* Atelier : palais, table 00–99 (image, personnage, action), cartes, concentration. */
const DOMINIC = "OABCDESGHN"; // lettres du système Dominic : 0 = O, 1 = A … 6 = S, 7 = G, 8 = H, 9 = N
const initials = (i) => DOMINIC[Math.floor(i / 10)] + DOMINIC[i % 10];
/* Les cartes réutilisent la table : pique 1, cœur 2, trèfle 3, carreau 4, puis la valeur (10 = 0).
   Valets, dames et rois prennent 51 à 62. Une seule table à connaître. */
function cardCode(c) {
  const suit = Math.floor(c / 13),
    rank = c % 13;
  if (rank < 9) return (suit + 1) * 10 + rank + 1;
  if (rank === 9) return (suit + 1) * 10;
  return 51 + suit * 3 + rank - 10;
}
const DRILLS = {
  img: { n: "Nombre → image" },
  inv: { n: "Image → nombre" },
  pa: { n: "Nombre → personnage et action" },
  cx: { n: "4 chiffres → scène" },
  card: { n: "Carte → image" },
};
const DRILL_LENGTH = 20;
const entry = (i) => S.tab.v[i] || {};
const person = (i) => entry(i).p || "";
const action = (i) => entry(i).a || "";
const peopled = () => range(100).filter((i) => person(i) && action(i));
let fl = null, // exercice en cours
  shT = false, // table visible
  tens = 0, // dizaine affichée
  cc = null; // compte à rebours de concentration
const drillMode = () => S.pref.v.drill || "img";
/* Les nombres ratés ou lents reviennent plus souvent. */
function weighted(ids) {
  return pick(ids.flatMap((i) => Array(1 + Math.min(6, entry(i).e || 0)).fill(i)));
}
function nextFl() {
  const mode = drillMode(),
    ids = mode === "pa" || mode === "cx" ? peopled() : mode === "card" ? range(52) : range(100);
  let i;
  do i = mode === "card" ? pick(ids) : weighted(ids);
  while (fl && i === fl.i && ids.length > 1);
  fl = {
    mode,
    i,
    j: mode === "cx" ? pick(ids) : 0,
    o: false,
    ok: fl?.ok || 0,
    n: fl?.n || 0,
    sum: fl?.sum || 0,
    h: Date.now(),
  };
}
function drillFront() {
  if (fl.mode === "inv") return esc(tv(fl.i));
  if (fl.mode === "card") return card(fl.i);
  return pad(fl.i) + (fl.mode === "cx" ? " " + pad(fl.j) : "");
}
function drillBack() {
  if (fl.mode === "inv") return pad(fl.i);
  if (fl.mode === "pa") return `${esc(person(fl.i))} : ${esc(action(fl.i))}`;
  if (fl.mode === "cx") return `${esc(person(fl.i))} fait : ${esc(action(fl.j))}`;
  if (fl.mode === "card")
    return `${pad(cardCode(fl.i))}, ${esc(tv(cardCode(fl.i)))}${person(cardCode(fl.i)) ? " / " + esc(person(cardCode(fl.i))) : ""}`;
  return esc(tv(fl.i));
}
function drillV() {
  return `<div class="box st" style="justify-items:center;text-align:center"><p class="m">${fl.n + 1} / ${DRILL_LENGTH}</p><div class="big front">${drillFront()}</div><p style="font-size:24px;font-weight:700;min-height:1.5em">${fl.o ? drillBack() : ""}</p><div class="r" style="justify-content:center">${fl.o ? '<button class="b" data-a="fk:0">À revoir</button><button class="b p" data-a="fk:1">Je savais</button>' : '<button class="b p" data-a="fo">Montrer</button>'}<button class="b" data-a="fx">Arrêter</button></div><p class="m">${fl.o ? `Réponse en ${(fl.r / 1000).toFixed(1).replace(".", ",")} s. Vise moins d'une seconde.` : "Réponds à voix haute avant de montrer."}</p></div>`;
}
function tableV() {
  const rows = range(10).map((u) => {
    const i = tens * 10 + u;
    return `<div class="pao"><b>${pad(i)}</b><small>${initials(i)}</small><input type="text" id="t${i}" data-t="${i}" value="${esc(tv(i))}" aria-label="Image de ${pad(i)}"><input type="text" id="tp${i}" data-pa="p:${i}" value="${esc(person(i))}" placeholder="Personnage" aria-label="Personnage de ${pad(i)}"><input type="text" id="ta${i}" data-pa="a:${i}" value="${esc(action(i))}" placeholder="Action" aria-label="Action de ${pad(i)}"></div>`;
  });
  return `<div class="seg">${range(10)
    .map((d) => `<button data-a="tens:${d}" aria-pressed="${d === tens}">${d}0</button>`)
    .join(
      "",
    )}</div><p class="m">Colonnes : image, personnage, action. Les deux lettres sont les initiales du système Dominic, pour t'aider à trouver un personnage (14 = A D). Prends des gens que tu connais ou admires : famille, amis, artistes, sportifs.</p><div>${rows.join("")}</div>`;
}
/* ---------- concentration ---------- */
const COUNT_FROM = 50,
  COUNT_MS = 3500;
let ccTimer = null;
function focusV() {
  const n = COUNT_FROM - Math.floor((Date.now() - cc.t0) / COUNT_MS);
  return `<div class="stage focus"><p>Respire lentement. Vois chaque nombre, dis-le dans ta tête, laisse-le partir. Si une pensée arrive, reviens au nombre.</p><div class="count" id="ccn">${Math.max(0, n)}</div><div><button class="b" data-a="ccx">Arrêter</button></div></div>`;
}
function ccTick() {
  if (!cc) return clearInterval(ccTimer);
  const n = COUNT_FROM - Math.floor((Date.now() - cc.t0) / COUNT_MS),
    e = $("#ccn");
  if (n <= 0) {
    clearInterval(ccTimer);
    cc = null;
    logPractice("cc", COUNT_FROM, COUNT_FROM);
    location.hash = "seance";
    render();
    return;
  }
  if (e && e.textContent !== String(n)) e.textContent = n;
}
/* ---------- page ---------- */
function palacesV() {
  const total = S.pal.v.reduce((a, p) => a + lo(p).length, 0);
  return `<div class="st">${back("atelier", "Atelier")}${pageHead("atelier", "Mes palais", total ? `${S.pal.v.length} palais, ${total} lieux` : "")}<p>Un palais est un trajet que tu connais par cœur. Écris un lieu par ligne, dans l'ordre du parcours. Ajoute un palais par semaine.</p>
  <details class="box"><summary>Construire un bon palais</summary><ul><li>Prends un lieu vécu, chargé d'émotion : maison d'enfance, école, église, marché.</li><li>Marche-le vraiment, ou en pensée, toujours dans le même sens.</li><li>Choisis des lieux différents entre eux, espacés de quelques pas.</li><li>Récite-le à l'endroit, à l'envers, puis en partant du milieu.</li><li>Garde certains palais pour la compétition, d'autres pour la Bible. Ne les mélange pas.</li><li>Pour agrandir : choisis cinq petits lieux dans chaque pièce, toujours dans le sens des aiguilles d'une montre.</li></ul></details>
  ${S.pal.v.map((p) => `<div class="box st"><input type="text" id="n${esc(p.i)}" data-p="n:${esc(p.i)}" value="${esc(p.n)}" aria-label="Nom du palais" placeholder="Nom, par exemple : ma maison"><textarea id="l${esc(p.i)}" rows="7" data-p="l:${esc(p.i)}" aria-label="Lieux, un par ligne" placeholder="Portail&#10;Porte d'entrée&#10;Canapé">${esc(p.l)}</textarea><div class="r sp"><span class="m" id="c${esc(p.i)}">${lo(p).length} lieux</span><button class="b" data-a="pdel:${esc(p.i)}">Supprimer</button></div></div>`).join("")}<div><button class="b p" data-a="padd">Ajouter un palais</button></div></div>`;
}
function atV() {
  if (cc) return focusV();
  if (sub() === "palais") return palacesV();
  if (sub() === "personnages") return heroesV();
  if (sub() === "scenes") return scenesV();
  if (sub() === "chiffres") return numTrainV();
  if (sub() === "siecles") return centuriesV();
  if (sub() === "table" || fl) return tablePageV();
  const total = S.pal.v.reduce((a, p) => a + lo(p).length, 0);
  return `<div class="st" style="gap:44px">${pageHead("atelier", "Atelier", "Tes outils de champion.")}<div class="menu">${[
    {
      go: "#atelier/palais",
      glyph: icon("seance"),
      t: "Mes palais",
      d: total ? `${S.pal.v.length} palais, ${total} lieux` : "Des trajets où ranger tes images",
    },
    {
      go: "#atelier/personnages",
      glyph: "100",
      t: "Mes personnages",
      d: "109 personnages pour aller de 0 à 999",
    },
    {
      go: "#atelier/chiffres",
      glyph: "▶",
      t: "Entraîner mes chiffres",
      d: "Centaines, 0 à 99, scènes, longues suites",
    },
    {
      go: "#atelier/siecles",
      glyph: "19ᵉ",
      t: "Mon code des siècles",
      d: "Tes images, ta technique et de vraies dates",
    },
    {
      go: "#atelier/table",
      glyph: "07",
      t: "Table 00–99",
      d: "Une image pour chaque nombre et chaque carte",
    },
    { go: "ccgo", glyph: "50", t: "Concentration", d: "Trois minutes de compte à rebours" },
    { go: "#cours/tr", glyph: "×", t: "Calcul rapide", d: "Le cours Trachtenberg" },
  ]
    .map(tile)
    .join("")}</div></div>`;
}
function tablePageV() {
  const top = back("atelier", "Atelier");
  if (fl) return `<div class="st">${top}<h2>Table 00–99</h2>${drillV()}</div>`;
  const mode = drillMode(),
    ready = peopled().length,
    blocked = (mode === "pa" || mode === "cx") && ready < 2;
  return `<div class="st" style="gap:44px">${top}${pageHead("atelier", "Table 00–99", "Une image fixe pour chaque nombre.")}
  <section class="st"><h2>S'entraîner</h2><div class="seg">${Object.entries(DRILLS)
    .map(([k, d]) => `<button data-a="drill:${k}" aria-pressed="${k === mode}">${d.n}</button>`)
    .join(
      "",
    )}</div>${blocked ? '<p class="m">Remplis d\'abord au moins deux personnages avec leur action dans la table.</p>' : ""}<div><button class="b p big1" data-a="fs" ${blocked ? "disabled" : ""}>Commencer, ${DRILL_LENGTH} questions</button></div></section>
  <section class="st"><h2>Ma table</h2><p>${ready} personnage${ready > 1 ? "s" : ""} sur 100.</p><div><button class="b" data-a="tt">${shT ? "Cacher la table" : "Voir et modifier la table"}</button></div>${shT ? tableV() : ""}</section>
  <section class="st"><h2>Comment ça marche</h2>
  <details class="box"><summary>Les sons des chiffres</summary><p>0 = s, z · 1 = t, d · 2 = n · 3 = m · 4 = r · 5 = l · 6 = ch, j · 7 = k, g dur · 8 = f, v · 9 = p, b. Les voyelles, les lettres muettes et les sons on, an, in ne comptent pas. Ainsi 14 = t + r = tour.</p></details>
  <details class="box"><summary>Personnages et actions</summary><p>Donne à chaque nombre un personnage et son action. Quatre chiffres tiennent alors dans une seule scène : le personnage du premier nombre fait l'action du second.</p></details>
  <details class="box"><summary>Les cartes avec la même table</summary><p>Pique = 1, cœur = 2, trèfle = 3, carreau = 4, puis la valeur ; le 10 compte 0. As de pique = 11, 7 de cœur = 27. Valets, dames et rois : pique 51 à 53, cœur 54 à 56, trèfle 57 à 59, carreau 60 à 62.</p></details></section></div>`;
}
Object.assign(act, {
  tens(d) {
    tens = +d;
    render();
  },
  drill(k) {
    save("pref", { ...S.pref.v, drill: k });
    render();
  },
  tt() {
    shT = !shT;
    render();
  },
  fs() {
    fl = null;
    nextFl();
    render();
  },
  fx() {
    if (fl.n) logPractice("tab", fl.ok, fl.n);
    fl = null;
    render();
  },
  fo() {
    fl.o = true;
    fl.r = Date.now() - fl.h;
    render();
  },
  fk(ok) {
    const SLOW_MS = 3000;
    if (fl.mode !== "card") {
      const e = Math.max(0, (entry(fl.i).e || 0) + (+ok ? (fl.r > SLOW_MS ? 0 : -1) : 2));
      save("tab", { ...S.tab.v, [fl.i]: { ...entry(fl.i), e } });
    }
    fl.n++;
    fl.ok += +ok;
    if (fl.n >= DRILL_LENGTH) act.fx();
    else {
      nextFl();
      render();
    }
  },
  ccgo() {
    cc = { t0: Date.now() };
    if (view() !== "atelier") location.hash = "atelier";
    clearInterval(ccTimer);
    ccTimer = setInterval(ccTick, 200);
    render();
    scrollTo(0, 0);
  },
  ccx() {
    cc = null;
    clearInterval(ccTimer);
    render();
  },
});
document.addEventListener("input", (e) => {
  const x = e.target.dataset.pa;
  if (!x) return;
  const [f, i] = x.split(":");
  save("tab", { ...S.tab.v, [i]: { ...entry(i), [f]: e.target.value } });
});
document.addEventListener("keydown", (e) => {
  if (fl && !fl.o && e.key === " " && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) {
    e.preventDefault();
    act.fo();
  }
});
