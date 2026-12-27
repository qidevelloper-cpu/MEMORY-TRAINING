/* Mythologie : réglages du livre de fiches (moteur dans fiches-*.js). Contenu : mythologie-donnees1.js et 2. */
/* Une ligne : « nom grec | nom romain ». Ajouter à la fin. */
const GREEK_ROMAN = `
Zeus | Jupiter
Héra | Junon
Poséidon | Neptune
Hadès | Pluton
Déméter | Cérès
Hestia | Vesta
Aphrodite | Vénus
Athéna | Minerve
Artémis | Diane
Arès | Mars
Héphaïstos | Vulcain
Hermès | Mercure
Dionysos | Bacchus
Cronos | Saturne
Gaia | Tellus
Ouranos | Caelus
Rhéa | Cybèle
Éros | Cupidon
Perséphone | Proserpine
Héraclès | Hercule
Odysseus | Ulysse
Asclépios | Esculape
Pan | Faunus
Nikè | Victoria
Tyché | Fortuna
Séléné | Luna
Hélios | Sol
Éos | Aurora
Hébé | Juventas
Ilithye | Lucine
Hypnos | Somnus
Thanatos | Mors
Éris | Discordia
Hécate | Trivia
Moires | Parques
Érinyes | Furies
Charites | Grâces
Ménades | Bacchantes
Satyres | Faunes
Léto | Latone`;
/* Une ligne : « signe | dieu ou héros ». Ajouter à la fin. */
const EMBLEMS = `
Foudre et aigle | Zeus
Paon | Héra
Trident et chevaux | Poséidon
Casque d'invisibilité | Hadès
Gerbe de blé | Déméter
Feu de la maison | Hestia
Colombe et coquillage | Aphrodite
Chouette et olivier | Athéna
Arc et biche | Artémis
Lyre et laurier | Apollon
Marteau et enclume | Héphaïstos
Lance et vautour | Arès
Sandales ailées | Hermès
Vigne et panthère | Dionysos
Flèches d'amour | Éros
Flûte de roseaux | Pan
Peau de lion et massue | Héraclès
Bâton au serpent | Asclépios
Faucille | Cronos
Grenade | Perséphone
Deux visages | Janus
Deux corbeaux | Odin
Marteau court | Thor
Char tiré par des chats | Freyia
Grand cor | Heimdall
Pommes de jeunesse | Idunn
Tête de chacal | Anubis
Tête de faucon et double couronne | Horus
Tête d'ibis | Thot
Plume de vérité | Maât
Cornes de vache et disque | Hathor
Tête de chatte | Bastet
Tête de crocodile | Sobek
Trident et croissant de lune | Shiva
Tête d'éléphant | Ganesh
Peau bleue et flûte | Krishna
Collier de crânes | Kali
Miroir sacré | Amaterasu
Serpent à plumes | Quetzalcóatl
Double hache | Shango`;
const MYTHS = sheetBook({
  id: "my",
  uid: "mythologie", // dans le calendrier : ne pas changer
  t: "Mythologie",
  short: "mythologie",
  glyph: "♆",
  about:
    "D'après « La Mythologie pour les Nuls » (Blackwell et Van Heems), réécrit avec d'autres mots. L'Afrique est ajoutée. Un mythe a souvent plusieurs versions : l'appli garde la plus connue.",
  programme: "des dieux grecs aux dieux d'Afrique, sur trois ans",
  time: "20:00",
  file: "mythologie.ics",
  second: "sens",
  firstName: "Noms seulement",
  secondName: { glyph: "=", t: "Définitions seulement", goal: "Définitions sûres", short: "définitions" },
  searchHint: "Un nom, un mot ou un objet.",
  searchFor: "Zeus, dragon, Égypte…",
  texts: [MYTHS_1, MYTHS_2, MYTHS_3],
  method: lecon(
    "methode",
    "Retenir les mythes : la méthode",
    `
- *Un mythe est une histoire* : raconte-la d'abord en trois phrases, puis ajoute les détails.
- *Un récit, un trajet* : place chaque épisode dans une pièce de ton palais. Pour raconter, marche dans le palais.
- *Un dieu, un objet* : Zeus a la foudre, Athéna la chouette. Mets toujours l'objet dans ton image.
- *Un peuple, un lieu* : la Grèce dans ton salon, l'Égypte dans ta cuisine, le Nord dans ta chambre.
- *Les noms en images* : « Héphaïstos » devient « effet d'histoire » avec un marteau. Plus c'est drôle, mieux ça tient.
- *Cherche les jumeaux* : trois peuples racontent un déluge, trois racontent une descente chez les morts.
- *Dessine la famille* : qui est le père, la mère, l'ennemi ?
- *Reviens* après 1, 7 et 30 jours : l'appli te le rappelle.
> Raconte un mythe par semaine à quelqu'un. Si l'autre comprend, tu le sais.`,
    `
Pour retenir un récit, je place chaque épisode dans || une pièce de mon palais | un tableau | un seul mot
Un dieu se retient avec || son objet | sa taille | son âge
Je range chaque peuple dans || un lieu à lui | la même pièce | un carnet fermé
Avant les détails, je raconte l'histoire en || trois phrases | trois pages | trois heures
Un déluge est raconté par || plusieurs peuples | les Grecs seulement | personne
Je revois une leçon après || 1, 7 et 30 jours | 1, 2 et 3 heures | un an
Pour vérifier que je sais, je || raconte à quelqu'un | relis en silence | recopie la fiche
Un mythe a souvent || plusieurs versions | une seule version | aucun auteur connu, donc aucune version`,
  ),
  games: {
    qu: {
      n: "Dieux et héros",
      glyph: "?",
      u: "personnages",
      c: "#ffb59e",
      how: "Retiens qui est qui, puis remets les noms.",
      from: (f) => f.k === "P",
      draw: "clue",
    },
    gr: {
      n: "Grecs et Romains",
      glyph: "⇄",
      u: "dieux",
      c: "#ffe28a",
      how: "Chaque dieu grec a un nom romain. Retiens les paires, puis remets les noms romains.",
      pairs: GREEK_ROMAN,
    },
    em: {
      n: "Attributs",
      glyph: "⚡",
      u: "attributs",
      c: "#9fc0ff",
      how: "À qui est cet objet ou cet animal ? Retiens, puis remets les noms.",
      pairs: EMBLEMS,
    },
    li: {
      n: "Lieux et objets",
      glyph: "▣",
      u: "lieux et objets",
      c: "#d3c1ff",
      how: "Retiens chaque lieu, objet ou peuple, puis remets les noms.",
      from: (f) => ["L", "O", "N"].includes(f.k),
      draw: "clue",
    },
    su: {
      n: "Suite de dieux",
      glyph: "1→9",
      u: "personnages",
      c: "#9fe8d0",
      how: "Retiens les personnages dans l'ordre, comme les images. Puis remets-les en place.",
      from: (f) => f.k === "P",
      draw: "order",
    },
  },
  plans: {
    1: {
      n: "Trois ans",
      min: 15,
      weeks: 156,
      days: [0, 1, 0, 0, 0, 0, 0],
      aim: "Une leçon par semaine, le mardi, pendant un an et demi. Puis un an et demi pour tout fixer.",
      best: true,
    },
    2: {
      n: "Deux ans",
      min: 20,
      weeks: 104,
      days: [0, 1, 0, 0, 1, 0, 0],
      aim: "Deux leçons par semaine pendant dix mois. Puis le reste du temps pour tout fixer.",
    },
    3: {
      n: "Un an",
      min: 30,
      weeks: 52,
      days: [1, 0, 1, 0, 1, 0, 0],
      aim: "Trois leçons par semaine pendant sept mois. Pour aller vite.",
    },
  },
});
