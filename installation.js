/* Version installable (GitHub Pages) : écran d'accueil du téléphone, hors connexion, mises à jour.
   Dans l'artifact claude.ai, rien de tout cela ne s'active. */
const INSTALLABLE = location.hostname.endsWith(".github.io") || /[?&]sw\b/.test(location.search);
const INSTALL_URL = "https://qidevelloper-cpu.github.io/MEMORY-TRAINING/";
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isApple = /iPhone|iPad|iPod/.test(navigator.userAgent);
let installPrompt = null, // proposition d'Android, gardée jusqu'à l'appui sur « Installer »
  waiting = null, // nouvelle version prête
  offline = ""; // état du téléchargement complet
/* Télécharge un fichier ; en 4G, une coupure passagère mérite un nouvel essai après une courte pause. */
async function fetchPatiently(file, tries = 4) {
  try {
    const r = await fetch(file);
    if (!r.ok) throw new Error(`${file} : ${r.status}`);
    await r.blob();
  } catch (e) {
    if (tries <= 1) throw e;
    await new Promise((ok) => setTimeout(ok, 1500));
    return fetchPatiently(file, tries - 1);
  }
}
/* Encart de l'accueil, tant que l'appli n'est pas installée. */
function installV() {
  if (!INSTALLABLE || standalone() || S.pref.v.noinstall) return "";
  const how = isApple
    ? "Dans Safari, touche le bouton Partager, puis « Sur l'écran d'accueil »."
    : installPrompt
      ? "Elle s'ouvrira comme une vraie application, même sans connexion."
      : "Dans Chrome, ouvre le menu ⋮, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».";
  return `<section class="banner"><h2>Installe l'appli sur ton téléphone</h2><p>${how}</p><div class="r">${installPrompt ? '<button class="b y" data-a="install">Installer</button>' : ""}<button class="b" data-a="noinstall">Plus tard</button></div></section>`;
}
/* Rubrique Progrès : tout garder pour les endroits sans réseau. */
function offlineV() {
  if (!INSTALLABLE)
    return `<section class="st"><h2>Sur ton téléphone</h2><p>Ouvre ce lien sur ton téléphone pour installer l'appli et t'entraîner sans connexion. Là-bas, la progression reste sur le téléphone : copie-la d'abord avec le bouton ci-dessus, puis réunis-la dans l'appli installée.</p><div><a class="b" href="${INSTALL_URL}" target="_blank" rel="noopener">Ouvrir la page d'installation</a></div></section>`;
  return `<section class="st"><h2>Sans connexion</h2><p>Les pages marchent déjà hors connexion. Les photos et les livres de la Bible se gardent dès que tu les ouvres. Pour tout avoir d'un coup, télécharge les ${16 + (savedCode() ? 26 : 0) + (savedCode("cme") ? 15 : 0)} Mo${savedCode() || savedCode("cme") ? ", cours compris" : ""}, de préférence en Wi-Fi.</p><div><button class="b" data-a="offline" ${offline ? "disabled" : ""}>Tout garder sur ce téléphone</button></div><p class="m" id="offmsg" role="status">${offline}</p></section>`;
}
function showUpdate(worker) {
  waiting = worker;
  if ($("#maj")) return;
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div class="toast" id="maj" role="status"><span>Une nouvelle version est prête.</span><button class="b y" data-a="update">Mettre à jour</button></div>',
  );
}
async function startWorker() {
  if (!INSTALLABLE || !("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.register("sw.js");
    if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const next = reg.installing;
      next?.addEventListener("statechange", () => {
        if (next.state === "installed" && navigator.serviceWorker.controller) showUpdate(next);
      });
    });
    navigator.serviceWorker.addEventListener("controllerchange", () => waiting && location.reload());
    // Demande au téléphone de ne pas effacer la progression quand la mémoire manque.
    await navigator.storage?.persist?.();
  } catch (e) {
    console.warn("Mode hors connexion indisponible", e);
  }
}
addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installPrompt = e;
  if (view() === "seance" && !g && !setup) render();
});
Object.assign(act, {
  async install() {
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    render();
  },
  noinstall() {
    save("pref", { ...S.pref.v, noinstall: 1 });
    render();
  },
  update() {
    waiting?.postMessage("prendre-la-main");
  },
  async offline() {
    const files = [
        ...range(Math.ceil(IMG.length / PER_SHEET)).map((i) => `objets-${i + 1}.webp`),
        ...range(FACE_SHEETS).map((i) => `portraits-${i + 1}.webp`),
        ...[...new Set(BIBLE.map((b) => b[1]))].map((n) => `bible/pack-${n}.json`),
      ],
      // Les diapos aussi, si le code a été donné ; elles restent chiffrées dans le téléphone.
      packs = [...SOINS, ...PAGE_BOOKS]
        .filter((c) => savedCode(c.id))
        .flatMap((c) => range(packCount(c)).map((i) => [c.id, i + 1])),
      decks = [...INFAS_DECKS, ...COURSE_DECKS].filter((d) => savedCode(d.id)),
      total = files.length + packs.length + decks.length;
    const say = (t) => {
      offline = t;
      if ($("#offmsg")) $("#offmsg").textContent = t;
    };
    let done = 0;
    try {
      for (const f of files) {
        say(`Téléchargement : ${done} sur ${total}`);
        await fetchPatiently(f);
        done++;
      }
      for (const [course, k] of packs) {
        say(`Téléchargement : ${done} sur ${total}`);
        await vaultFile(course, k);
        done++;
      }
      for (const d of decks) {
        say(`Téléchargement : ${done} sur ${total}`);
        await vaultFile(d.id, d.v);
        done++;
      }
      say("Tout est sur ce téléphone.");
    } catch {
      offline = "";
      render();
      if ($("#offmsg"))
        $("#offmsg").textContent = `Coupure après ${done} fichiers. Réessaie : ce qui est fait est gardé.`;
    }
  },
});
startWorker();
