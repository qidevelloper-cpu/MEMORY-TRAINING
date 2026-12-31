/* L'adresse github.io est partagée avec les autres sites du compte : ne toucher qu'aux caches « palais- ». */
/* Service worker : garde l'appli sur le téléphone. Les deux empreintes sont écrites par tools/version.py. */
const PAGES = "palais-pages-8992b79f1a";
const DONNEES = "palais-donnees-5f2343ed3f";
const FICHIERS = ["accueil-epreuves.js", "app.js", "atelier.js", "championnat.js", "chiffres.js", "cours-francais-avance.js", "cours-francais-conjugaison.js", "cours-francais-grammaire.js", "cours-francais-orthographe.js", "cours-memoire.js", "cours-pratique.js", "cours-soins-articulations.js", "cours-soins-digestif.js", "cours-soins-muscles.js", "cours-soins-nerfs.js", "cours-soins-os.js", "cours-trachtenberg.js", "cours.js", "culture-donnees1.js", "culture-donnees2.js", "culture-donnees3.js", "culture-donnees4.js", "culture-donnees5.js", "culture.js", "demarrage.js", "donnees-bible.js", "donnees.js", "fiches-defis.js", "fiches-lecture.js", "fiches-page.js", "fiches-programme.js", "figures-cours.js", "figures-defis.js", "figures-donnees.js", "figures-donnees2.js", "figures-programme.js", "figures.js", "francais-banques.js", "francais-epreuves.js", "francais-expert.js", "francais-objectif.js", "francais-outils.js", "francais-programme.js", "francais.js", "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone-pleine-512.png", "index.html", "installation.js", "longue-duree.js", "manifest.json", "melanges.js", "memoriser.js", "mythologie-donnees1.js", "mythologie-donnees2.js", "mythologie-donnees3.js", "mythologie.js", "pays-chiffres.js", "pays-cours.js", "pays-defis.js", "pays-donnees.js", "pays-programme.js", "pays.js", "polices/caveat-brush.woff2", "polices/poppins-500.woff2", "polices/poppins-700.woff2", "polices/poppins-800.woff2", "programme.js", "siecles.js", "soins-chirurgie-index.js", "soins-cours-index.js", "soins-cours.js", "soins-defis.js", "soins-diapos.js", "soins-infas-index.js", "soins-infas.js", "soins-programmes.js", "soins-questions.js", "soins-schemas.js", "soins.js", "style.css", "turbo.js"];
self.addEventListener("install", (e) => {
  // Tous les fichiers d'une version arrivent ensemble : jamais un mélange d'ancien et de nouveau.
  e.waitUntil(
    caches.open(PAGES).then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" })))),
  );
});
self.addEventListener("message", (e) => {
  if (e.data === "prendre-la-main") self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  const garder = [PAGES, DONNEES, "palais-diapos"]; // les diapos importées par l'élève ne se retéléchargent pas
  e.waitUntil(
    caches
      .keys()
      .then((noms) =>
        Promise.all(
          noms.filter((n) => /^palais-/.test(n) && !garder.includes(n)).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});
async function lourd(requete) {
  const c = await caches.open(DONNEES),
    deja = await c.match(requete, { ignoreSearch: true });
  if (deja) return deja;
  const r = await fetch(requete);
  if (r.ok) await c.put(requete, r.clone()).catch(() => {}); // mémoire pleine : l'appli marche quand même
  return r;
}
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (/\.webp$|\/bible\//.test(u.pathname)) return e.respondWith(lourd(e.request));
  e.respondWith(
    caches
      .open(PAGES)
      .then((c) => c.match(e.request.mode === "navigate" ? "index.html" : e.request, { ignoreSearch: true }))
      .then((r) => r || fetch(e.request)),
  );
});
