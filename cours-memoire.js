/* Cours de mémoire : leçons écrites avec nos mots, d'après les méthodes étudiées dans les livres de Daniel.
   quiz : [question, bonne réponse, mauvaises…]. go : [bouton, action] pour pratiquer dans l'appli. */
const SOUNDS = ["s, z", "t, d", "n", "m", "r", "l", "ch, j", "k, g dur", "f, v", "p, b"];
const BIN_CODE = { "000": 0, "001": 1, "011": 2, 111: 3, 110: 4, 100: 5, "010": 6, 101: 7 };
const MONTHS = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(
  " ",
);
const MONTH_CODES = [0, 3, 3, 6, 1, 4, 6, 2, 5, 0, 3, 5];
const DAYS = "dimanche lundi mardi mercredi jeudi vendredi samedi".split(" ");
const leap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
function runCalendar([d, m, y]) {
  const century = y >= 2000 ? 6 : 0,
    yy = y % 100,
    quarter = Math.floor(yy / 4),
    minus = leap(y) && m <= 2 ? 1 : 0,
    sum = d + MONTH_CODES[m - 1] + yy + quarter + century - minus;
  return {
    head: `${d === 1 ? "1er" : d} ${MONTHS[m - 1]} ${y}`,
    steps: [
      { say: `Jour ${d}, code de ${MONTHS[m - 1]} : ${MONTH_CODES[m - 1]}.` },
      {
        say: `Année : ${pad(yy)} + son quart ${quarter}${century ? " + 6 pour les années 2000" : ""} = ${yy + quarter + century}.`,
      },
      {
        say: `Total ${sum}${minus ? " (1 retiré : janvier ou février d'une année bissextile)" : ""}. J'ôte des 7 : reste ${sum % 7}.`,
      },
      { say: `${sum % 7} = ${DAYS[sum % 7]}.`, out: DAYS[sum % 7] },
    ],
    ans: [DAYS[sum % 7]],
    choices: DAYS,
  };
}
const CUBE_END = [0, 1, 8, 7, 4, 5, 6, 3, 2, 9];
function runCube([n]) {
  const s = String(n).padStart(4, "0"),
    end = +s[s.length - 1],
    front = +s.slice(0, -3),
    unit = CUBE_END[end],
    ten = Math.floor(Math.cbrt(front) + 1e-9);
  return {
    head: `∛${fmt(n)}`,
    steps: [
      { say: `Le cube finit par ${end}, donc la racine finit par ${unit}.`, out: String(unit) },
      {
        say: `J'oublie les trois derniers chiffres : il reste ${front}. Plus grand cube qui rentre : ${ten}³ = ${ten ** 3}.`,
        out: `${ten}${unit}`,
      },
    ],
    ans: [ten * 10 + unit],
  };
}
const askOne = (head, answer, say, extra = {}) => ({
  head,
  ans: [answer],
  steps: [{ say, out: String(answer) }],
  ...extra,
});

const ART_MEMOIRE = [
  {
    id: "principe",
    t: "Comment naît un souvenir",
    read: `<p>Une bonne mémoire n'est pas un don. C'est trois gestes, que les champions font exprès et vite.</p>
<h3>1. L'attention</h3><p>Ce que tu n'as pas vraiment regardé n'a jamais été rangé. Beaucoup « d'oublis » sont des moments où l'on pensait à autre chose.</p>
<h3>2. L'association</h3><p>Un souvenir tient parce qu'il est accroché à un autre. Un nom seul glisse ; un nom accroché à un visage, un lieu ou une histoire tient.</p>
<h3>3. Le lieu</h3><p>Le cerveau retient très bien les endroits. Tu peux traverser ta maison en pensée, dans l'ordre, sans effort. Tout l'art de la mémoire consiste à y déposer le reste.</p>
<h3>À faire maintenant</h3><p>Ferme les yeux et marche de ton lit à la porte d'entrée. Compte les endroits que tu vois nettement. Ce sont déjà tes premiers lieux.</p>`,
    quiz: [
      [
        "Tu oublies un nom dix secondes après l'avoir entendu. Cause la plus fréquente ?",
        "Tu ne l'as pas vraiment écouté",
        "Ta mémoire est pleine",
        "Le nom est trop long",
      ],
      [
        "Pourquoi utiliser des lieux ?",
        "Le cerveau retient bien les endroits et leur ordre",
        "Les lieux remplacent les images",
        "Pour ne pas avoir à réviser",
      ],
      [
        "Quel est le rôle d'une association ?",
        "Accrocher le nouveau à du connu",
        "Répéter plus vite",
        "Vider l'esprit",
      ],
    ],
  },
  {
    id: "image",
    t: "Fabriquer une image qui reste",
    read: `<p>Le mot « clé » s'oublie. Une clé géante, rouge et brûlante, qui crie quand tu la tournes, reste.</p>
<ul><li><b>Action.</b> Il se passe quelque chose : ça casse, ça coule, ça poursuit quelqu'un.</li><li><b>Démesure.</b> Trop grand, trop nombreux, impossible.</li><li><b>Sens.</b> Ajoute un bruit, une odeur, une texture, une température.</li><li><b>Émotion.</b> Fais rire, surprends, attendris. Mets-toi dans la scène.</li><li><b>Contact.</b> L'image touche le lieu ou l'image d'à côté. Une image posée « à côté » s'envole.</li></ul>
<h3>Et les mots abstraits ?</h3><p>Prends un objet qui les représente (justice : une balance), ou un mot qui sonne pareil (« liberté » : un livre qui tète). La première idée venue est la bonne, car elle reviendra toute seule.</p>
<h3>À faire</h3><p>Transforme : pompier, silence, mangue. Trois secondes chacun, avec une action.</p>`,
    quiz: [
      [
        "Quelle image tiendra le mieux ?",
        "Une mangue géante qui explose sur ton lit",
        "Une mangue posée sur une table",
        "Le mot « mangue » écrit au mur",
      ],
      ["Que faire du mot « justice » ?", "Voir une balance qui agit", "Répéter le mot dix fois", "Le sauter"],
      [
        "L'image et le lieu doivent…",
        "se toucher, agir l'un sur l'autre",
        "rester bien séparés",
        "avoir la même couleur",
      ],
      ["Quelle idée garder en premier ?", "La première qui vient", "La plus logique", "La plus jolie"],
    ],
    go: ["Une partie d'images", "play:im"],
  },
  {
    id: "chaine",
    t: "La chaîne d'images",
    read: `<p>Pour une courte liste, relie chaque élément au suivant par une action.</p><p>Savon, moto, tambour, poisson : un savon fait déraper une moto ; la moto crève un tambour ; du tambour jaillit un poisson.</p>
<ul><li>Relie seulement deux éléments à la fois.</li><li>Change d'action à chaque lien : glisser, percer, avaler, exploser.</li><li>Récite dans les deux sens.</li></ul>
<p><b>Faiblesse :</b> un maillon perdu, et la suite disparaît. Au-delà de dix éléments, passe au palais.</p><p><b>Astuce :</b> relie le premier élément à la situation où tu en auras besoin. Pour des courses, colle-le à la porte du magasin.</p>
<h3>Le corps, ton palais de poche</h3><p>Pour dix choses : pieds, genoux, cuisses, hanches, ventre, poitrine, épaules, cou, visage, cheveux. Pose une image sur chacun.</p>`,
    quiz: [
      [
        "Principal défaut de la chaîne ?",
        "Un maillon perdu coupe la suite",
        "Elle est trop lente",
        "Elle ne marche qu'avec des mots courts",
      ],
      ["Combien d'éléments relie-t-on à la fois ?", "Deux", "Trois", "Cinq"],
      ["Au-delà de dix éléments, que choisir ?", "Un palais", "Une chaîne plus rapide", "La répétition"],
    ],
    go: ["Une partie de mots", "play:mo"],
  },
  {
    id: "palais",
    t: "Le palais de mémoire",
    read: `<p>C'est la méthode centrale, celle des orateurs de l'Antiquité et des champions d'aujourd'hui.</p>
<ol><li>Choisis un trajet que tu connais par cœur.</li><li>Marque des arrêts : portail, porte, fauteuil, évier, lit.</li><li>À chaque arrêt, dépose une image qui agit avec l'endroit.</li><li>Pour réciter, refais le trajet et regarde.</li></ol>
<p>L'ordre est donné par le chemin : tu ne l'apprends pas. Si un lieu est vide, passe au suivant ; rien d'autre n'est perdu.</p>
<h3>Un bon arrêt</h3><p>Il est différent des autres, bien éclairé, à taille humaine, et séparé du suivant de quelques pas. Évite quatre chaises semblables.</p>
<h3>Le réflexe à prendre</h3><p>Avant de t'en servir, parcours-le trois fois à l'endroit et une fois à l'envers. Le chemin doit défiler sans que tu y penses.</p>`,
    quiz: [
      [
        "Un lieu est vide à la récitation. Que fais-tu ?",
        "Je passe au suivant et j'y reviens",
        "Je recommence au début",
        "J'arrête",
      ],
      [
        "Quel est un mauvais choix d'arrêts ?",
        "Quatre chaises identiques",
        "Portail, évier, lit",
        "Un arbre puis un banc",
      ],
      ["Qui te donne l'ordre des éléments ?", "Le trajet", "Un numéro à apprendre", "L'alphabet"],
      [
        "Avant la première utilisation, il faut…",
        "le parcourir jusqu'à l'automatisme",
        "y mettre déjà des images",
        "le dessiner en couleur",
      ],
    ],
    go: ["Construire un palais", "goat"],
  },
  {
    id: "banque",
    t: "Une banque de palais",
    read: `<p>Un seul palais sature : les vieilles images se mélangent aux nouvelles. Un champion possède des dizaines de trajets.</p>
<h3>Où les trouver</h3><p>Maisons de la famille, écoles, INFAS, hôpital de stage, église, marché, gare, trajets à pied, jeux vidéo que tu connais bien.</p>
<h3>Deux familles à ne pas mélanger</h3><ul><li><b>Palais d'entraînement</b> : réutilisés. Laisse-les reposer un ou deux jours, les images s'effacent.</li><li><b>Palais de conservation</b> : un seul contenu, pour toujours. C'est là que vivent tes chapitres de la Bible.</li></ul>
<h3>Agrandir</h3><p>Entre dans une pièce et prends cinq points, toujours dans le sens des aiguilles d'une montre. Une maison de six pièces donne trente lieux.</p>
<h3>Objectif</h3><p>Un palais de vingt lieux par semaine. En un an : cinquante palais, mille lieux.</p>`,
    quiz: [
      [
        "Où ranger un chapitre de la Bible à garder à vie ?",
        "Dans un palais qui ne sert qu'à lui",
        "Dans le palais d'entraînement du jour",
        "Dans une chaîne",
      ],
      [
        "Comment effacer un palais d'entraînement ?",
        "Le laisser reposer un ou deux jours",
        "Répéter les anciennes images",
        "Changer l'ordre des lieux",
      ],
      [
        "Dans une pièce, dans quel ordre prendre les lieux ?",
        "Toujours dans le même sens",
        "Du plus beau au moins beau",
        "Au hasard",
      ],
    ],
    go: ["Ajouter un palais", "goat"],
  },
  {
    id: "noms",
    t: "Noms et visages",
    read: `<ol><li><b>Écoute.</b> Fais répéter si besoin, puis redis le nom : « Enchanté, Aya. »</li><li><b>Trouve un trait.</b> Le premier que tu remarques : sourcils, sourire, fossette. Ou une ressemblance.</li><li><b>Change le nom en image.</b> Par le sens (Pierre, une pierre), par un homonyme célèbre, ou par le son (Kouamé, « coup à mer »).</li><li><b>Fixe l'image sur le trait.</b> Une pierre en équilibre sur ce sourcil.</li></ol>
<p>Autre voie : imagine la personne là où son allure te fait penser. Un visage de libraire ? Pose l'image du nom dans une librairie.</p>
<p>Utilise le nom une fois dans la conversation, une fois au départ, et repasse la liste le soir. C'est cette révision qui fait la différence.</p>`,
    quiz: [
      [
        "Premier geste quand on te donne un nom ?",
        "Bien l'entendre et le redire",
        "Chercher une rime",
        "Le noter plus tard",
      ],
      [
        "Où place-t-on l'image du nom ?",
        "Sur le trait remarqué du visage",
        "Dans le premier palais libre",
        "Sur les chaussures",
      ],
      ["Que faire d'un nom sans signification ?", "Partir de son son", "L'abandonner", "L'épeler dix fois"],
    ],
    go: ["Une partie de prénoms", "play:pr"],
  },
  {
    id: "texte",
    t: "Un texte ou des versets au mot près",
    read: `<p>Ici, l'idée ne suffit pas : chaque mot compte. On combine palais et récitation.</p>
<ol><li><b>Comprends</b> le passage avant tout. On retient mal ce qu'on ne comprend pas.</li><li><b>Un verset par lieu.</b> Si le verset est long, deux lieux.</li><li><b>L'image porte le début.</b> Les premiers mots sont la clé qui ouvre le reste. Ajoute l'idée principale à la scène.</li><li><b>Efface peu à peu.</b> Lis, cache un mot sur deux, garde les initiales, puis récite sans rien.</li><li><b>Enchaîne.</b> Dis la fin d'un verset avec le début du suivant : c'est là qu'on bloque.</li></ol>
<p>Récite à voix haute, avec le rythme. La voix ajoute un second chemin vers le texte.</p>
<p>Garde le numéro : place l'image du nombre (table 00–99) dans un coin du lieu tous les cinq versets.</p>`,
    quiz: [
      [
        "Que doit surtout évoquer l'image d'un verset ?",
        "Ses premiers mots",
        "Son dernier mot",
        "Sa longueur",
      ],
      [
        "Où bloque-t-on le plus souvent ?",
        "Au passage d'un verset à l'autre",
        "Au milieu d'un mot",
        "Sur les verbes",
      ],
      [
        "Que faire avant toute mémorisation ?",
        "Comprendre le passage",
        "Compter les mots",
        "Le recopier dix fois",
      ],
    ],
    go: ["Apprendre mes versets du jour", "blearn"],
  },
  {
    id: "discours",
    t: "Un discours, un exposé, une soutenance",
    read: `<p>N'apprends pas un exposé mot à mot : tu perdrais le regard du public et la peur du trou grandirait.</p>
<ol><li>Écris ton plan. Une idée par étape, dix à quinze au plus.</li><li>Change chaque idée en image. Un chiffre à citer ? Utilise ta table 00–99.</li><li>Pose-les dans un palais, dans l'ordre.</li><li>Parle trois fois à voix haute en suivant le trajet, avec des mots différents à chaque fois.</li></ol>
<p>Apprends au mot près deux phrases seulement : la première et la dernière. Elles donnent confiance.</p>
<p>Une question du public ? Réponds, puis reprends à ton lieu : il t'attend.</p>`,
    quiz: [
      [
        "Que faut-il savoir au mot près ?",
        "La première et la dernière phrase",
        "Tout le texte",
        "Rien du tout",
      ],
      ["Que place-t-on à chaque lieu ?", "Une idée", "Un paragraphe entier", "Une lettre"],
      ["Tu es interrompu. Comment reprendre ?", "Revenir à ton lieu", "Repartir du début", "Lire tes notes"],
    ],
    go: ["Ajouter un texte", "goBible"],
  },
  {
    id: "etudier",
    t: "Apprendre un cours",
    read: `<ol><li><b>Survole.</b> Titres, schémas, résumé. Deux minutes pour voir la carte du chapitre.</li><li><b>Pose des questions.</b> Change chaque titre en question.</li><li><b>Lis pour répondre.</b> Une partie à la fois.</li><li><b>Ferme et raconte.</b> C'est l'étape que tout le monde saute, et la plus utile.</li><li><b>Place</b> dans un palais ce qui doit être exact : listes, étapes, valeurs.</li><li><b>Révise</b> le lendemain, à une semaine, à un mois.</li></ol>
<h3>La carte d'idées</h3><p>Sujet au centre, grandes parties en branches, un mot par trait, des couleurs et des dessins. Refais-la de mémoire : les trous montrent quoi revoir.</p>
<h3>Un mot étranger ou savant</h3><p>Coupe-le en sons ou en racines, puis relie. « Hépatite » : <i>hépat</i>, le foie ; <i>ite</i>, inflammation. Range les mots d'un thème dans un même quartier.</p>
<h3>Lire plus vite</h3><p>Suis la ligne avec un doigt et évite les retours en arrière. Mais au-delà d'un certain rythme, on comprend moins : ralentis sur ce qui est difficile.</p>`,
    quiz: [
      [
        "Quelle étape est la plus utile et la plus oubliée ?",
        "Fermer le cours et raconter",
        "Surligner",
        "Relire une troisième fois",
      ],
      [
        "Que ranger dans un palais ?",
        "Ce qui doit être exact : listes, étapes, valeurs",
        "Chaque phrase du cours",
        "Seulement les titres",
      ],
      [
        "Que montre une carte d'idées refaite de mémoire ?",
        "Ce qu'il faut revoir",
        "La durée du cours",
        "La note de l'examen",
      ],
      [
        "Lire très vite…",
        "fait perdre de la compréhension",
        "améliore toujours la mémoire",
        "remplace la révision",
      ],
    ],
    go: ["Ajouter un texte à retenir", "goBible"],
  },
  {
    id: "quotidien",
    t: "Trouver le jour d'une date",
    read: `<p>Un classique des démonstrations de mémoire, et un bon exercice quotidien. On additionne trois petits nombres et on ôte des 7.</p>
<h3>Codes des mois</h3><p>De janvier à décembre, par groupes de trois : <b>033 614 625 035</b>. Fais-en quatre images.</p>
<h3>Code de l'année</h3><p>Prends les deux derniers chiffres et ajoute leur quart, sans virgule. Pour les années 2000, ajoute 6. Pour les années 1900, rien.</p>
<h3>Le calcul</h3><p>Jour + code du mois + code de l'année, puis le reste par 7 : 0 = dimanche, 1 = lundi… 6 = samedi. En janvier et février d'une année bissextile, ôte 1.</p>
<p>14 juillet 1998 : 14 + 6 + 98 + 24 = 142. 142 = 20 × 7 + 2. Mardi.</p>`,
    gen: () => {
      const y = 1950 + rnd(100),
        m = 1 + rnd(12);
      return [1 + rnd(m === 2 ? 28 : 30), m, y];
    },
    run: runCalendar,
  },
];

const CHIFFRES_CARTES = [
  {
    id: "sons",
    t: "Les sons des chiffres",
    read: `<p>Un chiffre ne se voit pas. Un mot, si. Le code des sons change donc les chiffres en consonnes, puis en mots.</p>
<div class="tbl"><table><tr><th>Chiffre</th><th>Sons</th><th>Pour s'en souvenir</th></tr><tr><td>0</td><td>s, z</td><td>zéro</td></tr><tr><td>1</td><td>t, d</td><td>une barre, comme t</td></tr><tr><td>2</td><td>n</td><td>deux jambes</td></tr><tr><td>3</td><td>m</td><td>trois jambes</td></tr><tr><td>4</td><td>r</td><td>quatre finit par r</td></tr><tr><td>5</td><td>l</td><td>L vaut 50 à Rome</td></tr><tr><td>6</td><td>ch, j</td><td>un j retourné</td></tr><tr><td>7</td><td>k, g dur</td><td>deux 7 forment un K</td></tr><tr><td>8</td><td>f, v</td><td>un f manuscrit a deux boucles</td></tr><tr><td>9</td><td>p, b</td><td>un p en miroir</td></tr></table></div>
<p>Écoute les <b>sons</b>, pas l'orthographe : « photo » donne f, t, donc 81. Les voyelles et les lettres muettes ne comptent pas.</p>`,
    gen: () => [rnd(2), rnd(10)],
    run: ([way, d]) =>
      way
        ? askOne(`Sons « ${SOUNDS[d]} »`, d, `${SOUNDS[d]} : c'est le ${d}.`)
        : askOne(`Le chiffre ${d}`, SOUNDS[d], `${d} se dit ${SOUNDS[d]}.`, { choices: SOUNDS }),
    n: 20,
  },
  {
    id: "cent",
    t: "Tes cent images",
    read: `<p>Avec les sons, chaque nombre de 00 à 99 reçoit un mot fixe : 14 = t, r = tour. Dans une épreuve, tu ne cherches plus : tu vois 14, la tour apparaît.</p>
<h3>Apprendre la table</h3><ol><li>Dix nombres par jour, pas plus.</li><li>Dis les sons, trouve le mot, puis vois l'image avec un détail.</li><li>Le lendemain, reteste ces dix avant d'en ajouter.</li><li>Ensuite, mélange tout.</li></ol>
<h3>Rendre l'image personnelle</h3><p>Change un mot qui ne te parle pas, dans l'Atelier. Garde des images très différentes : si deux se ressemblent, remplace l'une.</p>
<h3>Le seuil à atteindre</h3><p>Moins d'une seconde par nombre, sans prononcer le mot. C'est le socle : chiffres, cartes, binaires et dates s'appuient tous dessus.</p>`,
    gen: () => [rnd(100)],
    run: ([i]) =>
      askOne(pad(i), tv(i), `${pad(i)} : ${tv(i)}.`, {
        choices: shuf([
          tv(i),
          ...shuf(range(100).filter((j) => tv(j) !== tv(i)))
            .slice(0, 3)
            .map(tv),
        ]),
      }),
    n: 20,
    go: ["S'entraîner sur la table", "fsgo"],
  },
  {
    id: "dominic",
    t: "Personnage et action",
    read: `<p>Une image par lieu, c'est deux chiffres. En donnant à chaque nombre un <b>personnage</b> et son <b>action</b>, tu en places quatre.</p>
<h3>Trouver les personnages</h3><p>Des lettres aident : 1 A, 2 B, 3 C, 4 D, 5 E, 6 S, 7 G, 8 H, 9 N, 0 O. Le nombre 14 donne A D : quelqu'un dont les initiales sont A. D. Pas d'idée ? Prends une personne liée au nombre : un numéro de maillot, un âge, une année.</p>
<h3>Choisir l'action</h3><p>Elle doit être propre à lui, avec un objet : un gardien plonge, un coiffeur rase. Deux personnages ne partagent jamais la même action.</p>
<h3>Combiner</h3><p>Pour 1 427 : le personnage de 14 fait l'action de 27. L'ordre est protégé, car le personnage vient toujours en premier.</p>
<p>Avance par dix. Vingt personnages solides valent mieux que cent flous.</p>`,
    gen: () => [rnd(100)],
    run: ([i]) =>
      askOne(pad(i), initials(i), `${pad(i)} donne ${initials(i).split("").join(" puis ")}.`, {
        lab: ["Les deux initiales"],
        text: 1,
      }),
    go: ["Remplir mes personnages", "goat"],
  },
  {
    id: "suites",
    t: "De longues suites de chiffres",
    read: `<h3>Le découpage</h3><p>Lis par deux, puis groupe : deux images par lieu, soit quatre chiffres. Une ligne de quarante chiffres occupe dix lieux.</p>
<h3>Trois passages</h3><ol><li><b>Le premier</b> pose les images, à un rythme régulier. Ne reviens pas en arrière.</li><li><b>Le deuxième</b> aussitôt, plus vite : il renforce les scènes floues.</li><li><b>Le dernier</b>, juste avant la fin, seulement sur les lieux fragiles.</li></ol>
<h3>Restituer</h3><p>Écris d'abord ce qui est sûr. Laisse des cases vides et reviens-y : le lieu suivant réveille souvent le précédent. Si un personnage manque, parcours ta table en te demandant « est-ce lui ? ».</p>
<h3>Grandir</h3><p>Reste à la quantité où tu réussis sans faute deux fois de suite, puis ajoute une demi-ligne. Mieux vaut 80 chiffres justes que 160 avec deux erreurs par ligne.</p>`,
    quiz: [
      ["Combien de lieux pour 40 chiffres, à 4 par lieu ?", "10", "20", "4"],
      [
        "Au premier passage, une image est floue. Que fais-tu ?",
        "Je continue, le deuxième passage la reprendra",
        "Je m'arrête jusqu'à la voir",
        "Je recommence la ligne",
      ],
      [
        "Quand augmenter la quantité ?",
        "Après deux sans-faute de suite",
        "Chaque jour",
        "Dès que le temps le permet",
      ],
      [
        "À la restitution, que fais-tu d'abord ?",
        "J'écris ce qui est sûr",
        "Je cherche le trou",
        "Je relis la table",
      ],
    ],
    go: ["Épreuve de chiffres", "chset:nb"],
  },
  {
    id: "cartes",
    t: "Une carte, un nombre",
    read: `<p>Pas besoin d'une seconde table : chaque carte devient un nombre que tu connais déjà.</p><p><b>Dizaine = couleur</b> : pique 1, cœur 2, trèfle 3, carreau 4. <b>Unité = valeur</b>, et le 10 compte 0. L'as de pique est 11, le 7 de cœur 27, le 10 de trèfle 30.</p><p><b>Figures</b> (valet, dame, roi) : pique 51, 52, 53 ; cœur 54, 55, 56 ; trèfle 57, 58, 59 ; carreau 60, 61, 62.</p><p>Tu vois la carte, tu vois l'image, sans passer par le nombre : c'est le but de l'exercice.</p>`,
    gen: () => [rnd(52)],
    run: ([c]) =>
      askOne(card(c), cardCode(c), `Cette carte est le ${cardCode(c)} : ${esc(tv(cardCode(c)))}.`, {
        html: 1,
      }),
    n: 20,
    go: ["Une partie de cartes", "play:ca"],
  },
  {
    id: "paquet",
    t: "Un paquet entier, vite",
    read: `<p>Deux cartes par lieu : 26 lieux pour un paquet. Prépare trois palais de 26 lieux, pour en changer à chaque essai.</p>
<h3>Monter par paliers</h3><ol><li>Dix cartes sans faute.</li><li>Un demi-paquet sans faute, sans chronomètre.</li><li>Un paquet entier, sans chronomètre.</li><li>Un paquet en moins de cinq minutes, puis chaque semaine un peu moins.</li></ol>
<h3>Trouver ta vitesse</h3><p>Alterne deux sortes d'essais : un <b>rapide</b>, où tu acceptes des trous, et un <b>sûr</b>, où tu vises le sans-faute. Le rapide habitue l'œil, le sûr fait les résultats.</p>
<h3>Noter</h3><p>Écris le temps et le numéro des cartes ratées. Si ce sont toujours les mêmes, change leur image. Si ce sont toujours les mêmes lieux, change le lieu.</p>`,
    quiz: [
      ["Combien de lieux pour un paquet, à deux cartes par lieu ?", "26", "52", "13"],
      [
        "Tu rates toujours la même carte. Que faire ?",
        "Changer son image",
        "Changer de palais",
        "Ralentir sur tout le paquet",
      ],
      [
        "À quoi sert l'essai rapide ?",
        "À habituer l'œil à la vitesse",
        "À battre un record",
        "À reposer la mémoire",
      ],
    ],
    go: ["Cartes rapides", "chset:ca"],
  },
  {
    id: "binaires",
    t: "Les nombres binaires",
    read: `<p>Une suite de 0 et de 1 paraît impossible. On la change en chiffres ordinaires, trois par trois.</p>
<div class="tbl"><table><tr><td>000 = 0</td><td>001 = 1</td><td>011 = 2</td><td>111 = 3</td></tr><tr><td>110 = 4</td><td>100 = 5</td><td>010 = 6</td><td>101 = 7</td></tr></table></div>
<p>Pour les retenir : de 0 à 3, on ajoute un 1 par la droite. De 3 à 5, on en retire un par la droite. Restent 010 et 101.</p>
<p>Deux groupes de trois donnent un nombre de deux chiffres, donc une image. Un lieu avec deux images contient douze chiffres binaires.</p>
<p>111 011 devient 32 : une seule image pour six symboles.</p>`,
    gen: () => {
      const keys = Object.keys(BIN_CODE);
      return [pick(keys), pick(keys)];
    },
    run: ([a, b]) =>
      askOne(`${a} ${b}`, `${BIN_CODE[a]}${BIN_CODE[b]}`, `${a} = ${BIN_CODE[a]}, ${b} = ${BIN_CODE[b]}.`),
    n: 20,
    go: ["Épreuve de binaires", "chset:bi"],
  },
  {
    id: "dates",
    t: "Dates et numéros",
    read: `<h3>Une date d'histoire</h3><p>Coupe l'année en deux : 19 et 60. Souvent, le siècle se devine et la seconde image suffit. Mets-la dans la scène de l'événement. Indépendance de la Côte d'Ivoire, 1960 : l'image de 60 est debout à côté du drapeau.</p>
<h3>L'épreuve de dates</h3><p>Pas de palais : l'événement est l'indice. Attache l'image de l'année à son personnage. Si elle ne te vient pas à la restitution, laisse vide, car une année fausse coûte un demi-point.</p>
<h3>Un numéro de téléphone</h3><p>Coupe-le par deux, change en images, et fais agir la scène autour de la personne ou dans sa maison.</p>
<h3>Un code, un prix, une dose</h3><p>Même geste. Mais pour ce qui touche à la santé, vérifie toujours sur l'écrit : la mémoire ne remplace pas la prescription.</p>`,
    quiz: [
      ["À l'épreuve de dates, quel est l'indice ?", "L'événement", "Le numéro de la ligne", "Le palais"],
      [
        "Tu doutes d'une année. Le plus sage ?",
        "Laisser vide",
        "Mettre l'année la plus proche",
        "Écrire deux réponses",
      ],
      [
        "Comment couper un numéro de téléphone ?",
        "Par deux chiffres",
        "Chiffre par chiffre",
        "Par quatre chiffres",
      ],
    ],
    go: ["Épreuve de dates", "chset:da"],
  },
  {
    id: "dictes",
    t: "Les chiffres dictés",
    read: `<p>Un chiffre par seconde, une seule fois, et tout s'arrête à la première erreur. C'est l'épreuve la plus dure pour les nerfs.</p>
<ol><li>Attends le second chiffre, puis vois l'image. Tu as deux secondes par image.</li><li>Pose-la et <b>quitte-la</b>. Regarder en arrière fait perdre la suivante.</li><li>Garde quatre chiffres par lieu, comme à l'écrit.</li><li>Une paire t'a échappé ? Tout ce qui suit ne compte plus. Utilise le temps pour renforcer le début.</li></ol>
<p>Décide avant de commencer combien de chiffres tu vises. À ce nombre, arrête d'écouter et révise.</p>`,
    quiz: [
      ["Combien de temps par image de deux chiffres ?", "Deux secondes", "Une seconde", "Quatre secondes"],
      [
        "Tu as manqué une paire. Que fais-tu ?",
        "Je renforce ce que j'ai avant elle",
        "Je continue comme si de rien n'était",
        "Je devine plus tard",
      ],
      [
        "Que fais-tu d'une image posée ?",
        "Je la quitte aussitôt",
        "Je la répète",
        "Je la compare à la suivante",
      ],
    ],
    go: ["Épreuve de chiffres dictés", "chset:pa"],
  },
  {
    id: "cube",
    t: "Bonus : la racine cubique éclair",
    read: `<p>Quelqu'un met au cube un nombre de deux chiffres et te donne le résultat. Tu trouves le nombre en deux secondes.</p>
<h3>Le dernier chiffre</h3><p>Chaque cube finit d'une façon unique. 0, 1, 4, 5, 6 et 9 donnent eux-mêmes. 2 et 8 s'échangent. 3 et 7 s'échangent.</p>
<h3>Le premier chiffre</h3><p>Oublie les trois derniers chiffres du cube et cherche le plus grand cube qui rentre : 1, 8, 27, 64, 125, 216, 343, 512, 729.</p>
<p>74 088 : finit par 8, donc 2. Reste 74, et 64 rentre : 4. Réponse 42.</p><p>Cela marche seulement si le nombre est un cube exact.</p>`,
    gen: () => [(11 + rnd(89)) ** 3],
    run: runCube,
  },
];

const LONG_TERME = [
  {
    id: "oubli",
    t: "L'oubli et les cinq révisions",
    read: `<p>Une image forte tient quelques heures. Sans rappel, elle pâlit vite, surtout le premier jour. Chaque rappel réussi ralentit l'oubli, et l'écart suivant peut grandir.</p>
<p>D'où l'idée d'environ cinq rappels de plus en plus espacés. L'appli applique : <b>1 jour, 1 semaine, 1 mois, 3 mois, 6 mois</b>, puis chaque année.</p>
<h3>Trois réponses honnêtes</h3><ul><li><b>Par cœur</b> : l'écart s'allonge.</li><li><b>Hésitant</b> : il raccourcit.</li><li><b>Oublié</b> : on repart de demain. Ce n'est pas un échec, c'est le système qui travaille.</li></ul>
<p>Fais les révisions avant les nouveautés. Un retard de révision coûte plus cher qu'un jour sans verset nouveau.</p>`,
    quiz: [
      ["Que devient l'écart après un rappel réussi ?", "Il s'allonge", "Il raccourcit", "Il ne change pas"],
      [
        "Tu manques de temps ce soir. Que gardes-tu ?",
        "Les révisions",
        "Les versets nouveaux",
        "Aucun des deux",
      ],
      ["Quand l'oubli est-il le plus rapide ?", "Le premier jour", "Après un mois", "Après un an"],
      [
        "Pourquoi dire « oublié » quand c'est vrai ?",
        "Pour revoir le passage au bon moment",
        "Pour baisser le score",
        "Pour l'effacer",
      ],
    ],
    go: ["Mes révisions du jour", "lreview"],
  },
  {
    id: "rappel",
    t: "Se tester plutôt que relire",
    read: `<p>Relire donne l'impression de savoir, car le texte est familier. Mais reconnaître n'est pas retrouver. L'effort de retrouver, même raté, renforce le souvenir.</p>
<ul><li>Récite <b>avant</b> de regarder, toujours.</li><li>Attends quelques secondes sur un trou. Puis regarde, et redis le passage entier.</li><li>Change le point de départ : commence parfois au milieu.</li><li>Mélange les sujets au lieu de répéter dix fois le même.</li></ul>
<p>Une séance où tu cherches un peu est meilleure qu'une séance où tout est facile.</p>`,
    quiz: [
      [
        "Pourquoi relire trompe-t-il ?",
        "Le familier ressemble au su",
        "On lit trop lentement",
        "Les yeux se fatiguent",
      ],
      [
        "Tu bloques sur un mot. Premier geste ?",
        "Chercher quelques secondes",
        "Regarder tout de suite",
        "Passer à autre chose",
      ],
      ["Une séance un peu difficile est…", "plus utile", "du temps perdu", "réservée aux champions"],
    ],
    go: ["Mes révisions du jour", "lreview"],
  },
  {
    id: "seances",
    t: "Séances courtes, vraies pauses",
    read: `<p>On retient mieux le début et la fin d'une séance que son milieu. Fais donc plusieurs séances courtes : plus de débuts, plus de fins.</p>
<ul><li>Vingt minutes de travail, puis cinq minutes debout, sans téléphone.</li><li>Le plus dur au début, une révision facile à la fin.</li><li>Un petit entraînement chaque jour bat trois heures le dimanche.</li></ul>
<h3>Attacher l'habitude</h3><p>Accroche la séance à un moment qui existe déjà : après la prière du matin, après la douche, avant le coucher. Prépare tout la veille. Un mauvais jour ? Fais cinq minutes : tu gardes la chaîne.</p>`,
    quiz: [
      ["Que retient-on le mieux d'une séance ?", "Le début et la fin", "Le milieu", "Tout également"],
      [
        "Bon rythme pour travailler ?",
        "20 minutes, puis 5 de pause",
        "2 heures d'affilée",
        "5 minutes, puis 20 de pause",
      ],
      [
        "Mauvais jour, peu d'énergie. Que faire ?",
        "Cinq minutes quand même",
        "Rattraper dimanche",
        "Attendre l'envie",
      ],
    ],
  },
  {
    id: "concentration",
    t: "Entraîner sa concentration",
    read: `<p>Se concentrer n'est pas ne jamais se distraire. C'est remarquer la distraction et revenir. Chaque retour est une répétition, comme au sport.</p>
<h3>Quatre exercices</h3><ul><li><b>Compte à rebours.</b> De 50 à 1, en voyant chaque nombre.</li><li><b>Respiration.</b> Suis l'air, compte dix souffles, recommence.</li><li><b>Objet.</b> Regarde une clé une minute, ferme les yeux, reconstruis-la et fais-la tourner.</li><li><b>Sens.</b> Une minute d'écoute seule, une minute de toucher seul.</li></ul>
<h3>Avant une épreuve</h3><p>Trois souffles lents, le parcours du palais vide, puis une phrase toujours identique. Ce petit rituel dit au corps que l'on commence.</p><p>Téléphone hors de vue, une seule tâche à la fois.</p>`,
    quiz: [
      [
        "Une pensée arrive pendant l'exercice. Que fais-tu ?",
        "Je la remarque et je reviens",
        "Je recommence tout",
        "Je la combats",
      ],
      [
        "À quoi sert un rituel avant l'épreuve ?",
        "À entrer vite en concentration",
        "À porter chance",
        "À gagner du temps",
      ],
      ["Où mettre le téléphone ?", "Hors de vue", "Retourné sur la table", "Dans la main"],
    ],
    go: ["Compte à rebours, 3 minutes", "ccgo"],
  },
  {
    id: "corps",
    t: "Sommeil, sport et santé",
    read: `<p>Aucune technique ne compense un cerveau fatigué.</p>
<ul><li><b>Sommeil.</b> C'est pendant la nuit que les souvenirs se consolident. Une révision le soir, suivie d'une vraie nuit, travaille deux fois.</li><li><b>Mouvement.</b> Marche, course ou football, plusieurs fois par semaine. Marcher sert aussi à trouver de nouveaux palais.</li><li><b>Eau et repas.</b> Bois régulièrement. Un repas lourd juste avant endort.</li><li><b>Stress.</b> Un peu réveille, trop bloque. La préparation est le meilleur calmant.</li></ul>
<h3>Ce qu'il faut laisser</h3><p>Appareils à ondes cérébrales, gélules « pour la mémoire », promesse de mémoire photographique : les preuves manquent. Garde ton argent.</p>`,
    quiz: [
      [
        "Quand les souvenirs se consolident-ils surtout ?",
        "Pendant le sommeil",
        "Pendant les repas",
        "Pendant l'effort",
      ],
      [
        "Que penser des gélules pour la mémoire ?",
        "Leurs preuves manquent",
        "Elles sont indispensables en compétition",
        "Elles remplacent la révision",
      ],
      [
        "Meilleur moment pour une dernière révision ?",
        "Le soir, avant une vraie nuit",
        "À 3 heures du matin",
        "Pendant un repas",
      ],
    ],
  },
];

const CHAMPION = [
  {
    id: "epreuves",
    t: "Connaître les épreuves",
    read: `<p>Une compétition réunit plusieurs épreuves. Chacune a deux temps : mémoriser, puis restituer sur une feuille.</p>
<ul><li><b>Par lignes</b> : chiffres, binaires, mots. Une ligne juste rapporte tout, une erreur en ôte la moitié, deux erreurs donnent zéro.</li><li><b>À l'unité</b> : dates, noms et visages.</li><li><b>Jusqu'à la première erreur</b> : chiffres dictés, cartes rapides.</li></ul>
<h3>Ce que cela change</h3><p>À l'épreuve par lignes, une ligne sûre vaut mieux que deux lignes fragiles. Une ligne commencée et juste jusque-là peut aussi compter.</p>
<p>Les règles changent parfois. Lis toujours le règlement officiel de l'année avant de t'inscrire.</p>`,
    quiz: [
      ["Deux erreurs dans une ligne de 40 chiffres rapportent…", "0 point", "38 points", "20 points"],
      ["Quelle épreuve s'arrête à la première erreur ?", "Les chiffres dictés", "Les mots", "Les dates"],
      ["Que lire avant de s'inscrire ?", "Le règlement de l'année", "Un livre de records", "Rien"],
    ],
    go: ["Voir les épreuves", "goChamp"],
  },
  {
    id: "tactique",
    t: "La tactique du jour",
    read: `<ol><li><b>Annonce ta quantité.</b> Décide avant, d'après tes trois derniers résultats, pas d'après ton rêve.</li><li><b>Répartis le temps.</b> Pour cinq minutes : environ trois pour poser, puis deux passages de révision.</li><li><b>Attribue tes palais la veille</b>, un par essai, tous reposés.</li><li><b>Premier essai sûr.</b> Aux cartes, assure un résultat, puis attaque au second.</li><li><b>Tourne la page.</b> Une épreuve ratée est finie. Deux minutes de marche, et la suivante commence à zéro.</li></ol>
<h3>Analyser ses erreurs</h3><p>Il n'y en a que quatre sortes : image floue, mauvais lieu, deux images confondues, faute d'écriture. Note laquelle. Une semaine plus tard, tu sauras quoi travailler.</p>`,
    quiz: [
      [
        "Sur quoi fonder ta quantité ?",
        "Tes trois derniers résultats",
        "Le record du monde",
        "Ton envie du jour",
      ],
      ["Quand choisir les palais ?", "La veille", "Pendant l'épreuve", "Après"],
      [
        "Deux nombres se confondent souvent. Que faire ?",
        "Changer l'une des deux images",
        "Ralentir partout",
        "Ajouter des lieux",
      ],
    ],
    go: ["Une épreuve officielle", "goChamp"],
  },
  {
    id: "semaine",
    t: "La semaine d'un compétiteur",
    read: `<p>Chaque jour a un thème, pour progresser partout sans s'épuiser : chiffres, cartes, mots, longue épreuve, noms, binaires, images et dates.</p>
<h3>Une séance de 45 minutes</h3><ol><li>Concentration : 3 minutes.</li><li>Table 00–99 : 5 minutes.</li><li>Le thème du jour : 20 minutes, dont un essai chronométré.</li><li>Correction et notes : 5 minutes.</li><li>Révisions longue durée : 12 minutes.</li></ol>
<h3>Trois règles</h3><ul><li>Un jour léger par semaine.</li><li>Un nouveau palais par semaine.</li><li>Un bilan par mois : les mêmes épreuves, dans les mêmes conditions.</li></ul>
<p>Le programme de l'accueil suit ce modèle et se coche tout seul.</p>`,
    quiz: [
      ["Par quoi commence la séance ?", "La concentration", "L'épreuve la plus dure", "Les notes"],
      [
        "À quoi sert le bilan mensuel ?",
        "À comparer dans les mêmes conditions",
        "À changer de méthode",
        "À se reposer",
      ],
      ["Combien de nouveaux palais par semaine ?", "Un", "Dix", "Aucun"],
    ],
    go: ["Voir mon programme", "home"],
  },
  {
    id: "chemin",
    t: "Le chemin jusqu'à l'international",
    read: `<ol><li><b>Trois premiers mois.</b> Table 00–99 en moins d'une seconde, dix palais, un paquet sans faute.</li><li><b>De trois à six mois.</b> Personnages et actions. Épreuves de cinq minutes chaque semaine. Premier duel en ligne sur Memory League.</li><li><b>De six à douze mois.</b> Trente palais, toutes les épreuves travaillées, une petite compétition ouverte aux débutants.</li><li><b>Ensuite.</b> Les épreuves de 15, 30 et 60 minutes, puis un championnat international.</li></ol>
<p>Ces durées sont un repère, pas une promesse : elles dépendent de ta régularité.</p>
<h3>Ne reste pas seul</h3><p>Écris aux associations de mémoire pour connaître les compétitions ouvertes et les arbitres proches. Participe tôt, même pour finir dernier : on apprend plus en une compétition qu'en un mois seul.</p>
<h3>Et la Bible ?</h3><p>C'est un autre travail, sur des années. Garde-lui dix minutes par jour, avec ses propres palais. Elle entraîne aussi ta régularité, la qualité la plus rare chez un compétiteur.</p>`,
    quiz: [
      [
        "Quand faire une première compétition ?",
        "Tôt, même débutant",
        "Une fois sûr de gagner",
        "Après dix ans",
      ],
      [
        "Quelle est la première étape ?",
        "La table, des palais, un paquet sans faute",
        "Une épreuve de 60 minutes",
        "Un championnat du monde",
      ],
      [
        "Bible et compétition partagent-elles les palais ?",
        "Non, chacune a les siens",
        "Oui, toujours",
        "Seulement le dimanche",
      ],
    ],
    go: ["Un duel rapide", "goDuel"],
  },
];
