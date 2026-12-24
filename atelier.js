/* Atelier : palais, table 00–99 (image, personnage, action), cartes, concentration, calcul rapide. */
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
  cc = null, // compte à rebours de concentration
  cal = null; // calcul rapide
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
/* ---------- calcul rapide (méthode Trachtenberg) ---------- */
const RULES = {
  11: "Écris chaque chiffre plus son voisin de droite. Le dernier s'écrit tel quel, le premier aussi, avec la retenue. 423 × 11 : 3, 2+3, 4+2, 4 = 4653.",
  12: "Double chaque chiffre et ajoute son voisin de droite. 413 × 12 : 6, 2+3, 8+1, 4 = 4956.",
  5: "Prends la moitié du voisin de droite (sans la virgule), plus 5 si le chiffre est impair. 426 × 5 : 0, 3, 1, 2 = 2130.",
  6: "Chaque chiffre plus la moitié de son voisin, plus 5 si le chiffre est impair. 246 × 6 : 6, 4+3, 2+2, 1 = 1476.",
  7: "Double chaque chiffre, ajoute la moitié du voisin, plus 5 s'il est impair. 242 × 7 : 4, 8+1 = 9, 4+2 = 6, 1 = 1694.",
  9: "Ôte le dernier chiffre de 10, les autres de 9 en ajoutant le voisin, puis ôte 1 au premier. 213 × 9 : 7, 8+3 = 11, 7+1+1 = 9, 2−1 = 1 = 1917.",
};
const CALC_LENGTH = 10;
function newCalc(m) {
  const digits = 3 + Math.floor((cal?.ok || 0) / 4);
  cal = {
    m,
    x: 10 ** (digits - 1) + rnd(9 * 10 ** (digits - 1)),
    ok: cal?.ok || 0,
    n: cal?.n || 0,
    t0: cal?.t0 || Date.now(),
    msg: cal?.msg || "",
  };
}
function calcV() {
  if (!cal)
    return `<div class="seg">${Object.keys(RULES)
      .map((m) => `<button data-a="calgo:${m}">× ${m}</button>`)
      .join("")}</div>`;
  if (cal.n >= CALC_LENGTH)
    return `<div class="box st"><div class="big">${cal.ok}<span style="font-size:.45em"> / ${CALC_LENGTH}</span></div><p>en ${Math.round(cal.t / 1000)} secondes. ${cal.msg}</p><div class="r"><button class="b p" data-a="calgo:${cal.m}">Recommencer</button><button class="b" data-a="calx">Fermer</button></div></div>`;
  return `<div class="box st"><p>${RULES[cal.m]}</p><p class="m">${cal.n + 1} / ${CALC_LENGTH}. ${cal.msg}</p><div class="big">${cal.x} × ${cal.m}</div><div class="r"><input type="text" id="calr" inputmode="numeric" autocomplete="off" aria-label="Résultat" style="max-width:220px"><button class="b p" data-a="calok">Valider</button><button class="b" data-a="calx">Arrêter</button></div></div>`;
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
  return `<section class="st"><h2>Mes palais</h2><p>${total ? `${S.pal.v.length} palais, ${total} lieux. ` : ""}Un palais est un trajet que tu connais par cœur. Écris un lieu par ligne, dans l'ordre du parcours. Un champion en a des dizaines : ajoute un palais par semaine.</p>
  <details class="box"><summary>Construire un bon palais</summary><ul><li>Prends un lieu vécu, chargé d'émotion : maison d'enfance, école, église, marché.</li><li>Marche-le vraiment, ou en pensée, toujours dans le même sens.</li><li>Choisis des lieux différents entre eux, espacés de quelques pas.</li><li>Récite-le à l'endroit, à l'envers, puis en partant du milieu.</li><li>Garde certains palais pour la compétition, d'autres pour la Bible. Ne les mélange pas.</li><li>Pour agrandir : choisis cinq petits lieux dans chaque pièce, toujours dans le sens des aiguilles d'une montre.</li></ul></details>
  ${S.pal.v.map((p) => `<div class="box st"><input type="text" id="n${esc(p.i)}" data-p="n:${esc(p.i)}" value="${esc(p.n)}" aria-label="Nom du palais" placeholder="Nom, par exemple : ma maison"><textarea id="l${esc(p.i)}" rows="7" data-p="l:${esc(p.i)}" aria-label="Lieux, un par ligne" placeholder="Portail&#10;Porte d'entrée&#10;Canapé">${esc(p.l)}</textarea><div class="r sp"><span class="m" id="c${esc(p.i)}">${lo(p).length} lieux</span><button class="b" data-a="pdel:${esc(p.i)}">Supprimer</button></div></div>`).join("")}<div><button class="b p" data-a="padd">Ajouter un palais</button></div></section>`;
}
function atV() {
  if (cc) return focusV();
  const mode = drillMode(),
    ready = peopled().length,
    blocked = (mode === "pa" || mode === "cx") && ready < 2;
  return `<div class="st" style="gap:40px"><div class="st"><h1>Atelier</h1><p>Tes outils de champion : des palais où ranger les images, et une image fixe pour chaque nombre et chaque carte.</p></div>
 ${palacesV()}
 <section class="st"><h2>Table 00–99</h2><p>Chaque chiffre a ses sons : 0 = s, z · 1 = t, d · 2 = n · 3 = m · 4 = r · 5 = l · 6 = ch, j · 7 = k, g dur · 8 = f, v · 9 = p, b. Les voyelles, les lettres muettes et les sons on, an, in ne comptent pas. Ainsi 14 = t + r = tour.</p>
 <p>Ensuite, donne à chaque nombre un personnage et son action. Quatre chiffres tiennent alors dans une seule scène : le personnage du premier nombre fait l'action du second. ${ready} sur 100 prêts.</p>
 ${
   fl
     ? drillV()
     : `<div class="seg">${Object.entries(DRILLS)
         .map(([k, d]) => `<button data-a="drill:${k}" aria-pressed="${k === mode}">${d.n}</button>`)
         .join(
           "",
         )}</div>${blocked ? '<p class="m">Remplis d\'abord au moins deux personnages avec leur action dans la table.</p>' : ""}<div class="r"><button class="b p" data-a="fs" ${blocked ? "disabled" : ""}>S'entraîner, ${DRILL_LENGTH} questions</button><button class="b" data-a="tt">${shT ? "Cacher la table" : "Voir et modifier la table"}</button></div>`
 }
 ${shT && !fl ? tableV() : ""}
 <details class="box"><summary>Les cartes avec la même table</summary><p>Pique = 1, cœur = 2, trèfle = 3, carreau = 4, puis la valeur ; le 10 compte 0. As de pique = 11, 7 de cœur = 27. Valets, dames et rois : pique 51 à 53, cœur 54 à 56, trèfle 57 à 59, carreau 60 à 62.</p></details></section>
 <section class="st"><h2>Concentration</h2><p>Trois minutes de compte à rebours de ${COUNT_FROM} à 1, avant de t'entraîner. Une chose à la fois, téléphone en silencieux.</p><div><button class="b p" data-a="ccgo">Commencer</button></div></section>
 <section class="st"><h2>Calcul rapide</h2><p>La méthode Trachtenberg multiplie sans tables, de droite à gauche. Elle n'augmente pas ta mémoire, mais elle t'habitue à manier vite les chiffres. Le « voisin » est le chiffre juste à droite.</p>${calcV()}</section></div>`;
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
  calgo(m) {
    cal = null;
    newCalc(+m);
    render();
    $("#calr").focus();
  },
  calok() {
    const v = $("#calr").value.replace(/\D/g, ""),
      right = cal.x * cal.m;
    if (!v) return;
    const ok = +v === right;
    cal.ok += +ok;
    cal.n++;
    cal.msg = ok ? "Juste." : `Non : ${cal.x} × ${cal.m} = ${right}.`;
    if (cal.n >= CALC_LENGTH) {
      cal.t = Date.now() - cal.t0;
      logPractice("cal", cal.ok, cal.n);
    } else newCalc(cal.m);
    render();
    $("#calr")?.focus();
  },
  calx() {
    cal = null;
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
  if (e.key === "Enter" && e.target.id === "calr") act.calok();
  else if (fl && !fl.o && e.key === " " && !/INPUT|TEXTAREA|BUTTON/.test(e.target.tagName)) {
    e.preventDefault();
    act.fo();
  }
});
