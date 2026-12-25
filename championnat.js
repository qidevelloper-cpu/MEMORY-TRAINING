/* Championnat : épreuves au format de compétition (5 minutes), avec le barème de l'IAM
   (International Association of Memory, règlement de novembre 2019). */
const LAST_NAMES =
  "Abiola Adeyemi Almeida Andersson Aoki Bakayoko Bamba Becker Benali Bianchi Boateng Bouchard Brandt Castillo Chen Costa Coulibaly Cruz Dahl Danso Diallo Diarra Dubois Eriksen Falk Fernandes Ferrari Fischer Fofana Fournier Garcia Gonzalez Haddad Hansen Hoffmann Horvat Ibrahim Ito Ivanov Jansen Jensen Johansson Kaboré Kamara Kang Keita Khan Kim Kobayashi Kone Kouassi Kowalski Kumar Lam Larsen Leclerc Lindberg Lopez Mahmoud Marino Martinez Mbeki Meyer Moreau Moretti Nakamura Ndiaye Nguyen Nielsen Novak Okafor Okoro Olsen Ortega Ouattara Park Patel Pereira Petrov Pham Ramos Reyes Ricci Rossi Sanchez Santos Sato Schmidt Sharma Silva Singh Suzuki Tanaka Tran Traoré Varga Vogel Wagner Wang Weber Wójcik Yamada Yilmaz Zhang".split(
    " ",
  );
const EVENTS = {
  who: "Un boulanger|Une reine|Un astronome|Un pêcheur|Une danseuse|Un village|Un robot|Une girafe|Un pirate|Une cheffe|Un horloger|Un éléphant|Une fanfare|Un facteur|Une plongeuse|Un sculpteur|Un roi|Une pilote|Un jardinier|Un magicien|Une juge|Un capitaine|Une abeille|Un peintre".split(
    "|",
  ),
  what: "invente la glace au sel|traverse le désert à vélo|découvre une île ronde|gagne une course de tortues|construit un pont de verre|ouvre un musée des chapeaux|perd sa couronne|dresse un dragon|plante mille baobabs|vole la Lune|repeint la gare|apprend le chinois en un jour|trouve un trésor sous un lit|marche sur un lac gelé|sauve une bibliothèque|remplace le maire|écrit un opéra pour chats|fait tomber une tour|attrape un nuage|vend du vent en bouteille".split(
    "|",
  ),
};
const speakDigits = "speechSynthesis" in self;
/* Une épreuve : row = éléments par ligne, rows = lignes proposées, mem et rec en secondes. */
const CH = {
  nb: {
    n: "Chiffres",
    u: "chiffres",
    row: 40,
    rows: [1, 2, 4, 6, 10, 15],
    mem: 300,
    rec: 900,
    tip: "Lignes de 40. Deux chiffres = une image, deux images par lieu : 10 lieux par ligne.",
    rule: "40 points par ligne juste, 20 avec une erreur, 0 au-delà.",
  },
  bi: {
    n: "Binaires",
    u: "chiffres binaires",
    row: 30,
    rows: [1, 2, 4, 8, 12, 20],
    mem: 300,
    rec: 900,
    tip: "Trois binaires = un chiffre (000=0, 001=1, 011=2, 111=3, 110=4, 100=5, 010=6, 101=7), puis deux chiffres = une image : 5 images par ligne.",
    rule: "30 points par ligne juste, 15 avec une erreur, 0 au-delà.",
  },
  mo: {
    n: "Mots",
    u: "mots",
    row: 20,
    rows: [1, 2, 3, 4, 5],
    mem: 300,
    rec: 900,
    tip: "Colonnes de 20. Deux mots par lieu, en les faisant agir l'un sur l'autre.",
    rule: "20 points par colonne juste, 10 avec une erreur, 0 au-delà. Une faute d'orthographe retire un point.",
  },
  da: {
    n: "Dates",
    u: "dates",
    row: 10,
    rows: [1, 2, 3, 4, 6, 8],
    mem: 300,
    rec: 900,
    tip: "Mets l'image des deux derniers chiffres dans la scène, puis celle du siècle. Pas besoin de palais.",
    rule: "1 point par année juste, un demi-point retiré par année fausse.",
  },
  no: {
    n: "Noms et visages",
    u: "personnes",
    row: 5,
    rows: [1, 2, 3, 4, 6],
    mem: 300,
    rec: 900,
    tip: "Trouve à qui la personne ressemble, le lieu où tu la verrais, puis accroche le nom à un trait du visage.",
    rule: "1 point par prénom juste et 1 par nom juste.",
  },
  ca: {
    n: "Cartes rapides",
    u: "cartes",
    row: 52,
    rows: [1],
    mem: 300,
    rec: 300,
    tip: "Un paquet, le plus vite possible. Deux cartes par lieu : 26 lieux.",
    rule: "On compte les cartes jusqu'à la première erreur. Le temps départage.",
  },
  im: {
    n: "Images",
    u: "images",
    row: 5,
    rows: [2, 4, 6, 10, 15],
    mem: 300,
    rec: 900,
    tip: "Lignes de 5. Une petite histoire par ligne suffit.",
    rule: "5 points par ligne juste, 1 point retiré par ligne fausse.",
  },
  pa: {
    n: "Chiffres dictés",
    u: "chiffres",
    row: 10,
    rows: [1, 2, 3, 4, 6, 10],
    mem: 0,
    rec: 300,
    tip: "Un chiffre par seconde, sans retour possible. C'est l'épreuve de concentration.",
    rule: "On compte les chiffres jusqu'à la première erreur.",
  },
};
const CK = Object.keys(CH);
const chName = (d) => (d.startsWith("c_") ? CH[d.slice(2)]?.n + " (5 min)" : "");
// Partie en cours : { k, n, it, ph: "cd" | "mem" | "rec" | "res", t0, ans, ... }
let C = null,
  chSet = null,
  chTimer = null;

function chItems(k, n) {
  if (k === "nb" || k === "pa") return range(n).map(() => rnd(10));
  if (k === "bi") return range(n).map(() => rnd(2));
  if (k === "mo") return drawWords(n);
  if (k === "ca") return shuf(range(52));
  if (k === "im") return drawPhotos("im", n, 0, PER_SHEET, sheetOrder("im").slice(0, 2), (i) => IMG[i]);
  if (k === "no") {
    const last = shuf(LAST_NAMES);
    return gen("ni", n).map((x) => ({ ...x, l: last.pop() }));
  }
  const years = shuf(range(1100)).slice(0, n),
    all = shuf(EVENTS.who.flatMap((w) => EVENTS.what.map((x) => `${w} ${x}`)));
  return years.map((y, i) => ({ y: 1000 + y, e: all[i] }));
}
function chStart(k, rows) {
  const d = CH[k],
    n = d.row * rows,
    it = chItems(k, n);
  C = {
    k,
    n,
    it,
    ph: "cd",
    t0: Date.now(),
    ans: Array(n).fill(null),
    last: Array(n).fill(null),
    cur: 0,
    pos: 0,
  };
  // Ordre de restitution : mélangé quand l'ordre de départ ne compte pas ou doit être retrouvé.
  C.ord = range(n);
  if (k === "da" || k === "no") C.ord = shuf(C.ord);
  if (k === "ca") C.ord.sort((a, b) => it[a] - it[b]);
  if (k === "im") C.ord = range(rows).flatMap((r) => shuf(range(5)).map((i) => r * 5 + i));
  const kind = { im: "im", no: "ni" }[k] || "nb";
  C.load = { k: kind, it: kind === "nb" ? [] : it };
  preload(C.load);
  chSet = null;
  chDraw();
  scrollTo(0, 0);
}
function chGo(ph) {
  if (ph === "rec") C.t = Math.min(CH[C.k].mem || 1e9, (Date.now() - C.t0) / 1000);
  if (ph === "mem" && (C.k === "im" || C.k === "mo" || C.k === "no"))
    markSeen({ k: C.k === "no" ? "ni" : C.k, it: C.it });
  if (ph === "res") chFinish();
  C.ph = ph;
  C.t0 = Date.now();
  C.said = -1;
  self.speechSynthesis?.cancel();
  chDraw();
  scrollTo(0, 0);
  if (ph === "rec") A.querySelector("textarea, input")?.focus({ preventScroll: true });
}
function chTick() {
  if (!C) return;
  const e = (Date.now() - C.t0) / 1000;
  if (C.ph === "cd") {
    const x = $(".cd");
    if (C.load.failed) {
      clearInterval(chTimer);
      C = null;
      A.innerHTML =
        '<div class="st"><h2>Les photos ne se chargent pas</h2><p>Vérifie ta connexion. Les autres épreuves se jouent sans photo.</p><div><button class="b p" data-a="chback">Retour</button></div></div>';
    } else if (e >= 3 && C.load.ready) chGo("mem");
    else if (x) x.textContent = e >= 3 ? "…" : 3 - Math.floor(e);
    return;
  }
  if (C.ph === "mem" && C.k === "pa") {
    const i = Math.floor(e);
    if (i >= C.n + 1) return chGo("rec");
    if (i !== C.said && i < C.n) {
      C.said = i;
      const x = $("#spk");
      if (x) x.textContent = C.quiet || !speakDigits ? C.it[i] : "•";
      if (!C.quiet && speakDigits) sayDigit(C.it[i]);
      $("#clk").textContent = `${i + 1} / ${C.n}`;
    }
    return;
  }
  const L = C.ph === "mem" ? CH[C.k].mem : CH[C.k].rec,
    r = Math.max(0, L - e),
    c = $("#clk");
  if (c) {
    c.textContent = Math.floor(Math.ceil(r) / 60) + ":" + pad(Math.ceil(r) % 60);
    $("#trk").style.width = (r / L) * 100 + "%";
  }
  if (r <= 0) chGo(C.ph === "mem" ? "rec" : "res");
}
function sayDigit(d) {
  try {
    const u = new SpeechSynthesisUtterance(String(d));
    u.lang = "fr-FR";
    u.rate = 1.3;
    speechSynthesis.speak(u);
  } catch {}
}
const chRows = () => range(C.n / CH[C.k].row);
const rowOf = (r) => range(CH[C.k].row).map((i) => r * CH[C.k].row + i);
const spaced = (a, k) =>
  a
    .join("")
    .match(k === "bi" ? /.{1,3}/g : /.{1,2}/g)
    .map((x) => `<span>${x}</span>`)
    .join("");
function chMemV() {
  const { k, it } = C;
  if (k === "nb" || k === "bi")
    return `<div class="lines">${chRows()
      .map(
        (r) =>
          `<div><small>${r + 1}</small><p class="${k === "bi" ? "bits" : ""}">${spaced(
            rowOf(r).map((i) => it[i]),
            k,
          )}</p></div>`,
      )
      .join("")}</div>`;
  if (k === "mo")
    return `<div class="cols">${chRows()
      .map(
        (r) =>
          `<ol start="${r * 20 + 1}">${rowOf(r)
            .map((i) => `<li>${esc(it[i])}</li>`)
            .join("")}</ol>`,
      )
      .join("")}</div>`;
  if (k === "da")
    return `<div class="dates">${it.map((x) => `<p><b>${x.y}</b> ${esc(x.e)}</p>`).join("")}</div>`;
  if (k === "no")
    return `<div class="items">${it.map((x) => `<div class="fa">${portrait(x.f)}${esc(x.p)}<br>${esc(x.l)}</div>`).join("")}</div>`;
  if (k === "im")
    return `<div class="rows">${chRows()
      .map(
        (r) =>
          `<div><small>${r + 1}</small>${rowOf(r)
            .map((i) => `<span class="im">${objet(it[i])}</span>`)
            .join("")}</div>`,
      )
      .join("")}</div>`;
  if (k === "ca") {
    const p = range(26);
    return `<div class="items on-ca step"><div class="g">${it
      .slice(C.pos * 2, C.pos * 2 + 2)
      .map(card)
      .join(
        "",
      )}</div></div><div class="r" style="justify-content:center"><button class="b" data-a="chprev" ${C.pos ? "" : "disabled"}>Précédent</button><span>${C.pos + 1} / ${p.length}</span><button class="b p" data-a="chnext">${C.pos < 25 ? "Suivant" : "Revoir du début"}</button></div>`;
  }
  return `<div class="cd" id="spk" aria-live="off"></div>${speakDigits ? `<div><button class="b" data-a="chquiet">${C.quiet ? "Avec la voix" : "Pas de son ? Afficher les chiffres"}</button></div>` : ""}`;
}
function chRecV() {
  const { k, it } = C,
    val = (a, i) => esc(a[i] ?? "");
  if (k === "nb" || k === "bi" || k === "pa") {
    const per = CH[k].row;
    return `<p class="m">Une ligne par rangée de ${per}. Mets un point ( . ) pour un chiffre oublié. Les espaces ne comptent pas.</p>${chRows()
      .map(
        (r) =>
          `<label class="line"><span>${r + 1}</span><textarea rows="${per > 10 ? 2 : 1}" inputmode="decimal" autocomplete="off" data-c="row:${r}" id="cr${r}">${esc(C.rows?.[r] || "")}</textarea><small id="cn${r}">${(C.rows?.[r] || "").replace(/[^\d.,]/g, "").length} / ${per}</small></label>`,
      )
      .join("")}`;
  }
  if (k === "mo")
    return `<div class="wl">${it.map((_, i) => `<label><span>${i + 1}</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-c="a:${i}" id="ca${i}" value="${val(C.ans, i)}" aria-label="Mot ${i + 1}"></label>`).join("")}</div>`;
  if (k === "da")
    return `<div class="dates">${C.ord.map((i) => `<label><input type="text" inputmode="numeric" maxlength="4" autocomplete="off" data-c="a:${i}" id="ca${i}" value="${val(C.ans, i)}" aria-label="Année"> ${esc(it[i].e)}</label>`).join("")}</div>`;
  if (k === "no")
    return `<div class="items">${C.ord.map((i) => `<div class="fa">${portrait(it[i].f)}<input type="text" autocomplete="off" spellcheck="false" data-c="a:${i}" id="ca${i}" value="${val(C.ans, i)}" placeholder="Prénom" aria-label="Prénom"><input type="text" autocomplete="off" spellcheck="false" data-c="l:${i}" id="cl${i}" value="${val(C.last, i)}" placeholder="Nom" aria-label="Nom"></div>`).join("")}</div>`;
  if (k === "im")
    return `<p class="m">Dans chaque ligne, touche les images dans l'ordre. Touche une image numérotée pour l'enlever.</p><div class="rows">${chRows()
      .map(
        (r) =>
          `<div><small>${r + 1}</small>${rowOf(r)
            .map((p) => {
              const i = C.ord[p],
                at = C.ans[i];
              return `<button class="im" data-a="chimg:${i}">${objet(it[i])}${at ? `<b>${at}</b>` : ""}</button>`;
            })
            .join("")}</div>`,
      )
      .join("")}</div>`;
  const used = new Set(C.ans.filter((x) => x !== null));
  return `<p class="m">Touche les cartes dans l'ordre.</p><div class="slots cas">${C.ans.map((a, i) => `<button data-a="chslot:${i}" aria-label="Place ${i + 1}"><span class="${a === null ? "em" : ""}${i === C.cur ? " cur" : ""}" ${a === null ? "" : 'style="display:block;border-radius:8px"'}>${a === null ? i + 1 : card(it[a])}</span></button>`).join("")}</div><h3>À placer</h3><div class="pool">${C.ord.map((i) => `<button data-a="chcard:${i}" class="${used.has(i) ? "used" : ""}">${card(it[i])}</button>`).join("")}</div>`;
}
/* Barème par ligne : plein, moitié avec une erreur, zéro au-delà.
   La dernière ligne commencée est comptée jusqu'au dernier élément donné. */
function rowScore(errors, len, full) {
  if (errors === 0) return len;
  return errors === 1 ? full / 2 : 0;
}
function chFinish() {
  const { k, it } = C,
    d = CH[k];
  C.bad = new Set();
  let score = 0;
  if (k === "nb" || k === "bi" || k === "mo") {
    if (k !== "mo")
      chRows().forEach((r) => {
        const given = (C.rows?.[r] || "").replace(/[^\d.,]/g, "");
        rowOf(r).forEach((p, i) => (C.ans[p] = given[i] ?? null));
      });
    const blank = (i) => C.ans[i] === null || String(C.ans[i]).trim() === "",
      lastGiven = C.ans.reduce((a, _, i) => (blank(i) ? a : i), -1);
    for (const r of chRows()) {
      const ids = rowOf(r).filter((i) => i <= lastGiven);
      let errors = 0,
        typos = 0;
      for (const i of rowOf(r)) {
        const ok = k === "mo" ? norm(C.ans[i]) === norm(it[i]) : String(C.ans[i]) === String(it[i]);
        if (ok) continue;
        C.bad.add(i);
        if (i > lastGiven) continue;
        const near =
          k === "mo" &&
          !blank(i) &&
          norm(it[i]).length > 4 &&
          !WS.has(norm(C.ans[i])) &&
          lev1(norm(C.ans[i]), norm(it[i]));
        near ? typos++ : errors++;
      }
      score += Math.max(0, rowScore(errors, ids.length, d.row) - typos);
    }
  } else if (k === "da") {
    it.forEach((x, i) => {
      if (C.ans[i] && +C.ans[i] === x.y) score++;
      else {
        C.bad.add(i);
        if (C.ans[i]) score -= 0.5;
      }
    });
    score = Math.max(0, Math.ceil(score));
  } else if (k === "no") {
    it.forEach((x, i) => {
      const a = norm(C.ans[i]) === norm(x.p),
        b = norm(C.last[i]) === norm(x.l);
      score += a + b;
      if (!a || !b) C.bad.add(i);
    });
  } else if (k === "im") {
    for (const r of chRows()) {
      const ids = rowOf(r),
        given = ids.filter((i) => C.ans[i]).length;
      const ok = ids.every((i, p) => C.ans[i] === p + 1);
      if (!ok) ids.filter((i, p) => C.ans[i] !== p + 1).forEach((i) => C.bad.add(i));
      score += ok ? 5 : given ? -1 : 0;
    }
    score = Math.max(0, score);
  } else {
    if (k === "pa") {
      const given = chRows()
        .map((r) => (C.rows?.[r] || "").replace(/[^\d.,]/g, "").padEnd(d.row, " "))
        .join("");
      it.forEach((_, i) => (C.ans[i] = given[i]));
    }
    const ok = (i) => (k === "pa" ? String(C.ans[i]) === String(it[i]) : C.ans[i] === i);
    while (score < C.n && ok(score)) score++;
    range(C.n).forEach((i) => ok(i) || C.bad.add(i));
  }
  C.s = score;
  C.best = Math.max(0, ...S.log.filter((e) => !e.x && e.d === "c_" + k).map((e) => e.s));
  logEntry({
    d: "c_" + k,
    s: score,
    n: k === "no" ? C.n * 2 : C.n,
    t: Math.round(Math.min(C.t, 9999) * 100) / 100,
    l: d.mem,
  });
}
function chResV() {
  const { k, it } = C,
    d = CH[k],
    max = k === "no" ? C.n * 2 : C.n;
  let cor;
  if (k === "nb" || k === "bi" || k === "pa")
    cor = `<div class="lines">${chRows()
      .map(
        (r) =>
          `<div><small>${r + 1}</small><p class="${k === "bi" ? "bits" : ""}">${rowOf(r)
            .map((i) => (C.bad.has(i) ? `<mark>${it[i]}</mark>` : it[i]))
            .join("")}</p></div>`,
      )
      .join("")}</div>`;
  else if (k === "da")
    cor = `<div class="dates">${it.map((x, i) => `<p>${C.bad.has(i) ? `<mark>${x.y}</mark>${C.ans[i] ? ` <s>${esc(C.ans[i])}</s>` : ""}` : `<b>${x.y}</b>`} ${esc(x.e)}</p>`).join("")}</div>`;
  else
    cor = `<div class="cor">${it.map((x, i) => `<div class="${C.bad.has(i) ? "ko" : ""}">${k === "mo" ? `<b>${i + 1}. ${esc(x)}</b>` : k === "ca" ? card(x) : k === "im" ? `<span class="im">${objet(x)}</span>` : `<span class="fa">${portrait(x.f)}${esc(x.p)} ${esc(x.l)}</span>`}${C.bad.has(i) && k === "mo" ? `<s>${esc(C.ans[i] || "vide")}</s>` : ""}</div>`).join("")}</div>`;
  return `<div class="stage"><div><h2>${d.n}, format compétition</h2><div class="big">${C.s}<span style="font-size:.45em"> / ${max} points</span></div>${d.mem ? `<p style="font-size:20px;font-weight:700">Mémorisé en ${Math.floor(C.t / 60)} min ${pad(Math.floor(C.t % 60))} s</p>` : ""}${C.s > C.best && C.best ? '<p style="color:var(--ok);font-weight:700">Nouveau record personnel</p>' : `<p>Ton record : ${Math.max(C.best, C.s)} points.</p>`}</div><p class="m">${d.rule}</p><div class="r"><button class="b p" data-a="chagain">Rejouer</button><button class="b" data-a="chback">Autres épreuves</button></div><h3>Correction</h3>${cor}</div>`;
}
function chDraw() {
  clearInterval(chTimer);
  $("#hero").hidden = true;
  $("#hd").hidden = C.ph !== "res";
  if (C.ph === "cd")
    A.innerHTML = `<div class="stage" style="text-align:center"><h2>${CH[C.k].n} : ${C.n} ${CH[C.k].u}</h2><div class="cd">3</div></div>`;
  else if (C.ph === "res") A.innerHTML = chResV();
  else {
    const m = C.ph === "mem";
    A.innerHTML = `<div class="stage"><div class="bar"><span id="clk"></span><span class="tr"><i id="trk"></i></span>${m && C.k === "pa" ? "" : `<button class="b p" data-a="${m ? "chdone" : "chsub"}">${m ? "J'ai mémorisé" : "Valider"}</button>`}<button class="b" data-a="chquit">Quitter</button></div><h2 style="font-size:20px">${m ? "Mémorise" : "Restitue"}</h2><div id="zone" class="stage">${m ? chMemV() : chRecV()}</div></div>`;
  }
  if (C.ph !== "res") {
    chTimer = setInterval(chTick, 100);
    chTick();
  }
}
function champV() {
  const rec = (k) => Math.max(0, ...S.log.filter((e) => !e.x && e.d === "c_" + k).map((e) => e.s));
  if (chSet) {
    const d = CH[chSet.k];
    return `<div class="st">${back("championnat", "Défis")}${pageHead("championnat", d.n, d.tip)}<div class="box"><b>Barème</b><p>${d.rule}</p></div>${d.rows.length > 1 ? `<div class="st" style="gap:8px"><h3>Quantité</h3><div class="seg">${d.rows.map((r) => `<button data-a="chrows:${r}" aria-pressed="${r === chSet.r}">${r * d.row}</button>`).join("")}</div><p class="m">Vise un peu plus que ce que tu tiens : en compétition, une ligne avec deux erreurs vaut zéro.</p></div>` : ""}<p>${d.mem ? `${d.mem / 60} minutes pour mémoriser, ${d.rec / 60} pour restituer.` : "Un chiffre par seconde, puis 5 minutes pour restituer."} ${rec(chSet.k) ? `Ton record : ${rec(chSet.k)} points.` : ""}</p><div><button class="b p" data-a="chgo" style="font-size:18px;min-height:54px">Commencer</button></div></div>`;
  }
  return `<div class="st" style="gap:44px">${pageHead("championnat", "Défis", "Comme en championnat. La précision compte autant que la vitesse.")}<section class="st"><h2>Mes cours en compétition</h2><div class="menu">${tile({ go: "#cours/si-defi", glyph: "+", t: "Soins infirmiers", d: "Cinq épreuves contre la montre et un tournoi." })}</div></section><section class="st"><h2>Les huit épreuves</h2><p>Cinq minutes, au barème de l'Association internationale de mémoire.</p><div class="menu">${CK.map((k) => tile({ go: "chset:" + k, glyph: GLYPHS[k], t: CH[k].n, d: rec(k) ? `Record : ${rec(k)} points` : "Jamais joué" })).join("")}</div></section><section class="st"><h2>Duel</h2><p>Un match rapide contre un adversaire simulé.</p><div><a class="b p big1" href="#duel">Aller au duel</a></div></section></div>`;
}
const GLYPHS = { nb: "123", bi: "010", mo: "Aa", da: "1960", no: "Aya", ca: "A♠", im: "▲●", pa: "♪ 7" };
/* Réglage de départ d'une épreuve : la dernière quantité jouée. */
function chPick(k) {
  const last = S.log.filter((e) => e.d === "c_" + k).pop(),
    r = last
      ? (k === "no" ? last.n / 2 : last.n) / CH[k].row
      : CH[k].rows[Math.min(1, CH[k].rows.length - 1)];
  return { k, r: CH[k].rows.includes(r) ? r : CH[k].rows[0] };
}
Object.assign(act, {
  chset(k) {
    chSet = chPick(k);
    goTo("championnat/" + k);
    render();
    scrollTo(0, 0);
  },
  chrows(r) {
    chSet.r = +r;
    render();
  },
  chgo: () => chStart(chSet.k, chSet.r),
  chagain: () => chStart(C.k, C.n / CH[C.k].row),
  chback() {
    C = chSet = null;
    goTo("championnat");
    render();
    scrollTo(0, 0);
  },
  chdone: () => chGo("rec"),
  chsub(_, b) {
    if (Date.now() - C.t0 < DOUBLE_TAP_MS) return;
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Valider pour de bon ?";
      return;
    }
    chGo("res");
  },
  chquit(_, b) {
    if (!b.dataset.c) {
      b.dataset.c = 1;
      b.textContent = "Vraiment quitter ?";
      return;
    }
    self.speechSynthesis?.cancel();
    clearInterval(chTimer);
    C = null;
    render();
  },
  chnext() {
    C.pos = (C.pos + 1) % 26;
    $("#zone").innerHTML = chMemV();
  },
  chprev() {
    if (C.pos) C.pos--;
    $("#zone").innerHTML = chMemV();
  },
  chquiet() {
    C.quiet = !C.quiet;
    self.speechSynthesis?.cancel();
    $("#zone").innerHTML = chMemV();
  },
  chimg(i) {
    i = +i;
    const row = range(5).map((p) => Math.floor(i / 5) * 5 + p),
      was = C.ans[i];
    if (was)
      row.forEach((x) => (C.ans[x] = C.ans[x] === was ? null : C.ans[x] > was ? C.ans[x] - 1 : C.ans[x]));
    else C.ans[i] = row.filter((x) => C.ans[x]).length + 1;
    $("#zone").innerHTML = chRecV();
  },
  chslot(i) {
    i = +i;
    if (C.cur === i) C.ans[i] = null;
    C.cur = i;
    $("#zone").innerHTML = chRecV();
  },
  chcard(i) {
    i = +i;
    const at = C.ans.indexOf(i);
    if (at >= 0) {
      C.ans[at] = null;
      C.cur = at;
    } else if (C.cur >= 0) {
      C.ans[C.cur] = i;
      const next = C.ans.indexOf(null, C.cur);
      C.cur = next < 0 ? C.ans.indexOf(null) : next;
    }
    $("#zone").innerHTML = chRecV();
  },
});
document.addEventListener("input", (e) => {
  const x = e.target.dataset.c;
  if (!x || !C) return;
  const [f, i] = x.split(":");
  if (f === "a") C.ans[+i] = e.target.value;
  else if (f === "l") C.last[+i] = e.target.value;
  else if (f === "row") {
    C.rows = { ...(C.rows || {}), [i]: e.target.value };
    $("#cn" + i).textContent = `${e.target.value.replace(/[^\d.,]/g, "").length} / ${CH[C.k].row}`;
  }
});
document.addEventListener("keydown", (e) => {
  if (!C || C.ph === "res") return;
  if (C.ph === "mem" && C.k === "ca") {
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      act.chnext();
    } else if (e.key === "ArrowLeft") act.chprev();
  } else if (C.ph === "rec" && e.key === "Enter" && e.target.dataset.c) {
    e.preventDefault();
    const l = [...A.querySelectorAll("[data-c]")];
    l[l.indexOf(e.target) + 1]?.focus();
  }
});
