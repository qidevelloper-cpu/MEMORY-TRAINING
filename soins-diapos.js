/* Soins infirmiers : les diapos du cours, dans chaque fiche et dans un lecteur par cours.
   Les diapos appartiennent à l'enseignant et le dépôt est public : elles n'y sont que chiffrées (dossier coffre/).
   Artifact privé : paquets lisibles à côté de la page (diapos/). Appli installée : coffre/, ouvert avec le code de Daniel.
   Le code n'est jamais dans le dépôt ; il est dans l'artifact (diapos/code.json). Tout est produit par tools/diapos.py. */
const SLIDES_PER_PACK = 20, // même valeur que PAR_PAQUET dans tools/diapos.py
  VAULT_SALT = "palais-diapos", // mêmes valeurs que SEL et TOURS dans tools/diapos.py
  VAULT_ROUNDS = 100000,
  VAULT_IV = 12, // octets au début de chaque fichier chiffré
  SLIDES_CACHE = "palais-diapos", // gardé par sw.js lors des mises à jour
  CODE_KEY = "palais-diapos-code",
  COURSE_CODE_KEY = "palais-cours-code",
  SLIDE_TIMEOUT_MS = 60000;
// Diapo montrée : { c: cours, list: numéros à parcourir, i: rang, src, error, from: page de départ, sheet: fiche }
let SL = null,
  codeMessage = "",
  phoneCode = ""; // code lu dans l'artifact, pour le donner au téléphone
const slidePacks = {}; // paquets déjà ouverts pendant cette visite : adresses d'images
/* Un cours à diapos, ou les pages d'un cours en PDF (PAGE_BOOKS, fait par tools/medecine.py). */
const slideCourse = (id) => findCourse(id) || PAGE_BOOKS.find((b) => b.id === id),
  slideWord = (c) => (c.by ? "Page" : "Diapo");
const packCount = (c) => Math.ceil(c.slides / SLIDES_PER_PACK);

/* ---------- code du téléphone ---------- */
const cleanCode = (t) => t.toUpperCase().replace(/[^A-Z0-9]/g, "");
/* Les cours en PDF (« cme », « cmp ») ont leur propre code, qui commence par COURS. */
const isCoursePack = (id = "") => id.startsWith("cm"),
  codeKey = (id) => (isCoursePack(id) ? COURSE_CODE_KEY : CODE_KEY);
function savedCode(id) {
  try {
    return localStorage.getItem(codeKey(id)) || "";
  } catch {
    return ""; // stockage bloqué : le code sera redemandé
  }
}
let vaultKeys = {}; // promesse de chaque clé, calculée une seule fois
function openVaultKey(id) {
  const bytes = (t) => new TextEncoder().encode(t);
  return (vaultKeys[codeKey(id)] ??= crypto.subtle
    .importKey("raw", bytes(savedCode(id)), "PBKDF2", false, ["deriveKey"])
    .then((k) =>
      crypto.subtle.deriveKey(
        { name: "PBKDF2", hash: "SHA-256", salt: bytes(VAULT_SALT), iterations: VAULT_ROUNDS },
        k,
        { name: "AES-GCM", length: 256 },
        false,
        ["decrypt"],
      ),
    ));
}

/* ---------- lecture des paquets ---------- */
const slideCache = async () => {
  try {
    return await caches.open(SLIDES_CACHE);
  } catch {
    return null; // pas de mémoire de fichiers ici (artifact) : on lit le réseau
  }
};
async function fetchSlides(url) {
  const stop = new AbortController(),
    timer = setTimeout(() => stop.abort(), SLIDE_TIMEOUT_MS);
  try {
    const r = await fetch(url, { signal: stop.signal });
    if (!r.ok) throw new Error(`${url} : ${r.status}`);
    return new Response(await r.arrayBuffer()); // le délai couvre tout le téléchargement
  } finally {
    clearTimeout(timer);
  }
}
/* Fichier du coffre, gardé tel quel (chiffré) dans le téléphone dès la première lecture. */
async function vaultFile(course, k) {
  const url = `coffre/${course}-${k}.bin`,
    store = await slideCache(),
    kept = await store?.match(url);
  if (kept) return kept.arrayBuffer();
  const r = await fetchSlides(url);
  await store?.put(url, r.clone()).catch((e) => console.warn("Diapos non gardées", e)); // mémoire pleine : on lit quand même
  return r.arrayBuffer();
}
/* Contenu ouvert : nombre d'images, taille de chacune (entiers de 4 octets), puis les images. */
async function openVault(course, k) {
  if (!savedCode(course)) throw new Error("code");
  const file = await vaultFile(course, k),
    key = await openVaultKey(course),
    clear = await crypto.subtle
      .decrypt({ name: "AES-GCM", iv: file.slice(0, VAULT_IV) }, key, file.slice(VAULT_IV))
      .catch(() => Promise.reject(new Error("mauvais code"))),
    view = new DataView(clear),
    n = view.getUint32(0);
  let at = 4 + 4 * n;
  return range(n).map((i) => {
    const size = view.getUint32(4 + 4 * i),
      blob = new Blob([clear.slice(at, at + size)], { type: "image/webp" });
    at += size;
    return URL.createObjectURL(blob);
  });
}
async function readPack(course, k) {
  if (INSTALLABLE) return openVault(course, k);
  const list = await (await fetchSlides(`diapos/${course}-${k}.json`)).json();
  if (!Array.isArray(list) || !list.every((s) => /^[A-Za-z0-9+/=]+$/.test(s))) throw new Error("format");
  return list.map((s) => "data:image/webp;base64," + s);
}
function slidePack(course, k) {
  const id = `${course}-${k}`;
  if (!slidePacks[id])
    slidePacks[id] = readPack(course, k).catch((e) => {
      delete slidePacks[id];
      throw e;
    });
  return slidePacks[id];
}
const packOf = (n) => Math.floor((n - 1) / SLIDES_PER_PACK) + 1;
async function showSlide(i) {
  SL = { ...SL, i: Math.min(SL.list.length - 1, Math.max(0, i)), src: "", error: "" };
  const asked = SL,
    n = asked.list[asked.i];
  drawSlide();
  try {
    asked.src = (await slidePack(asked.c, packOf(n)))[(n - 1) % SLIDES_PER_PACK];
  } catch (e) {
    console.warn("Diapo non chargée", e);
    asked.error = e.message;
  }
  if (SL !== asked) return; // l'élève est déjà passé à une autre diapo
  drawSlide();
  const next = asked.list[asked.i + 1];
  if (asked.src && next) slidePack(asked.c, packOf(next)).catch(() => {}); // avance : un échec se verra à la diapo suivante
}

/* ---------- affichage ---------- */
/* Seul le cadre change : la page ne bouge pas quand on passe à la diapo suivante. */
function drawSlide() {
  if ($("#slbox")) $("#slbox").innerHTML = slideBoxV();
}
/* Prépare le cadre d'une page (une fiche ou un cours entier) ; la première diapo se charge aussitôt après. */
function slideFrame(id, o) {
  if (SL?.id !== id) {
    SL = { id, i: 0, src: "", error: "", ...o };
    setTimeout(() => SL?.id === id && showSlide(SL.i));
  }
  return `<div id="slbox" class="st">${slideBoxV()}</div>`;
}
function slideBoxV() {
  const { c, list, i, src, error } = SL,
    course = slideCourse(c),
    word = slideWord(course),
    n = list[i],
    body = src
      ? `<button class="zoom ${SL.big ? "big" : ""}" data-a="slzoom" aria-label="${SL.big ? "Réduire" : "Agrandir"} la ${word.toLowerCase()}"><img class="slide" src="${src}" alt="${word} ${n} du cours « ${course.t} »"></button>`
      : error === "code" || error === "mauvais code"
        ? codeV(error, c)
        : error
          ? '<div class="box st"><h3>La diapo ne se charge pas</h3><p>Vérifie ta connexion, puis réessaie.</p><div><button class="b p" data-a="slgo:0">Réessayer</button></div></div>'
          : '<div class="slide wait"><p>Chargement de la diapo…</p></div>';
  return `${body}<div class="r slnav"><button class="b" data-a="slgo:-1" ${i ? "" : "disabled"}>← Avant</button><button class="b p" data-a="slgo:1" ${i === list.length - 1 ? "disabled" : ""}>Suivante →</button></div><p class="m">${word} ${n} du cours, ${i + 1} sur ${list.length}. Touche l'image pour ${SL.big ? "la réduire" : "l'agrandir"}.</p>`;
}
const codeV = (error, id) =>
  `<div class="box st"><h3>Ouvre tes cours</h3><p>Écris ton code une seule fois. ${isCoursePack(id) ? "C'est celui qui commence par COURS : Claude te l'a donné dans votre conversation." : "Il est dans ton appli sur Claude : « Soins infirmiers », puis « Mes diapos »."}</p><label class="free">Mon code<input type="text" id="slcode" autocomplete="off" autocapitalize="characters" spellcheck="false"></label><div><button class="b p" data-a="slcode">Ouvrir</button></div><p class="m" role="status">${error === "mauvais code" ? "Ce code n'ouvre pas tes cours. Vérifie-le." : codeMessage}</p></div>`;
/* Les diapos d'une fiche, dans la fiche. */
function sheetSlides(x) {
  const list = [x.f.p, x.f.x].filter(Boolean).flatMap(([a, b]) => range(b - a + 1).map((i) => a + i));
  return `<section class="st"><h2>Les diapos du cours</h2>${slideFrame(x.key, { c: x.c.id, list })}</section>`;
}
/* Le cours entier : #cours/si-diapos-os ; ouvert à une page : #cours/si-diapos-cmp.47. */
function slidesV(s) {
  const [id, page] = s.split("."),
    c = slideCourse(id);
  if (!c) return nurseHomeV();
  const first = Math.min(c.slides, Math.max(1, +page || 1)) - 1,
    frame = slideFrame("diapos-" + s, { c: id, list: range(c.slides).map((i) => i + 1), i: first });
  return `<div class="st">${c.by ? back(`cours/mf-${c.deck}`, "Mes fiches") : back("cours/si-" + id, c.t)}<h1>${c.t}</h1>${frame}
  <label class="st" style="gap:6px"><b>Aller plus loin dans le cours</b><input type="range" id="slrange" min="1" max="${c.slides}" value="${SL.i + 1}"></label><p class="m">${c.by || "Cours de M. Kouakou Alexis, INFAS de Daloa."} Pour ton usage personnel.</p></div>`;
}
function slidesHomeV() {
  const total = SOINS.reduce((a, c) => a + c.slides, 0);
  if (!INSTALLABLE && !phoneCode) loadPhoneCode();
  return `<section class="st"><h2>Mes diapos</h2><p>${fmt(total)} diapos. Elles sont aussi dans chaque fiche.</p><div class="r">${SOINS.map((c) => `<a class="b" href="#cours/si-diapos-${c.id}">${c.t}</a>`).join("")}</div><div id="slphone">${phoneV()}</div></section>`;
}
/* Dans l'artifact : lien qui ouvre l'appli installée avec les diapos. */
const phoneV = () =>
  phoneCode
    ? `<div class="box st"><h3>Sur ton téléphone</h3><p>Touche ce lien une fois depuis ton téléphone. Les diapos et les fiches s'ouvriront ensuite toutes seules.</p><div><a class="b p" href="${INSTALL_URL}#cours/si-code-${phoneCode}" target="_blank" rel="noopener">Ouvrir mes diapos</a></div><p class="m">Ou écris ce code : <b>${phoneCode.match(/.{1,4}/g).join(" ")}</b>. Garde-le pour toi.</p></div>`
    : "";
async function loadPhoneCode() {
  try {
    phoneCode = cleanCode((await (await fetchSlides("diapos/code.json")).json())[0]);
    if ($("#slphone")) $("#slphone").innerHTML = phoneV();
  } catch (e) {
    console.warn("Code du téléphone indisponible", e); // copie sans diapos : rien à proposer
  }
}
/* Garde le code, puis essaie d'ouvrir la première diapo. */
async function useCode(text) {
  const code = cleanCode(text);
  if (!code) return;
  try {
    localStorage.setItem(code.startsWith("COURS") ? COURSE_CODE_KEY : CODE_KEY, code);
  } catch (e) {
    console.warn("Code non gardé", e);
    codeMessage = "Ton téléphone n'enregistre plus rien. Libère de la place.";
  }
  vaultKeys = {};
}
/* Lien reçu : #cours/si-code-XXXX. Le code quitte aussitôt l'adresse. */
function routeCode(s) {
  if (!INSTALLABLE || !s.startsWith("si-code-")) return;
  useCode(s.slice(8));
  history.replaceState(
    null,
    "",
    cleanCode(s.slice(8)).startsWith("COURS") ? "#cours/mf-cme" : "#cours/si-diapos-os",
  );
}
Object.assign(act, {
  slgo(step) {
    showSlide(SL.i + +step);
  },
  slzoom() {
    SL.big = !SL.big;
    drawSlide();
  },
  slcode() {
    useCode($("#slcode").value);
    if ($("#slbox")) showSlide(SL.i);
    else retryDeck();
  },
});
document.addEventListener("change", (e) => {
  if (e.target.id === "slrange") showSlide(+e.target.value - 1);
});
document.addEventListener("keydown", (e) => {
  if (e.target.id === "slcode" && e.key === "Enter") act.slcode();
  else if (
    SL &&
    $("#slbox") &&
    !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) &&
    /^Arrow(Left|Right)$/.test(e.key)
  )
    showSlide(SL.i + (e.key === "ArrowRight" ? 1 : -1));
});
