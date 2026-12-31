/* Fiches tirées de Révision INFAS, l'autre appli de Daniel : une matière par paquet (INFAS_DECKS, fait par tools/infas.py).
   Le dépôt est public : ici, elles ne sont que chiffrées (coffre/), avec le code des diapos.
   Artifact privé : paquets lisibles à côté de la page (fiches/).
   Paquet : un chapitre = [titre, [[question, réponse, [mauvaises], explication]], [[question, réponse, note]]].
   Fiches : « ich.12.q0 » (à choix) et « ich.12.r0 » (à réciter) ; moteur dans memoriser.js. */
const DECK_CHOICE = 6, // questions par fiche : ne pas changer, le suivi est par numéro de part
  DECK_RECITE = 5;
const deckPacks = {}, // paquets ouverts pendant cette visite
  deckErrors = {};
let deckWanted = ""; // fiche à lancer après la saisie du code

async function readDeck({ id, v }) {
  if (!INSTALLABLE) return (await fetchSlides(`fiches/${id}-${v}.json`)).json();
  if (!savedCode(id)) throw new Error("code");
  const file = await vaultFile(id, v),
    key = await openVaultKey(id),
    clear = await crypto.subtle
      .decrypt({ name: "AES-GCM", iv: file.slice(0, VAULT_IV) }, key, file.slice(VAULT_IV))
      .catch(() => Promise.reject(new Error("mauvais code")));
  return JSON.parse(new TextDecoder().decode(clear.slice(8))); // 8 octets : un seul contenu, et sa taille
}
/* Vrai si le paquet est ouvert. Sinon la page de la fiche s'affiche avec la raison. */
async function openDeck(d, card) {
  if (deckPacks[d.id]) return true;
  deckWanted = card;
  deckErrors[d.id] = "attente";
  if (sub() === "mf-" + card) render();
  try {
    deckPacks[d.id] = await readDeck(d);
    deckErrors[d.id] = "";
  } catch (e) {
    console.warn("Fiches non chargées", e);
    deckErrors[d.id] = e.message;
  }
  if (sub() === "mf-" + card) {
    render();
    return !deckErrors[d.id];
  }
  // Parti ailleurs pendant le chargement : ne pas lancer la fiche, sauf si elle part d'une autre page.
  if (deckErrors[d.id]) openCard(card);
  return !deckErrors[d.id];
}
const retryDeck = () => act.mfgo(deckWanted);
function deckNoteV(c) {
  const e = deckErrors[c.f];
  if (!e) return "";
  if (e === "attente") return '<p role="status">Ouverture des fiches…</p>';
  if (e === "code" || e === "mauvais code") return codeV(e, c.f);
  return `<div class="box st"><h3>Les fiches ne se chargent pas</h3><p>Vérifie ta connexion, puis réessaie.</p><div><button class="b p" data-a="mfgo:${c.id}">Réessayer</button></div></div>`;
}
const choiceItem = ([ask, good, bad, why]) => ({
  show: `<p>${esc(ask)}</p><b>${esc(good)}</b>`,
  head: "",
  rows: [cardRow("Question", good, bad, { ask: esc(ask), why })],
});
const reciteItem = ([ask, good, why]) => ({
  show: `<b>${esc(ask)}</b><p>${esc(good)}</p>`,
  head: "",
  rows: [{ l: "À réciter", ask: esc(ask), good, lures: [], self: true, why }],
});
/* Thèmes des réponses à réciter, dans l'ordre d'une fiche de maladie ; mêmes lettres que dans tools/infas.py. */
const RECITE_THEMES = {
  D: "définition",
  C: "causes",
  S: "signes",
  E: "examens",
  X: "complications",
  T: "traitement",
  I: "soins infirmiers",
  P: "prévention",
  Z: "à retenir",
};
const deckCard = (d, i, id, list, name, o) => ({
  f: d.id,
  key: "",
  id: `${d.id}.${i}.${id}`,
  g: d.ch[i][0],
  t: `${d.ch[i][0]} : ${name}`,
  size: list.length,
  load() {
    return openDeck(d, this.id);
  },
  ...o,
});
/* Les fiches d'un chapitre : d'abord les réponses à réciter, de la définition à la prévention, puis les questions à choix. */
function chapterCards(d, i) {
  const [, choices, themes] = d.ch[i],
    names = {},
    numbered = (name) => {
      names[name] = (names[name] || 0) + 1;
      return names[name] > 1 ? `${name} (${names[name]})` : name;
    },
    recites = evenParts(range(themes.length), DECK_RECITE).map((list, k) =>
      deckCard(
        d,
        i,
        "r" + k,
        list,
        numbered([...new Set(list.map((n) => RECITE_THEMES[themes[n]]))].join(", ")),
        {
          self: true,
          make: () => list.map((n) => reciteItem(deckPacks[d.id][i][2][n])),
        },
      ),
    ),
    quiz = evenParts(range(choices), DECK_CHOICE).map((list, k) =>
      deckCard(d, i, "q" + k, list, numbered("questions"), {
        make: () => list.map((n) => choiceItem(deckPacks[d.id][i][1][n])),
      }),
    );
  return [...recites, ...quiz];
}
for (const d of INFAS_DECKS) {
  CARD_FAMS[d.id] = {
    n: d.t,
    p: "si",
    u: "questions",
    d: "Des questions et des réponses de ton cours, contre la montre.",
  };
  CARD_MAKERS[d.id] = () => d.ch.flatMap((_, i) => chapterCards(d, i));
  PRACTICE["mf" + d.id] = `Fiches, ${d.t}`;
}
/* Page Soins infirmiers : une tuile par matière. */
function decksHomeV() {
  return `<section class="st"><h2>Mes autres matières</h2><p>Les fiches de Révision INFAS, à mémoriser contre la montre.</p><div class="menu">${INFAS_DECKS.map(
    (d) => {
      const list = cardsOf(d.id),
        won = list.filter((c) => cardUnit(c.id)).length,
        due = list.filter(cardDue).length;
      return tile({
        go: "#cours/mf-" + d.id,
        glyph: d.g,
        t: d.t,
        d: `${won} sur ${list.length} fiches${due ? `, ${due} à revoir` : ""}`,
        bar: won / list.length,
      });
    },
  ).join("")}</div></section>`;
}
