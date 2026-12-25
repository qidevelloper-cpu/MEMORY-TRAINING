/* Figures de style, 3e partie : les leçons, fabriquées à partir des fiches, puis quatre leçons de méthode.
   PIEGES : figures que l'on confond. « phrase || bonne réponse | mauvaise | mauvaise ## raison ». Ajouter à la fin d'une liste. */
const PIEGES = {
  images: `
Tes yeux brillent comme des étoiles. || comparaison | métaphore | personnification ## Il y a le mot-outil « comme ».
Tes yeux sont des étoiles. || métaphore | comparaison | allégorie ## Même image, sans mot-outil.
La mer caresse le sable. || personnification | comparaison | allégorie ## Caresser est un geste humain.
La Famine, maigre femme aux longs doigts, entre dans chaque case et compte les enfants. || allégorie | comparaison | métaphore filée ## Une idée devient un personnage dans une scène.
Ce livre est une porte : je l'ouvre, je passe le seuil, je découvre une chambre inconnue. || métaphore filée | comparaison | allégorie ## La même image continue : ouvrir, seuil, chambre.`,
  remplacer: `
Il a bu toute la bouteille. || métonymie | synecdoque | périphrase ## Le contenant pour le contenu : le vin n'est pas une partie de la bouteille.
Trente voiles entrent dans le port. || synecdoque | métonymie | antonomase ## La voile est une partie du bateau.
C'est un vrai Hercule. || antonomase | périphrase | synecdoque ## Un nom propre devient un nom commun.
Le meilleur ami de l'homme aboie. || périphrase | antonomase | synecdoque ## Plusieurs mots pour dire : le chien.
Londres a signé l'accord. || métonymie | antonomase | périphrase ## La ville pour le gouvernement qui s'y trouve.`,
  opposer: `
Un petit géant || oxymore | antithèse | ironie ## Les deux mots contraires sont collés.
Le jour il dort, la nuit il travaille. || antithèse | oxymore | antiphrase ## Les contraires sont dans deux parties de la phrase.
Tu as eu 2 sur 20 ? Félicitations ! || antiphrase | paradoxe | oxymore ## On dit le contraire de ce qu'on pense.
Moins on possède, plus on est riche. || paradoxe | antiphrase | ironie ## L'idée choque, mais elle est pensée sérieusement.
Le ministre a tout prévu, sauf la pluie, la foule, la panne et la fuite. || ironie | paradoxe | oxymore ## Le faux éloge se moque sur toute la phrase.`,
  amplifier: `
Il marche, il court, il s'envole. || gradation | énumération | hyperbole ## Chaque mot est plus fort que le précédent.
Les cinq sens sont la vue, l'ouïe, l'odorat, le goût et le toucher. || énumération | gradation | hyperbole ## On cite les éléments d'un tout, dans un ordre calme.
Partout du sable, dans les lits, les cheveux, les verres, les chaussures, les livres, le pain… || accumulation | gradation | hyperbole ## On entasse sans ordre ni fin.
Ce bus met trois siècles à venir. || hyperbole | gradation | énumération ## On exagère la durée.`,
  attenuer: `
Ce n'est pas un mauvais élève. (il est excellent) || litote | euphémisme | prétérition ## On dit moins pour faire entendre plus.
Il est parti pour un monde meilleur. || euphémisme | litote | ellipse ## On adoucit l'idée de la mort.
Je ne dirai rien de ses dettes. || prétérition | réticence | litote ## On annonce le silence, et on parle quand même.
Encore un mot et je… || réticence | prétérition | ellipse ## La phrase s'arrête sur une menace.
Moi, président ? Jamais. || ellipse | réticence | prétérition ## Les mots absents se devinent : je ne serai jamais président.`,
  repeter: `
Paris brûlé, Paris brisé, Paris martyrisé || anaphore | épiphore | anadiplose ## Le mot répété est en tête.
Il veut la terre, il achète la terre, il mourra pour la terre. || épiphore | anaphore | anadiplose ## Le mot répété est à la fin.
Il prit la route. La route était longue. || anadiplose | épiphore | anaphore ## La fin d'une phrase devient le début de la suivante.
Grand pour les petits, petit pour les grands || chiasme | parallélisme | anadiplose ## Les éléments se croisent : AB, BA.
Le matin je cours, le soir je lis. || parallélisme | chiasme | épiphore ## Même ordre deux fois : AB, AB.`,
  sons: `
Le lac limpide luit au loin. || allitération | onomatopée | paronomase ## La lettre l est une consonne.
Tout doux, coucou, voici le loup sous le houx. || assonance | allitération | onomatopée ## Le son « ou » est une voyelle.
Bzzz ! La mouche passe. || onomatopée | paronomase | assonance ## Un seul mot imite le bruit.
Comparaison n'est pas raison. || paronomase | onomatopée | allitération ## Deux mots se ressemblent par le son.
Le train roule, tressaute, martèle ses rails, traverse la terre et tremble. || harmonie imitative | paronomase | onomatopée ## Toute la phrase fait entendre le train, pas un seul mot.`,
  phrase: `
Il a de l'or, et des terres, et des amis, et des soucis. || polysyndète | asyndète | parataxe ## Le mot « et » revient plus que nécessaire.
Il a tout vendu : maison, voiture, bijoux, souvenirs. || asyndète | polysyndète | inversion ## Pas de « et » avant le dernier mot.
J'ai faim. Tu manges. Je regarde. || parataxe | polysyndète | inversion ## Les phrases se suivent, le lien logique manque.
À quoi bon pleurer ? || interrogation oratoire | apostrophe | inversion ## La réponse est évidente : cela ne sert à rien.
Ô nuit, garde mon secret ! || apostrophe | interrogation oratoire | inversion ## On s'adresse directement à la nuit.
Du ciel tombaient des cendres. || inversion | asyndète | apostrophe ## Le sujet « des cendres » suit le verbe.`,
  images2: `
Une bretelle d'autoroute || catachrèse | symbole | prosopopée ## La langue n'a pas d'autre nom pour cette route.
Il est rouge comme une tomate. || cliché | catachrèse | symbole ## Image usée, tout le monde l'a déjà dite.
Le cœur dessiné sur une lettre, pour l'amour || symbole | catachrèse | parabole ## Un signe reconnu de tous représente une idée.
Ce patron traite ses employés comme de vieux outils : il les use, puis les jette. || réification | parabole | symbole ## Des personnes deviennent des choses.
Ô morts de la patrie, levez-vous et dites-leur : nous sommes tombés pour vous ! || prosopopée | catachrèse | réification ## Les morts sont appelés et parlent.`,
  remplacer2: `
Elle essuya une larme fatiguée. || hypallage | énallage | pronomination ## C'est la femme qui est fatiguée, pas la larme.
On se calme ! dit le maître aux élèves. || énallage | hypallage | métalepse ## « On » remplace « vous ».
Le vainqueur d'Austerlitz || pronomination | énallage | hyponymie ## Un exploit célèbre désigne Napoléon.
Ses yeux se sont fermés pour toujours. || métalepse | pronomination | hyponymie ## On montre une conséquence de la mort.
Donne-moi un Bic. || hyponymie | pronomination | abstraction ## La marque remplace « un stylo ».
La douceur de sa voix nous endormait. (sa voix douce) || abstraction | pronomination | énallage ## L'adjectif est devenu un nom.`,
  relier2: `
Il a perdu son temps et son parapluie. || attelage | syllepse | hendiadys ## Un abstrait et un concret dépendent du même verbe.
L'un choisit la mer, l'autre la montagne. || zeugme | syllepse | hendiadys ## Le verbe « choisit » n'est dit qu'une fois.
Ce pêcheur a le mal de mer : il n'a plus de poisson, il est à sec. || syllepse | hendiadys | zeugme ## « À sec » a deux sens à la fois : sans eau et sans argent.
Il respirait la forêt et le parfum. (le parfum de la forêt) || hendiadys | syllepse | brachylogie ## Un seul groupe attendu est coupé en deux noms.`,
  repeter2: `
Vite, vite, vite, fuyons ! || palillogie | symploque | épanadiplose ## Répétition immédiate.
Toi, tu ris de moi ; toi, tu vis de moi. || symploque | palillogie | concaténation ## Même début et même fin.
Le travail donne l'argent, l'argent donne le temps, le temps donne la paix. || concaténation | symploque | palillogie ## La reprise continue comme une chaîne.
Rien ne vaut ce rien. || épanalepse | symploque | concaténation ## Une seule phrase commence et finit par le même mot.`,
  mots2: `
Ceux qui vivent sont ceux qui luttent pour vivre. || polyptote | réversion | diaphore ## Le verbe vivre change de forme.
Un pour tous, tous pour un. || réversion | polyptote | dérivation ## Les mêmes mots reviennent dans l'ordre inverse.
Le marcheur marche une longue marche. || dérivation | réversion | diaphore ## Plusieurs mots différents de la même famille.
Il y a ami et ami. || diaphore | réversion | dérivation ## Le deuxième « ami » a un sens plus fort.
Le tour du monde a fait plus d'un tour à ce voyageur, qui connaît des tours de cartes. || antanaclase | réversion | dérivation ## Le mot « tour » change de sens.`,
  redire2: `
Sortir dehors || périssologie | tautologie | lapalissade ## Erreur courante, sans aucun effet voulu.
Une promesse est une promesse. || tautologie | périssologie | lapalissade ## La chose est définie par elle-même.
S'il pleut, le sol sera mouillé par la pluie. || lapalissade | tautologie | pléonasme ## L'évidence fait sourire.
Je l'ai touché de mes mains, de mes propres mains ! || pléonasme | lapalissade | tautologie ## Le mot en trop est voulu : il insiste.
Il est ruiné ; il n'a plus un sou. || redondance | tautologie | lapalissade ## La même idée dans deux phrases.`,
  rompre2: `
En ouvrant la porte, le chat s'est enfui. || anacoluthe | tmèse | digression ## Ce n'est pas le chat qui ouvre : la construction change en route.
Demain nous irons… Regarde, un avion ! || aposiopèse | tmèse | parembole ## Un silence, puis un autre sujet.
Ce garçon, je vous l'avoue, m'inquiète. || parembole | tmèse | aposiopèse ## Une remarque glissée dans la phrase.
Lors donc que vous viendrez || tmèse | parembole | anacoluthe ## « Lorsque » est coupé en deux.`,
  deplacer2: `
Mes clés, je les ai perdues. || dislocation | hyperbate | hystérologie ## Le nom détaché est repris par « les ».
Elle a chanté toute la nuit, et dansé. || hyperbate | dislocation | synchise ## La phrase semblait finie.
Enfiler son pantalon et son caleçon || hystérologie | dislocation | hyperbate ## Le second geste est dit avant le premier.
J'ai vendu une chaise à une femme aux pieds cassés. || amphibologie | hystérologie | synchise ## Deux lectures : les pieds de la chaise ou de la femme.
De la porte, ouvre, s'il te plaît, vite, la clé, prends. || synchise | dislocation | amphibologie ## Tout l'ordre est bouleversé.`,
  ironiser2: `
Vous êtes impossible : toujours le premier ! || astéisme | chleuasme | épitrope ## Un compliment déguisé en reproche.
Je ne suis bon à rien, vous le savez bien… || chleuasme | astéisme | épitrope ## Il attend qu'on lui dise le contraire.
Vas-y, réponds encore à ta mère, continue ! || épitrope | astéisme | hypocorisme ## Une fausse permission pour faire honte.
Écrire un vrai faux Hugo, sans se moquer || pastiche | parodie | astéisme ## On imite le style, sans caricature.
Demain, dès l'aube, à l'heure où sonne mon réveil, je me rendormirai. || parodie | pastiche | épitrope ## On détourne un texte connu pour rire.`,
  amplifier2: `
Il traverserait un mur en soufflant dessus. || adynaton | circonlocution | bathos ## Contre les lois de la nature.
Elle a tout : la jeunesse, le talent, la gloire et un rhume. || bathos | métabole | adynaton ## La série monte, puis tombe.
Il était fatigué, épuisé, éreinté, exténué. || métabole | bathos | circonlocution ## Des synonymes à la suite.
Disons que le rendez-vous pourrait, si rien ne change, ne pas tout à fait avoir lieu. || circonlocution | métabole | adynaton ## On tourne autour de : il est annulé.`,
  raisonner2: `
C'est une erreur, que dis-je, une catastrophe ! || épanorthose | subjection | apposition ## On corrige ce qu'on vient de dire.
Ce n'est pas du bruit, c'est de la musique. || antéisagoge | subjection | enthymémisme ## D'abord ce que ce n'est pas, puis ce que c'est.
Où est la solution ? Dans vos mains. || subjection | épanorthose | apposition ## L'orateur répond à sa question.
Il transpire : il a donc couru. || enthymémisme | antéisagoge | subjection ## Une étape du raisonnement manque.
Yao, forgeron du village, ouvrit la porte. || apposition | enthymémisme | subjection ## Un groupe entre virgules qualifie Yao.`,
  sons3: `
Cent fois sans sang, il s'en souvient. || homophonie | contrepèterie | homéotéleute ## Même son, orthographes différentes.
Une pièce de tissu, une tisse de pièçu || contrepèterie | homéotéleute | homophonie ## Des sons ont changé de place.
Patiemment, sagement, longuement || homéotéleute | homophonie | contrepèterie ## Même suffixe à la fin des mots.
Être au foot et au moulin (pour : au four) || à-peu-près | homéotéleute | paréchème ## Un mot ressemblant déforme une formule connue.`,
  couper3: `
Cain pour copain || aphérèse | apocope | épenthèse ## Le début est tombé.
Photo pour photographie || apocope | aphérèse | paragoge ## La fin est tombée.
Bjour pour bonjour || syncope | paragoge | épenthèse ## Le milieu est tombé.
Rénumérer pour rémunérer || métathèse | aphérèse | apocope ## Le n et le m se sont échangés.`,
  creer3: `
Adulescent || mot-valise | archaïsme | verlan ## Adulte et adolescent.
Teuf pour fête || verlan | archaïsme | mot-valise ## Les sons sont inversés.
Icelui, jadis, maint guerrier || archaïsme | néologisme | mot-valise ## Des mots sortis de l'usage.
C'est le must du week-end, very good ! || pérégrinisme | archaïsme | verlan ## Des mots sentis comme étrangers.
Écoute-moi cette histoire ! || explétion | archaïsme | verlan ## « Moi » peut disparaître sans rien changer.`,
  lettres3: `
Rêver || palindrome | anagramme | acrostiche ## Se lit dans les deux sens.
Parisien et aspirine || anagramme | palindrome | lipogramme ## Les mêmes lettres, dans un autre ordre.
Un sonnet dont les initiales forment MARIE || acrostiche | calligramme | anagramme ## On lit les premières lettres de haut en bas.
Un poème en forme de cœur || calligramme | acrostiche | pangramme ## Les mots dessinent.`,
  rares3: `
L'or attire les voleurs, et le miel les mouches. || adjonction | sermocination | concetti ## Le verbe « attire » n'est pas redit dans la proposition ajoutée.
La pluie noie les champs, emporte les ponts, coupe les routes. || disjonction | sermocination | mythe ## « La pluie » n'est dite qu'une fois pour trois verbes.
Le miroir répondit : regarde-toi mieux. || sermocination | adjonction | mythe ## Un objet prend la parole.
L'histoire de Pandore, dont la boîte libéra les maux || mythe | sermocination | concetti ## Un récit fabuleux qui explique le monde.`,
};
const figArticle = (f) => (f.sex === "m" ? "masculin" : "féminin");
const figNear = (a, b) => a.x.includes(b.id) || b.x.includes(a.id);
/* Figures présentes dans presque toutes les phrases : proposées seulement face à celles de leur propre leçon. */
const COMMON = (
  "asyndete parataxe ellipse parallelisme enumeration accumulation cliche hyperbole inversion apostrophe ironie " +
  "antithese alliteration assonance comparaison metaphore"
).split(" ");
/* Mauvaises réponses sûres : d'abord la même leçon, puis le même niveau, puis le reste, mélangé toujours pareil.
   Jamais une figure trop voisine. */
const figLures = (f) => {
  const mix = (o) => [...(f.id + o.id)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  return FIGURES.filter((o) => o !== f && !figNear(f, o) && (o.les === f.les || !COMMON.includes(o.id))).sort(
    (a, b) =>
      (b.les === f.les) - (a.les === f.les) ||
      Math.abs(a.lv - f.lv) - Math.abs(b.lv - f.lv) ||
      mix(a) - mix(b),
  );
};
const figWhy = (f, e) => `${f.d}${e?.by ? ` (${e.by})` : ""}`;
const READ_EXAMPLES = 2; // exemples montrés dans la leçon ; les questions utilisent les suivants
function figText(f) {
  const also = f.also.length ? ` Aussi : ${f.also.join(", ")}.` : "";
  return [
    `# ${f.n[0].toUpperCase() + f.n.slice(1)}`,
    `${f.d}`,
    `*Schéma* : ${f.art}`,
    `*Effet* : ${f.e}`,
    ...f.ex.slice(0, READ_EXAMPLES).map((e) => `- « ${e.t} »${e.by ? ` (${e.by})` : ""}`),
    `> ${f.m}`,
    `Nom ${figArticle(f)}.${also}${f.note ? ` ${f.note}` : ""}`,
  ].join("\n");
}
function figLesson({ id, level, title, figs: list }) {
  const rows = list.flatMap((f, i) => {
    const lures = figLures(f),
      three = (k) => [0, 1, 2].map((j) => lures[(i + k + j) % Math.min(6, lures.length)].n).join(" | "),
      later = f.ex.slice(READ_EXAMPLES, READ_EXAMPLES + 2),
      asked = later.length ? later : f.ex.slice(-1);
    return [
      `Quelle figure ? « ${f.d} » || ${f.n} | ${three(0)}`,
      ...asked.map((e, k) => `« ${e.t} » || ${f.n} | ${three(k + 2)} ## ${figWhy(f, e)}`),
    ];
  });
  return {
    ...lecon(
      id,
      title,
      list.map(figText).join("\n"),
      [
        ...rows,
        ...PIEGES[id]
          .trim()
          .split("\n")
          .map((r) => `« ${r.replace(" || ", " » || ")}`),
      ].join("\n"),
    ),
    level,
  };
}
const FIG_METHOD = [
  lecon(
    "methode",
    "Reconnaître une figure en cinq questions",
    `
Pose ces questions dans l'ordre. Arrête-toi à la première réponse oui.
Question | Si oui, cherche
Un mot ou un son revient ? | anaphore, épiphore, anadiplose, allitération, assonance, polyptote
Un mot a changé de sens ? | métaphore, métonymie, synecdoque, antiphrase, syllepse
Deux choses sont rapprochées ou opposées ? | comparaison, antithèse, oxymore, chiasme
La force est changée ? | plus : hyperbole, gradation ; moins : litote, euphémisme
L'ordre ou la phrase est changé ? | inversion, ellipse, asyndète, zeugme, anacoluthe
- *Première preuve* : montre les mots exacts dans la phrase.
- *Deuxième preuve* : dis le contraire de la figure. *Avec comme ? Alors ce n'est pas une métaphore.*
- Une phrase peut porter *plusieurs figures*. Cite d'abord la plus forte.
> Main ouverte, cinq doigts : *répété, changé de sens, rapproché, force, ordre*.`,
    `
Première question à se poser || Un mot ou un son revient-il ? | Qui est l'auteur ? | La phrase est-elle belle ?
Un mot revient en tête de phrase : je cherche || l'anaphore | la litote | la métonymie
La phrase dit moins que la pensée : je cherche || la litote | l'hyperbole | l'anaphore
Un mot de liaison manque : je cherche || l'asyndète | l'oxymore | l'assonance
Deux mots contraires sont collés : je cherche || l'oxymore | l'ellipse | l'épiphore
Un mot « comme » relie deux choses : je cherche || la comparaison | la métaphore | la métonymie
La première preuve à donner || les mots exacts de la phrase | la date du texte | mon avis
Une phrase peut-elle porter plusieurs figures ? || oui | non | seulement en poésie
Le contenant pour le contenu : le mot a changé de || sens | place | son
Le verbe passe avant le sujet : on a changé || l'ordre | le son | la force`,
  ),
  lecon(
    "effet",
    "Dire l'effet : du nom au commentaire",
    `
Nommer la figure ne suffit pas. L'expert dit *ce qu'elle fait au lecteur*.
- *Citer* : les mots exacts, entre guillemets.
- *Nommer* : la figure.
- *Expliquer* : ce qui est rapproché, répété, opposé.
- *Interpréter* : l'effet, dans ce texte précis.
Exemple : *« Cette obscure clarté » unit deux mots contraires. Cet oxymore montre une nuit où l'on voit à peine : le combat garde son mystère.*
Au lieu de | Écris
Cela embellit le texte | Cela rend la scène visible
Il y a une anaphore | L'anaphore de « Rome » martèle la haine
Le lecteur est intéressé | Le lecteur sent la peur monter
- *Verbes utiles* : souligner, opposer, martéler, adoucir, suggérer, amplifier, ridiculiser, rapprocher.
> *C.N.E.I.* : Citer, Nommer, Expliquer, Interpréter.`,
    `
Les quatre étapes, dans l'ordre || citer, nommer, expliquer, interpréter | nommer, juger, citer, conclure | citer, copier, résumer, juger
Quelle phrase interprète vraiment ? || L'anaphore martèle sa colère. | Il y a une anaphore. | L'anaphore rend le texte beau.
Une gradation montante fait surtout || monter l'émotion | adoucir la réalité | imiter un bruit
Un euphémisme sert à || adoucir | exagérer | opposer
Une asyndète || accélère | ralentit | adoucit
Une polysyndète || ralentit et insiste | accélère | se moque
Une antiphrase || critique en souriant | imite un bruit | dresse un inventaire
Une personnification || rend une chose vivante | rabaisse un homme en objet | supprime un mot
Le verbe le plus précis pour une anaphore || marteler | embellir | intéresser
On cite les mots du texte || entre guillemets | en majuscules | sans rien`,
  ),
  lecon(
    "textes",
    "S'entraîner sur de vrais vers",
    `
Lis chaque vers à voix haute. Cherche la figure avant de lire la réponse.
Vers | Figure | Pourquoi
*Je suis le ténébreux, le veuf, l'inconsolé* (Nerval) | accumulation | trois noms entassés pour une même peine
*Le violon frémit comme un cœur qu'on afflige* (Baudelaire) | comparaison | mot-outil *comme*
*Un seul être vous manque, et tout est dépeuplé* (Lamartine) | antithèse et hyperbole | *un seul* contre *tout*
*Il pleure dans mon cœur comme il pleut sur la ville* (Verlaine) | comparaison et paronomase | *pleure* et *pleut*
*Mon verre s'est brisé comme un éclat de rire* (Apollinaire) | comparaison et syllepse | *éclat* de verre, *éclat* de rire
*Ô combien de marins, combien de capitaines* (Hugo) | anaphore et apostrophe | *combien* en tête
> Deux figures dans un vers ? Cite d'abord celle qui porte *l'idée*.`,
    `
« Mon enfant, ma sœur, songe à la douceur » (Baudelaire) : le poète parle à la femme aimée || apostrophe | oxymore | hyperbole
« Le violon frémit comme un cœur qu'on afflige. » (Baudelaire) || comparaison | antithèse | épiphore
« Ô combien de marins, combien de capitaines » (Hugo) || anaphore | litote | métonymie
« Un seul être vous manque, et tout est dépeuplé. » (Lamartine) || antithèse | anaphore | personnification
« Et la mer efface sur le sable les pas des amants désunis » : la mer agit comme une personne || personnification | litote | asyndète
« Je suis belle, ô mortels ! comme un rêve de pierre. » (Baudelaire) || comparaison | métonymie | anaphore
« La Nature est un temple. » (Baudelaire) || métaphore | comparaison | hyperbole
« Vienne la nuit, sonne l'heure » (Apollinaire) || inversion | oxymore | litote
« La sottise, l'erreur, le péché, la lésine occupent nos esprits. » (Baudelaire) || énumération | chiasme | litote
« Ce siècle avait deux ans. » (Hugo) Le siècle a un âge || personnification | oxymore | anaphore`,
  ),
  lecon(
    "noms",
    "Une figure, plusieurs noms",
    `
Les livres ne donnent pas toujours le même nom. Voici ceux qui veulent dire la même chose.
Nom courant | Autres noms
oxymore | oxymoron, alliance de mots
zeugme | zeugma
épiphore | épistrophe, antistrophe
gradation montante, descendante | climax, anticlimax
réversion | antimétabole, régression
palillogie | épizeuxe, réduplication
lapalissade | truisme
polysyndète | multiliaison
parembole | épiphrase, épiphonème
attelage | fausse coordination
prolepse | anticipation
- *Trope* : toute figure qui change le sens d'un mot (métaphore, métonymie…).
- *Métaplasme* : toute figure qui change la forme d'un mot (apocope, syncope…).
- *Image* : mot large pour comparaison, métaphore et leurs cousines.
- *Clausule* : la fin rythmée d'une phrase ou d'un discours. *Euphuisme* : style trop précieux, plein de jeux de sons.
- *Boustrophédon* : écriture ancienne, une ligne vers la droite, la suivante vers la gauche.
- *Cataphore* : un pronom annonce un nom qui vient après. *Glossème* : mot rare, ancien ou nouveau.
- Les livres se contredisent parfois : *tapinose, prolepse, prosopopée*. Donne alors ta définition.
> Dans un devoir, choisis le nom *le plus courant*.`,
    `
Autre nom de l'oxymore >> oxymoron ~ alliance de mots
Autre nom du zeugme >> zeugma
Un climax est || une gradation montante | une fin décevante | une question
Une épistrophe est || une épiphore | une anaphore | une litote
L'antimétabole reprend les mêmes mots || dans l'ordre inverse | dans le même ordre | une seule fois
Un truisme est || une lapalissade | une litote | un néologisme
Un trope change || le sens d'un mot | la longueur d'un mot | l'ordre des phrases
Un métaplasme change || la forme d'un mot | le sens d'un mot | l'auteur
Lequel est un trope ? || la métonymie | l'apocope | l'anaphore
Dans un devoir, je choisis || le nom le plus courant | le nom le plus rare | aucun nom`,
  ),
];
const FIGURE_LESSONS = [
  ...FIG_LESSONS.filter((x) => x.level === 1).map(figLesson),
  ...FIG_METHOD.slice(0, 2),
  ...FIG_LESSONS.filter((x) => x.level === 2).map(figLesson),
  FIG_METHOD[2],
  ...FIG_LESSONS.filter((x) => x.level === 3).map(figLesson),
  FIG_METHOD[3],
];
