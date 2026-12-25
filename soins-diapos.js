/* Soins infirmiers : lecteur des diapos du cours.
   Les diapos appartiennent à l'enseignant : elles ne sont jamais dans le dépôt, qui est public.
   Dans l'artifact privé, les paquets sont publiés à côté de la page. Dans l'appli installée, l'élève importe ses fichiers :
   ils restent dans le téléphone. Les deux sont produits par tools/diapos.py. */
const SLIDES_PER_PACK = 20, // même valeur que PAR_PAQUET dans tools/diapos.py
  SLIDES_CACHE = "palais-diapos", // gardé par sw.js lors des mises à jour
  SLIDE_TIMEOUT_MS = 30000;
// Diapo ouverte : { c: cours, n: numéro, src, error, from: page de départ }
let SL = null,
  slideMessage = "";
const slidePacks = {}; // les paquets déjà lus pendant cette visite
const packUrl = (course, k) => `diapos/${course}-${k}.json`;
const isPack = (x) =>
  Array.isArray(x) && x.length && x.every((s) => typeof s === "string" && /^[A-Za-z0-9+/=]+$/.test(s));

/* Cherche d'abord dans le téléphone, puis à côté de la page. */
async function readPack(url) {
  try {
    const kept = await (await caches.open(SLIDES_CACHE)).match(url);
    if (kept) return kept.json();
  } catch (e) {
    console.warn("Diapos du téléphone illisibles", e); // pas de mémoire de fichiers ici : on essaie le réseau
  }
  const stop = new AbortController(),
    timer = setTimeout(() => stop.abort(), SLIDE_TIMEOUT_MS);
  try {
    const r = await fetch(url, { signal: stop.signal });
    if (r.status === 404) throw new Error("absent");
    if (!r.ok) throw new Error(`${url} : ${r.status}`);
    return await r.json();
  } finally {
    clearTimeout(timer);
  }
}
function slidePack(course, k) {
  const url = packUrl(course, k);
  if (!slidePacks[url])
    slidePacks[url] = readPack(url).then(
      (x) => (isPack(x) ? x : Promise.reject(new Error("format"))),
      (e) => {
        delete slidePacks[url];
        throw e;
      },
    );
  return slidePacks[url];
}
async function showSlide(n) {
  const c = findCourse(SL.c);
  SL = { ...SL, n: Math.min(c.slides, Math.max(1, n)), src: "", error: "" };
  const asked = SL,
    k = Math.floor((SL.n - 1) / SLIDES_PER_PACK) + 1;
  render();
  try {
    const pack = await slidePack(SL.c, k);
    asked.src = "data:image/webp;base64," + pack[(asked.n - 1) % SLIDES_PER_PACK];
  } catch (e) {
    console.warn("Diapo non chargée", e);
    asked.error = e.message === "absent" ? "absent" : "reseau";
  }
  if (SL !== asked) return; // l'élève est déjà passé à une autre diapo
  render();
  if (asked.n % SLIDES_PER_PACK === 0 && asked.n < c.slides) slidePack(asked.c, k + 1).catch(() => {}); // avance : un échec se verra à la diapo suivante
}

/* ---------- pages ---------- */
/* Adresse « si-diapos-os » ouverte directement : on commence à la première diapo. */
function slidesV(course) {
  const c = findCourse(course);
  if (!c) return nurseHomeV();
  if (SL?.c !== course) {
    SL = { c: course, n: 1, src: "", error: "", from: "si-" + course };
    setTimeout(() => SL && showSlide(SL.n));
  }
  const body = SL.src
    ? `<img class="slide" src="${SL.src}" alt="Diapo ${SL.n} du cours « ${c.t} »">`
    : SL.error === "absent"
      ? `<div class="box st"><h2>Diapos pas encore dans ce téléphone</h2>${importV()}</div>`
      : SL.error
        ? '<div class="box st"><h2>La diapo ne se charge pas</h2><p>Vérifie ta connexion, puis réessaie.</p><div><button class="b p" data-a="slgo:0">Réessayer</button></div></div>'
        : '<div class="slide wait"><p>Chargement de la diapo…</p></div>';
  const x = allSheets.find((y) => y.c === c && [y.f.p, y.f.x].some((r) => r && SL.n >= r[0] && SL.n <= r[1]));
  return `<div class="st">${back("cours/" + SL.from, "Retour")}<h1>${c.t}</h1><p class="m">Diapo ${SL.n} sur ${c.slides}</p>${body}
  <div class="r slnav"><button class="b" data-a="slgo:-1" ${SL.n === 1 ? "disabled" : ""}>← Avant</button><button class="b p" data-a="slgo:1" ${SL.n === c.slides ? "disabled" : ""}>Suivante →</button></div>
  <label class="st" style="gap:6px"><b>Aller à la diapo</b><input type="range" id="slrange" min="1" max="${c.slides}" value="${SL.n}"></label>
  ${x ? `<div><a class="b" href="#cours/si-${x.key}">Fiche : ${x.f.t}</a></div>` : ""}<p class="m">Cours de M. Kouakou Alexis, INFAS de Daloa. Pour ton usage personnel.</p></div>`;
}
const importV = () =>
  `<p>Choisis les fichiers « diapos-….json » que tu as reçus. Tu peux les prendre tous ensemble. Ils restent dans ton téléphone.</p><div><label class="b p filepick">Choisir mes fichiers<input type="file" id="slfile" accept=".json,application/json" multiple></label></div><p class="m" id="slmsg" role="status">${esc(slideMessage)}</p>`;
function slidesHomeV() {
  const total = SOINS.reduce((a, c) => a + c.slides, 0);
  return `<section class="st"><h2>Mes diapos</h2><p>${fmt(total)} diapos, cours par cours.</p><div class="r">${SOINS.map((c) => `<a class="b" href="#cours/si-diapos-${c.id}">${c.t}</a>`).join("")}</div>${INSTALLABLE ? `<details><summary>Ajouter les diapos dans ce téléphone</summary>${importV()}</details>` : ""}</section>`;
}
/* Un fichier reçu : { diapos: "os", paquets: [[image, …], …] }. Rien n'est gardé s'il est abîmé. */
async function importSlides(file) {
  const x = JSON.parse(await file.text()),
    c = findCourse(x.diapos);
  if (!c || !Array.isArray(x.paquets) || !x.paquets.every(isPack) || x.paquets.flat().length !== c.slides)
    throw new Error("format");
  const store = await caches.open(SLIDES_CACHE);
  for (const [i, pack] of x.paquets.entries()) {
    const url = packUrl(c.id, i + 1);
    await store.put(
      url,
      new Response(JSON.stringify(pack), { headers: { "Content-Type": "application/json" } }),
    );
    delete slidePacks[url];
  }
  return c.t;
}
async function importFiles(files) {
  const done = [],
    bad = [],
    say = (t) => {
      slideMessage = t;
      document.querySelectorAll("#slmsg").forEach((e) => (e.textContent = t));
    };
  for (const f of files) {
    say(`Je range « ${f.name} »…`);
    try {
      done.push(await importSlides(f));
    } catch (e) {
      console.warn("Fichier de diapos refusé", f.name, e);
      bad.push(e.name === "QuotaExceededError" ? `${f.name} (plus de place)` : f.name);
    }
  }
  say(
    [
      done.length && `Diapos ajoutées : ${done.join(", ")}.`,
      bad.length && `Fichier refusé : ${bad.join(", ")}.`,
    ]
      .filter(Boolean)
      .join(" "),
  );
  if (done.length && SL?.error) showSlide(SL.n);
}
Object.assign(act, {
  slopen(id) {
    const [course, sheet, n] = id.split(".");
    SL = { c: course, n: +n, src: "", error: "", from: `si-${course}.${sheet}` };
    goTo("cours/si-diapos-" + course);
    showSlide(+n);
    scrollTo(0, 0);
  },
  slgo(step) {
    showSlide(SL.n + +step);
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id === "slrange") showSlide(+e.target.value);
  if (e.target.id === "slfile" && e.target.files.length) importFiles([...e.target.files]);
});
document.addEventListener("keydown", (e) => {
  if (SL && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) && /^Arrow(Left|Right)$/.test(e.key))
    showSlide(SL.n + (e.key === "ArrowRight" ? 1 : -1));
});
