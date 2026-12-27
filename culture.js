/* Culture générale : réglages du livre de fiches (moteur dans fiches-*.js). Contenu : culture-donnees1.js à 5. */
const CULTURE = sheetBook({
  id: "cg",
  uid: "culture", // dans le calendrier : ne pas changer
  t: "Culture générale",
  short: "culture",
  glyph: "✦",
  about:
    "D'après « La Culture générale pour les Nuls » (2009), réécrit avec d'autres mots. Les faits qui ont changé sont mis à jour et signalés sur la fiche.",
  programme: "sur trois ans",
  time: "19:00",
  file: "culture-generale.ics",
  second: "date",
  firstName: "Noms seulement",
  secondName: { glyph: "1515", t: "Dates seulement", goal: "Dates sûres", short: "dates" },
  searchHint: "Un nom, un mot ou une date.",
  searchFor: "Molière, volcan, 1492…",
  texts: [CULTURE_1, CULTURE_2, CULTURE_3, CULTURE_4, CULTURE_5],
  method: lecon(
    "methode",
    "Retenir 2 000 fiches : la méthode",
    `
- *Une image par nom* : « Newton » devient une tonne de pommes. Plus c'est drôle, mieux ça tient.
- *Un palais par domaine* : la musique dans ton salon, la philosophie dans ta cuisine. Une fiche par meuble.
- *La date en images* : ta table 00–99 change 1515 en deux personnages. Place-les dans l'image du nom.
- *Un seul fil* : relie chaque nouveau nom à un nom que tu connais déjà. Qui vivait en même temps ? Qui a été son élève ?
- *Cache et cherche* : essaie de répondre avant de lire. C'est l'effort qui fixe.
- *Écris le nom* : choisir une réponse est facile, l'écrire prouve que tu sais.
- *Raconte* : explique une fiche à un ami en une phrase.
- *Reviens* après 1, 7 et 30 jours : l'appli te le rappelle.
> Quinze minutes par jour valent mieux que trois heures le dimanche.`,
    `
Pour prouver que je sais, je dois || écrire le nom sans aide | relire la fiche | choisir au hasard
Je range chaque domaine dans || un palais | un seul mot | un tableau vide
Une bonne image est || drôle et exagérée | sérieuse et grise | la même pour tous
Pour une date, je me sers de || ma table 00–99 | ma calculatrice | mon calendrier
Avant de lire la réponse, je || cherche dans ma tête | tourne la page | recopie la fiche
Je revois une leçon après || 1, 7 et 30 jours | 1, 2 et 3 heures | un an
Le meilleur rythme || un peu chaque jour | tout le dimanche | la veille
Pour retenir un nom nouveau, je || le relie à un nom connu | l'apprends tout seul | l'oublie`,
  ),
  games: {
    qu: {
      n: "Qui est-ce ?",
      glyph: "?",
      u: "personnes",
      c: "#ffb59e",
      how: "Retiens qui a fait quoi, puis remets les noms.",
      from: (f) => f.k === "P",
      draw: "clue",
    },
    oe: {
      n: "Œuvres et lieux",
      glyph: "▣",
      u: "œuvres et lieux",
      c: "#ffe28a",
      how: "Retiens chaque œuvre ou lieu, puis remets les titres.",
      from: (f) => f.k === "O" || f.k === "L",
      draw: "clue",
    },
    da: {
      n: "Dates",
      glyph: "1515",
      u: "dates",
      c: "#9fc0ff",
      how: "Retiens la date de chaque nom, puis remets les dates.",
      from: hasDate,
      draw: "date",
    },
    no: {
      n: "Notions",
      glyph: "=",
      u: "notions",
      c: "#d3c1ff",
      how: "Associe chaque définition à son mot, puis remets les mots.",
      from: (f) => f.k === "N",
      draw: "clue",
    },
    fr: {
      n: "Frise",
      glyph: "1→9",
      u: "événements",
      c: "#9fe8d0",
      how: "Les événements sont dans l'ordre du temps. Remets-les dans le même ordre.",
      from: (f) => f.k === "E" && hasDate(f),
      draw: "timeline",
      inOrder: true, // « Refaire les mêmes » garde l'ordre du temps
    },
  },
  plans: {
    1: {
      n: "Trois ans",
      min: 15,
      weeks: 156,
      days: [1, 0, 0, 1, 0, 0, 0],
      aim: "Deux leçons par semaine pendant un an et demi. Puis un an et demi pour tout fixer.",
      best: true,
    },
    2: {
      n: "Deux ans",
      min: 20,
      weeks: 104,
      days: [1, 0, 1, 0, 1, 0, 0],
      aim: "Trois leçons par semaine pendant un an. Puis un an pour tout fixer.",
    },
    3: {
      n: "Un an",
      min: 35,
      weeks: 52,
      days: [1, 1, 1, 1, 1, 0, 0],
      aim: "Cinq leçons par semaine pendant sept mois. Pour aller vite.",
    },
  },
});
