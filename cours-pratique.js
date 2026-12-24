/* Cours : mémoire au quotidien, lire et étudier, calcul mental.
   Leçons écrites avec nos mots, d'après « How to Develop a Brilliant Memory Week by Week » et le manuel USM. */
const RADIO =
  "Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu".split(
    " ",
  );
const PEGS = "pain feu roi théâtre zinc saucisse assiette biscuit œuf vis".split(" ");
const CAPITALS =
  "Bénin:Porto-Novo|Burkina Faso:Ouagadougou|Ghana:Accra|Togo:Lomé|Mali:Bamako|Guinée:Conakry|Liberia:Monrovia|Sénégal:Dakar|Niger:Niamey|Nigeria:Abuja|Côte d'Ivoire:Yamoussoukro|Cameroun:Yaoundé|Gabon:Libreville|Tchad:N'Djamena|Kenya:Nairobi|Éthiopie:Addis-Abeba|Maroc:Rabat|Algérie:Alger|Tunisie:Tunis|Égypte:Le Caire|Rwanda:Kigali|Madagascar:Antananarivo|Angola:Luanda|Zambie:Lusaka|Sierra Leone:Freetown"
    .split("|")
    .map((x) => x.split(":"));
const others = (list, good, n = 3) => shuf(list.filter((x) => x !== good)).slice(0, n);

const QUOTIDIEN = [
  {
    id: "initiales",
    t: "Initiales, sigles et phrases",
    read: `<p>Le moyen le plus rapide pour une liste courte : garder la première lettre de chaque mot.</p>
<h3>Le sigle</h3><p>Si les lettres forment un mot, c'est gagné. Pour les premiers secours, beaucoup d'équipes utilisent un sigle de trois ou quatre lettres.</p>
<h3>La phrase</h3><p>Si les lettres ne forment rien, invente une phrase. Les planètes, de la plus proche à la plus lointaine du Soleil : « <b>M</b>on <b>v</b>ieux <b>t</b>onton <b>m</b>'a <b>j</b>eté <b>s</b>ur <b>u</b>n <b>n</b>uage. »</p>
<h3>Le nombre caché</h3><p>Compte les lettres de chaque mot : « Que j'aime à faire… » donne 3, 1, 4, 1, 5 pour π.</p>
<p><b>Limite :</b> l'initiale rappelle un mot que tu connais déjà. Pour du nouveau, passe d'abord par l'image.</p>`,
    quiz: [
      [
        "À quoi sert surtout une initiale ?",
        "À rappeler un mot déjà connu",
        "À apprendre un mot nouveau",
        "À retenir un visage",
      ],
      [
        "Les lettres de ta liste ne forment aucun mot. Que fais-tu ?",
        "J'invente une phrase",
        "Je change la liste",
        "J'abandonne la méthode",
      ],
      ["Dans la phrase des planètes, « tonton » rappelle…", "la Terre", "Titan", "le Soleil"],
    ],
  },
  {
    id: "chevilles",
    t: "Dix chevilles qui riment",
    read: `<p>Une cheville est une image fixe, toujours prête, où tu accroches ce que tu veux. Ici, chaque chiffre a un mot qui rime.</p>
<div class="tbl"><table><tr><td>1 pain</td><td>2 feu</td><td>3 roi</td><td>4 théâtre</td><td>5 zinc</td></tr><tr><td>6 saucisse</td><td>7 assiette</td><td>8 biscuit</td><td>9 œuf</td><td>10 vis</td></tr></table></div>
<p>La troisième course est « piles » ? Un roi avale des piles. On te demande « le numéro 3 ? » : tu vois le roi, tu as la réponse, sans réciter depuis le début.</p>
<p>C'est l'avantage sur la chaîne : l'accès est <b>direct</b>. Pour aller au-delà de dix, ta table 00–99 est la même idée, en plus grand.</p>`,
    gen: () => [rnd(2), rnd(10)],
    run: ([way, i]) =>
      way
        ? askOne(`« ${PEGS[i]} »`, i + 1, `${i + 1} rime avec ${PEGS[i]}.`)
        : askOne(`La cheville du ${i + 1}`, PEGS[i], `${i + 1}, ${PEGS[i]}.`, {
            choices: shuf([PEGS[i], ...others(PEGS, PEGS[i])]),
          }),
  },
  {
    id: "radio",
    t: "L'alphabet radio",
    read: `<p>Une lettre seule est difficile à imaginer. L'alphabet radio donne un mot à chacune, le même dans le monde entier.</p>
<p>${RADIO.map((w) => `<b>${w[0]}</b>${w.slice(1)}`).join(", ")}.</p>
<h3>À quoi ça sert</h3><ul><li>Épeler un nom au téléphone sans erreur.</li><li>Retenir un code : KRT devient un kilo de riz, Roméo qui danse le tango dessus.</li><li>Avoir vingt-six chevilles de plus.</li></ul><p>Pour l'apprendre, pose-le dans un palais de vingt-six lieux, treize par jour.</p>`,
    gen: () => [rnd(26)],
    run: ([i]) =>
      askOne(RADIO[i][0], RADIO[i], `${RADIO[i][0]} : ${RADIO[i]}.`, {
        choices: shuf([RADIO[i], ...others(RADIO, RADIO[i])]),
      }),
    n: 20,
  },
  {
    id: "orthographe",
    t: "Une orthographe difficile",
    read: `<p>Tu ne rates pas tout le mot : tu rates une ou deux lettres. Travaille seulement cet endroit.</p>
<ol><li>Écris le mot juste et entoure la lettre qui te piège.</li><li>Trouve une petite histoire qui oblige cette lettre à être là.</li><li>Écris le mot trois fois en revoyant l'histoire.</li></ol>
<ul><li><b>Accueil</b> : le <b>u</b> passe devant le <b>e</b> pour ouvrir la porte à l'invité.</li><li><b>Mourir</b> n'a qu'un <b>r</b>, car on ne meurt qu'une fois ; <b>nourrir</b> en a deux, car on mange souvent.</li><li><b>Hémorragie</b> : le <b>h</b> au début, et deux <b>r</b> qui coulent.</li></ul>
<p>Garde une liste de tes dix mots pièges. Quand l'un est acquis, remplace-le.</p>`,
    quiz: [
      ["Quel mot est bien écrit ?", "accueil", "acceuil", "acueil"],
      ["Quel mot est bien écrit ?", "hémorragie", "hémoragie", "émorragie"],
      ["Quel mot est bien écrit ?", "mourir", "mourrir", "mourire"],
      [
        "Que travaille-t-on dans un mot difficile ?",
        "La lettre qui piège",
        "Le mot entier, vingt fois",
        "Sa définition",
      ],
    ],
  },
  {
    id: "capitales",
    t: "Pays et capitales",
    read: `<p>C'est un mariage de deux noms. Change chacun en image par le son, puis fais-les se rencontrer.</p>
<ul><li><b>Ghana, Accra</b> : un <b>gars</b> dont les mains débordent d'<b>accras</b>, les beignets.</li><li><b>Zambie, Lusaka</b> : un zombie qui fouille « le sac à » main.</li><li><b>Kenya, Nairobi</b> : une quenelle géante en <b>noir habit</b>.</li></ul>
<p>Plus c'est bête, mieux ça tient. Garde ta première idée, même mauvaise.</p>
<p>Range-les par région, dans un même quartier de ton palais. Interroge-toi dans les deux sens : du pays à la capitale, puis l'inverse.</p>`,
    gen: () => [rnd(CAPITALS.length)],
    run: ([i]) => {
      const [land, city] = CAPITALS[i];
      return askOne(esc(land), city, `${esc(land)} : ${esc(city)}.`, {
        text: 1,
        choices: shuf([
          city,
          ...others(
            CAPITALS.map((x) => x[1]),
            city,
          ),
        ]),
      });
    },
  },
  {
    id: "langue",
    t: "Le vocabulaire d'une langue",
    read: `<ol><li><b>Le son.</b> Trouve un mot français proche du mot étranger. En anglais, <i>bread</i> (pain) sonne comme « brède ».</li><li><b>Le sens.</b> Mets le son et le sens dans une même scène : une « bretelle » en mie de pain.</li><li><b>Le lieu.</b> Range par thème dans une ville que tu connais : la nourriture au marché, les verbes d'action au stade, les adjectifs au parc.</li></ol>
<h3>Le genre des noms</h3><p>Coupe ta ville en deux. Les masculins d'un côté du fleuve, les féminins de l'autre. Le lieu te donne le genre.</p>
<h3>Quels mots d'abord ?</h3><p>Les plus fréquents. Quelques centaines de mots reviennent sans cesse dans les conversations. Dix par jour avec révision valent mieux que cinquante sans.</p><p>Utilise-les dans une phrase le jour même : l'image ouvre la porte, l'usage la garde ouverte.</p>`,
    quiz: [
      [
        "Que cherches-tu d'abord pour un mot étranger ?",
        "Un mot connu qui sonne pareil",
        "Sa grammaire",
        "Son origine",
      ],
      [
        "Comment retenir le genre ?",
        "Par deux zones différentes de la ville",
        "Par la longueur du mot",
        "Par une couleur écrite",
      ],
      ["Combien de mots par jour ?", "Une dizaine, avec révision", "Cinquante, sans révision", "Un seul"],
    ],
    go: ["Ajouter ma liste de mots", "goBible"],
  },
  {
    id: "chemin",
    t: "Retenir un itinéraire",
    read: `<p>« Deuxième à gauche, à la pharmacie à droite, tout droit jusqu'au rond-point… » On l'entend une fois, et c'est perdu. Sauf avec des images.</p>
<ul><li><b>Gauche et droite</b> : choisis deux images pour toujours. Par exemple un <b>crabe</b> pour gauche et un <b>coq</b> pour droite.</li><li><b>Nombres</b> : tes chevilles. Deuxième = feu.</li><li><b>Repères</b> : le vrai repère, exagéré.</li></ul>
<p>« Deuxième à gauche » devient un crabe en feu. Pose chaque étape dans un petit palais. Puis marche en regardant tes images.</p>
<p>Répète aussi l'itinéraire à la personne qui te l'explique : tu vérifies et tu révises d'un seul coup.</p>`,
    quiz: [
      [
        "Avec ce code, un coq avec un roi signifie…",
        "troisième à droite",
        "deuxième à gauche",
        "troisième à gauche",
      ],
      [
        "Pourquoi répéter l'itinéraire à voix haute ?",
        "Pour vérifier et réviser",
        "Par politesse seulement",
        "Pour gagner du temps",
      ],
      ["Où ranger les étapes ?", "Dans un petit palais", "Dans une seule image", "Nulle part"],
    ],
  },
  {
    id: "appel",
    t: "Appels, courses et rendez-vous",
    read: `<h3>Pendant un appel</h3><p>À chaque point important, pose une image dans ton petit palais de poche. À la fin, reprends les points à voix haute : « Donc : mardi, 15 heures, avec le dossier. »</p>
<h3>Un rendez-vous</h3><p>Donne un lieu fixe à chaque jour de la semaine, dans l'ordre d'un trajet court. L'heure devient un nombre de ta table : 15 h 30, c'est l'image de 15, puis celle de 30. Dentiste mardi à 15 h : au lieu du mardi, ton image de 15 se fait arracher une dent.</p>
<h3>Une tâche à faire plus tard</h3><p>Accroche l'image à l'endroit où tu seras. Du pain à acheter ? Une baguette géante bloque la sortie du travail. En passant, tu la verras.</p>
<p>Pour ce qui touche à la santé, à l'argent ou à un examen, note aussi sur papier.</p>`,
    quiz: [
      [
        "Où accrocher une chose à faire en sortant du travail ?",
        "À la sortie du travail",
        "Dans ta chambre",
        "Dans un palais de compétition",
      ],
      ["Comment retenir 15 h 30 ?", "Par les images de 15 et de 30", "En le répétant", "Par sa forme"],
      [
        "À la fin d'un appel, il est utile de…",
        "reprendre les points à voix haute",
        "raccrocher vite",
        "tout réécouter",
      ],
    ],
  },
  {
    id: "histoires",
    t: "Blagues, histoires et livres lus",
    read: `<h3>Une blague</h3><p>On oublie rarement la fin d'une blague : on oublie qu'on la connaît. Garde pour chacune une seule image, celle du début, et pose-les toutes dans un même endroit, par exemple un café.</p>
<h3>Un roman, un récit de la Bible</h3><ul><li><b>Les personnages</b> : donne à chacun le visage d'un acteur ou d'un proche.</li><li><b>L'intrigue</b> : une image par chapitre, posée le long d'un trajet.</li><li><b>Le soir</b> : raconte le chapitre en trois phrases, sans regarder.</li></ul>
<p>Un livre de vingt chapitres tient dans vingt lieux. Tu peux alors dire ce qu'il y a au chapitre 12, et retrouver un passage vite.</p>
<p>C'est aussi une bonne préparation à la Bible : apprends d'abord le <b>résumé</b> de chaque chapitre d'un livre, puis les versets.</p>`,
    quiz: [
      ["Que garder d'une blague ?", "Une image de son début", "Son texte entier", "Le nom de son auteur"],
      ["Combien d'images par chapitre de roman ?", "Une", "Dix", "Aucune"],
      [
        "Avant les versets d'un livre de la Bible, il est utile…",
        "de savoir le résumé de chaque chapitre",
        "d'apprendre la fin",
        "de compter les mots",
      ],
    ],
  },
  {
    id: "culture",
    t: "Culture générale et jeux de questions",
    read: `<p>Un bon joueur de quiz n'a pas tout lu. Il a rangé ce qu'il a rencontré.</p>
<ol><li><b>Attrape.</b> Une chose nouvelle par jour : un mot, une date, un nom.</li><li><b>Change en image</b> le soir même, avec la question dans l'image. On te demandera « qui ? », donc relie l'œuvre à son auteur, pas l'inverse seulement.</li><li><b>Range par thème.</b> Un bâtiment par sujet : le musée pour l'art, le stade pour le sport.</li><li><b>Révise</b> avec les mêmes écarts que le reste.</li></ol>
<h3>L'actualité</h3><p>Chaque dimanche, choisis cinq nouvelles. Une image pour chacune, dans l'ordre. À la fin de l'année, tu gardes une frise que presque personne n'a.</p>`,
    quiz: [
      ["Quand changer une nouveauté en image ?", "Le soir même", "À la fin du mois", "Le jour du quiz"],
      ["Comment classer ?", "Un bâtiment par thème", "Par ordre alphabétique", "Par longueur"],
      [
        "Que relier pour répondre à « qui a écrit… ? »",
        "L'œuvre à son auteur",
        "L'auteur à sa date",
        "La date au pays",
      ],
    ],
    go: ["Ajouter une liste", "goBible"],
  },
  {
    id: "passe",
    t: "Retrouver un souvenir ancien",
    read: `<p>Un souvenir perdu a souvent juste perdu son chemin. On le retrouve par ses voisins.</p>
<ol><li>Choisis un lieu précis : ta classe de CM2, la cour de tes grands-parents.</li><li>Installe-toi dedans en pensée. Regarde les murs, puis la lumière.</li><li>Ajoute les autres sens : odeurs, bruits, voix.</li><li>Suis chaque détail qui arrive, sans juger. Il en amène un autre.</li></ol>
<p>Dix minutes par semaine suffisent. Cet exercice te donne aussi des palais neufs, déjà solides.</p>
<p><b>Attention :</b> la mémoire reconstruit. Un détail très net peut être faux. Pour un fait important, vérifie auprès d'un proche ou d'un document.</p>`,
    quiz: [
      ["Par quoi commencer ?", "Un lieu précis", "Une date", "Une question difficile"],
      [
        "Un souvenir très net est-il forcément exact ?",
        "Non, la mémoire reconstruit",
        "Oui, toujours",
        "Oui, s'il est ancien",
      ],
      ["Quel bénéfice en plus ?", "De nouveaux palais", "Moins de sommeil", "Des chiffres plus rapides"],
    ],
    go: ["Ajouter un palais", "goat"],
  },
  {
    id: "salle",
    t: "Une salle pleine de monde",
    read: `<p>Trente personnes à une formation : combien de noms ce soir ? Presque tous, si tu procèdes par rangées.</p>
<ol><li><b>Arrive tôt.</b> Tu rencontres les gens un par un, pas en foule.</li><li><b>Dix secondes par personne</b> : nom, trait, image fixée.</li><li><b>Tous les cinq</b>, reviens en arrière et redis les cinq noms.</li><li><b>Dans un coin calme</b>, refais tout le tour des yeux.</li><li><b>Le soir</b>, écris la liste de mémoire.</li></ol>
<p>Un nom t'échappe ? Dis simplement : « Rappelle-moi ton prénom ? » C'est une preuve d'intérêt, pas une honte.</p>
<p>Avec des patients ou des élèves, la mémoire aide le contact, mais l'identité se vérifie toujours sur le document.</p>`,
    quiz: [
      ["Quand revenir en arrière ?", "Tous les cinq noms", "Seulement à la fin", "Jamais"],
      [
        "Pourquoi arriver tôt ?",
        "Pour rencontrer les gens un par un",
        "Pour choisir sa place",
        "Pour partir tôt",
      ],
      [
        "Un patient à identifier : que fait-on ?",
        "On vérifie sur le document",
        "On se fie à son visage",
        "On demande au voisin",
      ],
    ],
    go: ["Noms et visages, 5 minutes", "chset:no"],
  },
  {
    id: "grille",
    t: "La grille : tableaux, cartes et schémas",
    read: `<p>Un palais retient un ordre. Une grille retient une <b>position</b>.</p>
<ol><li>Pose une grille sur l'image : lettres en haut, chiffres à gauche.</li><li>Chaque case a un nom : B3.</li><li>Change ce nom en une image : l'alphabet radio pour la lettre, une cheville pour le chiffre. B3 : un « bravo » crié par un roi.</li><li>Accroche à cette image ce qui se trouve dans la case.</li></ol>
<p>Pour un schéma du corps, une carte de région ou un tableau de cours, quatre colonnes et quatre lignes suffisent souvent.</p>
<h3>Vérifier</h3><p>Redessine sur feuille blanche, sans regarder. Compare. Refais seulement les cases fausses.</p>`,
    quiz: [
      ["Que retient une grille ?", "Des positions", "Des sons", "Des dates"],
      ["Comment vérifier un schéma ?", "Le redessiner de mémoire", "Le regarder longtemps", "Le colorier"],
      ["Que refaire après la comparaison ?", "Les cases fausses", "Toute la grille", "Rien"],
    ],
  },
  {
    id: "formules",
    t: "Formules et symboles",
    read: `<p>Une formule est une petite phrase écrite avec des signes. Donne une image fixe à chaque signe, puis raconte.</p>
<ul><li><b>+</b> : une infirmière avec sa croix. <b>−</b> : un couteau qui coupe. <b>×</b> : des ciseaux. <b>÷</b> : un pont, avec un dessus et un dessous. <b>=</b> : des rails.</li><li><b>Lettres</b> : l'alphabet radio, ou l'objet que la lettre représente.</li><li><b>Carré</b> : l'objet est posé sur une boîte.</li></ul>
<p>Aire du disque, π × r² : une tarte découpée aux ciseaux, avec un rayon de vélo planté dans une boîte.</p>
<h3>D'abord comprendre</h3><p>Refais la formule sur un petit exemple. Vérifie les unités. L'image sert le jour où le trou de mémoire arrive ; la compréhension sert tous les autres jours.</p>
<p>Un calcul de dose se vérifie toujours sur le protocole.</p>`,
    quiz: [
      [
        "Que faire avant de mettre une formule en images ?",
        "La comprendre sur un exemple",
        "La recopier dix fois",
        "Choisir un palais",
      ],
      ["Que représente le pont dans ce code ?", "La division", "L'addition", "L'égalité"],
      [
        "Pourquoi des images fixes pour les signes ?",
        "Pour ne pas les réinventer à chaque fois",
        "Pour faire joli",
        "Pour aller plus lentement",
      ],
    ],
  },
];

const LECTURE = [
  {
    id: "oeil",
    t: "Comment l'œil lit",
    speed: 1,
    read: `<p>L'œil ne glisse pas sur la ligne : il saute. À chaque arrêt, il saisit un ou deux mots, puis repart. On lit donc plus vite de trois façons : moins d'arrêts, des arrêts plus courts, moins de retours en arrière.</p>
<h3>Mesure-toi d'abord</h3><p>Lis à ta vitesse normale avec le test ci-dessous. Il compte tes mots par minute, puis te pose trois questions sur le texte. Un résultat ne compte que si tu as compris.</p>
<h3>Les vrais ordres de grandeur</h3><p>Un adulte lit autour de 200 à 300 mots par minute. L'entraînement aide surtout à perdre de mauvaises habitudes. Les promesses de plusieurs milliers de mots par minute avec tout compris ne sont pas confirmées par la recherche.</p>`,
    quiz: [
      [
        "Que fait l'œil sur une ligne ?",
        "Il saute d'arrêt en arrêt",
        "Il glisse sans s'arrêter",
        "Il lit de droite à gauche",
      ],
      [
        "Quand un résultat de vitesse compte-t-il ?",
        "Quand le texte est compris",
        "Quand il dépasse 500",
        "Toujours",
      ],
      [
        "Vitesse courante d'un adulte ?",
        "200 à 300 mots par minute",
        "50 mots par minute",
        "2 000 mots par minute",
      ],
    ],
  },
  {
    id: "guide",
    t: "Le doigt guide et les retours",
    speed: 1,
    read: `<p>Une bonne part du temps se perd à relire une phrase qu'on vient de lire. La cause est presque toujours l'attention qui part.</p>
<h3>Le guide</h3><p>Fais glisser un doigt ou un stylo sous la ligne, sans jamais revenir. L'œil suit. Va un tout petit peu plus vite que ton confort.</p>
<h3>L'exercice, 10 minutes</h3><ol><li>Deux minutes à vitesse normale. Marque où tu arrives.</li><li>Relis le même passage en une minute et demie.</li><li>Puis en une minute, même si tu comprends mal.</li><li>Reprends un texte neuf à une vitesse confortable : elle a souvent monté.</li></ol>
<h3>La voix intérieure</h3><p>On prononce les mots dans sa tête. C'est normal, et utile pour un texte difficile. Baisse-la seulement pour les textes simples.</p>`,
    quiz: [
      [
        "À quoi sert le doigt ?",
        "À empêcher les retours en arrière",
        "À lire à voix haute",
        "À compter les lignes",
      ],
      [
        "Faut-il supprimer la voix intérieure ?",
        "Non, surtout pas pour un texte difficile",
        "Oui, toujours",
        "Oui, le matin",
      ],
      [
        "Première cause des relectures ?",
        "L'attention qui part",
        "Des lettres trop petites",
        "Des mots trop longs",
      ],
    ],
  },
  {
    id: "groupes",
    t: "Voir des groupes de mots",
    speed: 1,
    read: `<p>Au lieu de lire « le / chat / dort / sur / le / lit », vois « le chat dort » puis « sur le lit ». Deux arrêts au lieu de six, et le sens arrive entier.</p>
<h3>Trois exercices</h3><ul><li><b>Les colonnes.</b> Lis des colonnes étroites, comme un journal, avec un seul arrêt par ligne.</li><li><b>Les marges.</b> Commence chaque ligne au deuxième mot et finis à l'avant-dernier : le bord de l'œil fait le reste.</li><li><b>L'éclair.</b> Découvre une ligne une seconde, cache-la, redis-la.</li></ul>
<p>Cinq minutes par jour, puis un vrai texte. Mesure une fois par semaine, avec les questions.</p>`,
    quiz: [
      [
        "Quel est le but ?",
        "Saisir un groupe de mots par arrêt",
        "Sauter une ligne sur deux",
        "Lire sans bouger la tête",
      ],
      ["Que travaille l'exercice des marges ?", "Le bord du regard", "La mémoire des chiffres", "La voix"],
      ["Quand mesurer sa vitesse ?", "Une fois par semaine", "Dix fois par jour", "Une fois par an"],
    ],
  },
  {
    id: "vitesses",
    t: "Choisir sa vitesse",
    speed: 1,
    read: `<p>Un bon lecteur ne lit pas tout vite. Il change de vitesse selon son but.</p>
<ul><li><b>Survol</b> : titres, débuts de paragraphes, schémas. But : savoir de quoi il s'agit.</li><li><b>Recherche</b> : tu cherches un mot ou un chiffre, tu ignores le reste.</li><li><b>Lecture normale</b> : comprendre l'ensemble.</li><li><b>Étude</b> : lentement, avec arrêts, questions et images.</li></ul>
<p>Avant d'ouvrir un livre, demande-toi : « Qu'est-ce que je viens chercher ? » La réponse choisit la vitesse. Un cours demande un survol, puis une étude. Un verset à retenir demande la vitesse la plus lente de toutes.</p>`,
    quiz: [
      ["Tu cherches une date dans un chapitre. Quelle vitesse ?", "Recherche", "Étude", "Normale"],
      ["Comment lire un cours ?", "Survol, puis étude", "Une fois, très vite", "À l'envers"],
      [
        "Que se demander avant de lire ?",
        "Ce que je viens chercher",
        "Combien de pages il y a",
        "Qui a imprimé le livre",
      ],
    ],
  },
  {
    id: "carte",
    t: "La carte d'idées",
    read: `<ol><li>Feuille en largeur. Le sujet au centre, avec un dessin.</li><li>Quatre à sept grosses branches : les grandes parties. Une couleur chacune.</li><li>Un seul mot par trait. Un mot-clé appelle toute l'idée.</li><li>De petits dessins, des flèches entre les branches.</li><li>Numérote les branches si l'ordre compte.</li></ol>
<h3>Pourquoi ça aide</h3><p>Tu dois choisir, relier et placer. Ce travail-là fait la mémoire, plus que le résultat. Une carte trouvée toute prête aide beaucoup moins.</p>
<h3>Réviser avec elle</h3><p>Le lendemain, redessine-la sur feuille blanche. Ouvre l'original, complète d'une autre couleur. Cette couleur montre ce qu'il faut revoir.</p>
<p>Dans un palais, une carte tient en un lieu par branche.</p>`,
    quiz: [
      ["Combien de mots par trait ?", "Un", "Une phrase", "Dix"],
      ["Quelle carte aide le plus ?", "Celle que tu fais toi-même", "Une carte imprimée", "Celle d'un ami"],
      ["Que montre l'autre couleur le lendemain ?", "Ce qu'il faut revoir", "Ce que tu sais", "Les titres"],
    ],
  },
  {
    id: "etude",
    t: "La méthode d'étude complète",
    read: `<p>Toutes les techniques, dans un seul ordre, pour un gros chapitre.</p>
<ol><li><b>Se préparer, 3 min.</b> Compte à rebours. Téléphone loin. But de la séance en une phrase.</li><li><b>Survoler, 5 min.</b> Titres, schémas, conclusion. Écris trois questions.</li><li><b>Lire, 20 min.</b> Avec le guide. Un trait au crayon devant l'important.</li><li><b>Carte, 10 min.</b> D'abord de mémoire, puis avec le livre.</li><li><b>Images, 15 min.</b> Seulement pour l'exact : listes, valeurs, noms.</li><li><b>Raconter, 5 min.</b> Debout, à voix haute, comme à un élève.</li><li><b>Programmer</b> les révisions : demain, une semaine, un mois.</li></ol>
<p>Coupe avec une pause après la lecture. Un chapitre par jour bien fait dépasse vite trois chapitres relus.</p>`,
    quiz: [
      [
        "Que fait-on juste après la lecture ?",
        "La carte, d'abord de mémoire",
        "On relit",
        "On passe au chapitre suivant",
      ],
      [
        "Pour quoi faire des images ?",
        "Pour ce qui doit être exact",
        "Pour chaque phrase",
        "Pour les titres seulement",
      ],
      ["Dernière étape ?", "Programmer les révisions", "Souligner", "Ranger le livre"],
      ["Raconter à voix haute sert à…", "découvrir les trous", "aller plus vite", "se reposer"],
    ],
    go: ["Commencer par la concentration", "ccgo"],
  },
];

/* ---------- calcul mental ---------- */
const roundTo = (x, n) => Math.round(x / n) * n;
const MENTAL = [
  {
    id: "plus",
    t: "Additionner de gauche à droite",
    read: `<p>À l'école, on commence par les unités, sur papier. De tête, commence par le plus gros : tu connais tout de suite l'ordre de grandeur, et tu n'as qu'un nombre à retenir.</p>
<p>358 + 267 : 358 + 200 = 558. 558 + 60 = 618. 618 + 7 = 625.</p>
<p>Dis seulement les résultats : « 558, 618, 625 ».</p>
<p><b>Raccourci :</b> si un nombre est proche d'une centaine, arrondis puis corrige. 345 + 198 : 345 + 200 − 2 = 543.</p>`,
    gen: (k) => (k < 3 ? [numberOf(2), numberOf(2)] : [numberOf(3), numberOf(3)]),
    run: ([a, b]) => {
      const d = digitsOf(b),
        steps = [];
      let sum = a;
      d.forEach((x, i) => {
        const part = x * 10 ** (d.length - 1 - i);
        if (part) steps.push({ say: `${sum} + ${part} = ${sum + part}.`, out: String((sum += part)) });
      });
      return { head: `${a} + ${b}`, steps, ans: [a + b] };
    },
    free: [
      ["Premier nombre", 5],
      ["Second nombre", 5],
    ],
  },
  {
    id: "moins",
    t: "Soustraire en montant",
    read: `<p>Une soustraction est une distance. Au lieu de retirer, <b>monte</b> du petit nombre vers le grand, par étapes rondes. C'est ainsi qu'on rend la monnaie.</p>
<p>503 − 268 : de 268 à 270, 2. De 270 à 300, 30. De 300 à 503, 203. Total 235.</p>
<p>Il n'y a jamais de retenue à emprunter.</p>`,
    gen: () => {
      const b = 100 + rnd(700);
      return [b + 30 + rnd(900 - b), b];
    },
    run: ([a, b]) => {
      const steps = [];
      let at = b,
        sum = 0;
      for (const goal of [Math.ceil(b / 10) * 10, Math.ceil(b / 100) * 100, a]) {
        if (goal <= at || goal > a) continue;
        steps.push({
          say: `De ${at} à ${goal} : ${goal - at}. Total ${sum + goal - at}.`,
          out: String((sum += goal - at)),
        });
        at = goal;
      }
      return { head: `${a} − ${b}`, steps, ans: [a - b] };
    },
  },
  {
    id: "coupe",
    t: "Multiplier en coupant",
    read: `<p>Coupe un nombre en dizaines et unités, multiplie chaque morceau, additionne. Le plus gros d'abord.</p>
<p>47 × 6 : 40 × 6 = 240, 7 × 6 = 42, total 282.</p>
<p><b>Ou arrondis :</b> 49 × 7, c'est 50 × 7 moins 7, donc 343.</p>
<p><b>Ou change les morceaux :</b> 35 × 16 = 70 × 8 = 560. On double l'un, on prend la moitié de l'autre.</p>`,
    gen: () => [12 + rnd(87), 3 + rnd(7)],
    run: ([a, b]) => {
      const ten = Math.floor(a / 10) * 10,
        unit = a % 10;
      if (unit >= 8)
        return {
          head: `${a} × ${b}`,
          steps: [
            { say: `J'arrondis ${a} à ${ten + 10} : ${ten + 10} × ${b} = ${(ten + 10) * b}.` },
            {
              say: `J'ai compté ${10 - unit} fois ${b} de trop : ${(ten + 10) * b} − ${(10 - unit) * b} = ${a * b}.`,
              out: String(a * b),
            },
          ],
          ans: [a * b],
        };
      return {
        head: `${a} × ${b}`,
        steps: [
          { say: `${ten} × ${b} = ${ten * b}.`, out: String(ten * b) },
          { say: `${unit} × ${b} = ${unit * b}. ${ten * b} + ${unit * b} = ${a * b}.`, out: String(a * b) },
        ],
        ans: [a * b],
      };
    },
    free: [
      ["Nombre à deux chiffres", 2],
      ["Multiplicateur", 1],
    ],
  },
  {
    id: "cent",
    t: "Multiplier près de 100",
    read: `<p>Deux nombres juste sous 100 se multiplient en trois secondes.</p>
<p>97 × 94 : il manque 3 et 6.</p><ol><li>Croise : 97 − 6 = 91 (ou 94 − 3, c'est pareil). C'est le début.</li><li>Multiplie les manques : 3 × 6 = 18. C'est la fin, sur deux chiffres.</li></ol><p>Résultat 9 118.</p>
<p>Si le produit des manques est petit, mets un zéro : 99 × 97 donne 96 et 03, donc 9 603. S'il atteint 100, ajoute la centaine au début.</p>
<p>Juste au-dessus de 100, on ajoute : 104 × 107 donne 111 et 28, donc 11 128.</p>`,
    gen: () => (rnd(3) ? [88 + rnd(12), 88 + rnd(12)] : [101 + rnd(11), 101 + rnd(11)]),
    run: ([a, b]) => {
      const low = a < 100,
        p = Math.abs(100 - a),
        q = Math.abs(100 - b),
        front = low ? a - q : a + q;
      return {
        head: `${a} × ${b}`,
        steps: [
          { say: `${low ? "Il manque" : "Il y a en trop"} ${p} et ${q}.` },
          { say: `Début : ${a} ${low ? "−" : "+"} ${q} = ${front}.`, out: String(front) },
          {
            say: `Fin : ${p} × ${q} = ${pad(p * q)}${p * q > 99 ? ", la centaine passe au début" : ", sur deux chiffres"}.`,
            out: String(a * b),
          },
        ],
        ans: [a * b],
      };
    },
  },
  {
    id: "carres",
    t: "Carrés de tête, par le nombre rond",
    read: `<p>Pour 47², éloigne-toi de la même distance des deux côtés, jusqu'à un nombre rond.</p>
<p>47 + 3 = 50, et 47 − 3 = 44. 50 × 44 = 2 200. Ajoute 3² = 9 : 2 209.</p>
<p>Pourquoi ? (x + d)(x − d) = x² − d². Il suffit de rendre d².</p>
<p>Choisis toujours la dizaine la plus proche. Si le nombre finit par 5, garde la règle déjà vue : 65² = 6 × 7, puis 25.</p>`,
    gen: () => {
      let x;
      do x = 13 + rnd(85);
      while (x % 10 === 0);
      return [x];
    },
    run: ([x]) => {
      const near = roundTo(x, 10),
        d = Math.abs(near - x),
        far = 2 * x - near;
      return {
        head: `${x}²`,
        steps: [
          { say: `${near} est à ${d}. De l'autre côté : ${far}.` },
          { say: `${near} × ${far} = ${near * far}.`, out: String(near * far) },
          { say: `J'ajoute ${d} × ${d} = ${d * d} : ${x * x}.`, out: String(x * x) },
        ],
        ans: [x * x],
      };
    },
    free: [["Ton nombre", 2]],
  },
  {
    id: "pourcent",
    t: "Pourcentages",
    read: `<p>Tout part de deux gestes : <b>10 %</b>, on décale d'un rang ; <b>1 %</b>, on décale de deux.</p>
<p>35 % de 240 : 10 % = 24. 30 % = 72. 5 % = 12. Total 84.</p>
<p><b>Le retournement :</b> 16 % de 50 est égal à 50 % de 16, donc 8. Choisis toujours le sens facile.</p>
<p><b>Une hausse puis une baisse</b> de 20 % ne reviennent pas au départ : 100 devient 120, puis 96.</p>`,
    gen: () => [5 * (1 + rnd(18)), 20 * (2 + rnd(45))],
    run: ([p, x]) => {
      const ten = x / 10,
        tens = Math.floor(p / 10),
        steps = [{ say: `10 % de ${x} = ${ten}.`, out: String(ten) }];
      if (tens > 1)
        steps.push({ say: `${tens * 10} % : ${tens} × ${ten} = ${tens * ten}.`, out: String(tens * ten) });
      if (p % 10)
        steps.push({
          say: `5 %, la moitié de 10 % : ${ten / 2}. ${tens ? `Total ${tens * ten} + ${ten / 2} = ${(p * x) / 100}.` : ""}`,
          out: String((p * x) / 100),
        });
      return { head: `${p} % de ${x}`, steps, ans: [(p * x) / 100] };
    },
  },
  {
    id: "divisible",
    t: "Divisible par 3, 4, 6, 8, 9 ou 11 ?",
    read: `<ul><li><b>3 et 9</b> : la somme des chiffres est divisible par 3, ou par 9.</li><li><b>4</b> : les deux derniers chiffres le sont.</li><li><b>8</b> : les trois derniers chiffres le sont.</li><li><b>6</b> : le nombre est pair et divisible par 3.</li><li><b>11</b> : la différence des sommes, un chiffre sur deux, est 0 ou un multiple de 11.</li></ul>
<p>2 748 : 2 + 7 + 4 + 8 = 21, donc divisible par 3, pas par 9. 48 est divisible par 4. Il est pair : divisible par 6 aussi.</p>`,
    gen: () => {
      const d = pick([3, 4, 6, 8, 9, 11]),
        x = numberOf(4);
      return [rnd(2) ? x - (x % d) + (x - (x % d) < 1000 ? d : 0) : x, d];
    },
    run: ([x, d]) => {
      const total = digitsOf(x).reduce((a, b) => a + b, 0),
        why = {
          3: `Somme des chiffres : ${total}.`,
          9: `Somme des chiffres : ${total}.`,
          4: `Deux derniers chiffres : ${pad(x % 100)}.`,
          8: `Trois derniers chiffres : ${x % 1000}.`,
          6: `${x % 2 ? "Impair" : "Pair"}, somme des chiffres ${total}.`,
          11: `Un chiffre sur deux : ${explain11(x)}.`,
        }[d],
        ans = x % d ? "Non" : "Oui";
      return {
        head: `${fmt(x)} divisible par ${d} ?`,
        steps: [{ say: `${why} ${ans}.` }],
        ans: [ans],
        choices: ["Oui", "Non"],
      };
    },
  },
];
