/* Fiches « Système nerveux », écrites d'après le cours de l'INFAS, avec nos mots. Format : voir cours-soins-os.js. */
const FICHES_NERFS = [
  {
    id: "neurone",
    t: "Le neurone",
    r: "nerf",
    p: [3, 28],
    e: [
      "Le {neurone} a un {corps} et des prolongements : les {dendrites} et l'{axone}.",
      "Les dendrites amènent l'influx {vers} le corps ; l'axone l'{éloigne} du corps.",
      "Une cellule n'a qu'{un seul} axone, aussi appelé {cylindraxe}.",
      "Une fibre nerveuse est un prolongement avec ses {enveloppes} : gaine de {myéline} et gaine de {Schwann}.",
      "Fibres avec myéline : substance {blanche}. Sans myéline : substance {grise}.",
    ],
    d: [
      "Le cytoplasme contient des {neurofibrilles} et des corps de {Nissl}.",
      "La taille du corps va de {4 à 130} microns.",
      "Cellules {piriformes} dans le cervelet, {pyramidales} dans l'écorce cérébrale.",
      "La dendrite est {cellulipète}, l'axone est {cellulifuge}.",
      "La myéline est riche en {lipides} ; elle s'interrompt aux nœuds de {Ranvier}.",
      "La gaine de Schwann est {continue} et {nourrit} la fibre.",
      "Fibre amyélinique : elle n'a que la gaine de {Schwann}.",
      "Le noyau, limité par une membrane, contient la {chromatine} et des {nucléoles}.",
    ],
    a: [
      [
        "Les trois types de neurones",
        ["Type", "Dendrites"],
        [
          ["Multipolaire", "Plusieurs, par des pôles différents"],
          ["Bipolaire", "Une seule, au pôle opposé à l'axone"],
          ["Unipolaire", "Une seule, avec un segment commun à l'axone"],
        ],
      ],
      [
        "Dendrite ou axone",
        ["Prolongement", "Nombre", "Sens"],
        [
          ["Dendrite", "Une ou plusieurs", "Cellulipète"],
          ["Axone", "Un seul", "Cellulifuge"],
        ],
      ],
    ],
    q: [
      ["Je conduis l'influx loin du corps du neurone.", "Axone"],
      ["Je suis l'interruption de la gaine de myéline.", "Nœud de Ranvier"],
      ["Je nourris la fibre nerveuse.", "Cellule de Schwann"],
    ],
    c: [
      [
        "De quoi la myéline est-elle riche ?",
        "De lipides",
        ["De glucides", "De calcium", "De fer"],
        "Elle donne aux nerfs leur aspect blanc nacré.",
      ],
      [
        "Combien d'axones a un neurone ?",
        "Un seul",
        ["Deux", "Plusieurs", "Aucun"],
        "Le nombre de dendrites, lui, varie.",
      ],
    ],
  },
  {
    id: "influx",
    t: "L'influx et la synapse",
    r: "nerf",
    p: [29, 43],
    e: [
      "La {synapse} est la jonction entre deux neurones ; l'influx y passe dans {un seul} sens.",
      "Le passage se fait grâce à des {médiateurs chimiques} : {acétylcholine} et {noradrénaline}.",
      "Le neurone a deux propriétés : {excitabilité} et {conductibilité}.",
      "L'influx garde la même force tout le long de la fibre : conduction sans {décrément}.",
    ],
    d: [
      "Un neurone peut s'articuler avec un {neurone}, une cellule {sensible} ou une cellule {musculaire}.",
      "La théorie {physique} demande la même {chronaxie} des deux côtés.",
      "Loi de l'{intégrité} : la fibre doit être intacte.",
      "Loi de la conduction {isolée} : chaque fibre travaille pour elle-même.",
      "Sur une fibre isolée, l'influx peut aller dans {les deux} sens ; c'est la {synapse} qui impose le sens.",
      "Le fonctionnement normal n'entraîne aucune {fatigue} de la fibre.",
    ],
    a: [
      [
        "Les lois de la conduction",
        ["Loi", "Sens"],
        [
          ["Sans décrément", "L'influx ne faiblit pas"],
          ["Intégrité", "La fibre doit être intacte"],
          ["Conduction isolée", "Pas de mélange entre fibres"],
          ["Conductibilité indifférente", "Deux sens possibles sur une fibre isolée"],
        ],
      ],
    ],
    q: [
      ["Je suis la jonction entre deux neurones.", "Synapse"],
      ["Je suis l'intensité minimale qui excite la fibre.", "Rhéobase"],
    ],
    c: [
      [
        "Qu'est-ce qui impose un seul sens à l'influx ?",
        "La synapse",
        ["La myéline", "Le noyau", "La gaine de Schwann"],
        "Elle est polarisée.",
      ],
      [
        "Quel médiateur est celui de la vie de relation ?",
        "L'acétylcholine",
        ["La noradrénaline", "L'insuline", "La gastrine"],
        "La noradrénaline sert à une partie des fibres végétatives.",
      ],
    ],
  },
  {
    id: "organisation",
    t: "L'organisation du système nerveux",
    r: "nerf",
    p: [45, 66],
    e: [
      "Par la structure : système nerveux {central} et système nerveux {périphérique}.",
      "Le système central réunit l'{encéphale} et la {moelle épinière}.",
      "Le système périphérique est fait des {nerfs}.",
      "Par la fonction : système {cérébro-spinal}, volontaire, et système {végétatif}, involontaire.",
      "Le système végétatif réunit le {sympathique} et le {parasympathique}.",
    ],
    d: [
      "Les centres nerveux forment la substance {grise}, les voies d'association la substance {blanche}.",
      "L'encéphale réunit {cerveau}, {cervelet} et {tronc cérébral}.",
      "Le système cérébro-spinal est celui de la vie de {relation}.",
      "Le système végétatif s'appelle aussi système nerveux {autonome}.",
      "Les nerfs crâniens et {rachidiens} appartiennent au système cérébro-spinal.",
    ],
    l: [["Les trois parties de l'encéphale", ["Cerveau", "Cervelet", "Tronc cérébral"], 1]],
    a: [
      [
        "Deux systèmes selon la fonction",
        ["Système", "Volonté", "Vie"],
        [
          ["Cérébro-spinal", "Volontaire", "De relation"],
          ["Végétatif", "Involontaire", "Des organes"],
        ],
      ],
    ],
    q: [
      ["Je règle les organes sans ta volonté.", "Système nerveux végétatif"],
      ["Je suis logée dans le canal rachidien.", "Moelle épinière"],
    ],
    c: [
      [
        "Que comprend le système nerveux central ?",
        "L'encéphale et la moelle",
        [
          "Les nerfs crâniens et rachidiens",
          "Le sympathique et le parasympathique",
          "Les muscles et les nerfs",
        ],
        "Les nerfs forment le système périphérique.",
      ],
      [
        "Quel est l'autre nom du système végétatif ?",
        "Autonome",
        ["Volontaire", "De relation", "Pyramidal"],
        "Il fonctionne sans la volonté.",
      ],
    ],
  },
  {
    id: "moelle",
    t: "La moelle épinière",
    r: "nerf",
    p: [68, 83],
    e: [
      "La moelle va de la base du crâne à {L2} ; elle mesure {45 cm} sur {1 cm}.",
      "Elle a deux renflements : {cervical} pour les bras, {lombaire} pour les jambes.",
      "Elle donne {31} paires de nerfs rachidiens.",
      "La substance {grise} est au centre, la substance {blanche} autour.",
      "La substance grise fait les {réflexes} ; la substance blanche {conduit} les influx.",
    ],
    d: [
      "Les voies sensitives et motrices sont {croisées} : la moitié droite du cerveau commande la moitié {gauche} du corps.",
      "La racine {postérieure} est sensitive et porte le {ganglion spinal} ; l'{antérieure} est motrice.",
      "Le canal de l'{épendyme} est au centre de la moelle.",
      "La zone {intermédiolatérale} de la substance grise sert à la vie végétative.",
      "Faisceaux de {Goll} et Burdach : sensibilité profonde consciente.",
      "Faisceaux {spinothalamiques} de Déjerine : toucher, douleur et température.",
      "Faisceaux {cérébelleux} : sensibilité profonde inconsciente.",
      "Le faisceau {pyramidal} porte les ordres volontaires.",
    ],
    a: [
      [
        "Les 31 paires de nerfs rachidiens",
        ["Région", "Paires"],
        [
          ["Cervicale", "8"],
          ["Dorsale", "12"],
          ["Lombaire", "5"],
          ["Sacrée", "5"],
          ["Coccygienne", "1"],
        ],
      ],
    ],
    q: [
      ["Je suis la racine motrice du nerf rachidien.", "Racine antérieure"],
      ["Je suis le petit canal au centre de la moelle.", "Canal de l'épendyme"],
    ],
    c: [
      [
        "Combien y a-t-il de paires de nerfs cervicaux ?",
        "8",
        ["7", "12", "5"],
        "Il y a 7 vertèbres cervicales mais 8 nerfs.",
      ],
      [
        "Quel côté du corps commande le cerveau droit ?",
        "Le côté gauche",
        ["Le côté droit", "Les deux", "Aucun"],
        "Les voies motrices se croisent.",
      ],
    ],
  },
  {
    id: "reflexe",
    t: "Les réflexes",
    r: "nerf",
    p: [84, 91],
    e: [
      "La moelle est le siège des réflexes {simples}.",
      "Selon l'origine : {extéroceptifs}, {proprioceptifs} et {intéroceptifs}.",
      "En clinique, on cherche les réflexes {tendineux} et {cutanés}.",
      "L'arc réflexe : récepteur, neurone {sensitif}, neurone {intercalaire}, neurone {moteur}, muscle.",
    ],
    d: [
      "Extéroceptif : départ de la {peau}, réaction de défense.",
      "Proprioceptif : départ du {muscle} lui-même.",
      "Intéroceptif : départ des {viscères}.",
      "Réflexe tendineux : on {percute} un tendon, le muscle se {contracte}.",
      "Réflexes cutanés : {abdominaux}, crémastérien, anal et {plantaire}.",
    ],
    l: [
      [
        "L'arc réflexe, dans l'ordre",
        ["Récepteur dans la peau", "Neurone sensitif", "Neurone intercalaire", "Neurone moteur", "Muscle"],
      ],
    ],
    a: [
      [
        "Les réflexes tendineux",
        ["Réflexe", "Réponse", "Niveau"],
        [
          ["Bicipital", "Flexion de l'avant-bras", "C5"],
          ["Stylo-radial", "Flexion par le long supinateur", "C6"],
          ["Tricipital", "Extension de l'avant-bras", "C7"],
          ["Cubito-pronateur", "Pronation de la main", "C8"],
          ["Rotulien", "Extension de la jambe", "L4"],
          ["Achilléen", "Extension du pied", "S1"],
        ],
      ],
    ],
    q: [
      ["Je dépends de L4 et j'étends la jambe.", "Réflexe rotulien"],
      ["Je dépends de S1.", "Réflexe achilléen"],
    ],
    c: [
      [
        "Quel niveau correspond au réflexe tricipital ?",
        "C7",
        ["C5", "L4", "S1"],
        "C5 correspond au bicipital.",
      ],
      [
        "Un réflexe extéroceptif part de…",
        "la peau",
        ["le muscle", "l'intestin", "le cerveau"],
        "C'est une réaction de défense.",
      ],
    ],
  },
  {
    id: "tronc",
    t: "Le tronc cérébral",
    r: "nerf",
    p: [92, 103],
    e: [
      "Le tronc cérébral réunit le {bulbe rachidien} et la {protubérance annulaire}, ou pont de Varole.",
      "Il laisse passer les grandes {voies} motrices et sensitives.",
      "Sa cavité est le {4e ventricule}.",
      "Il contient le {nœud vital} de Flourens : centres de la {respiration} et du {cœur}.",
      "La substance {réticulée} règle la vigilance et le sommeil.",
    ],
    d: [
      "Du bulbe naissent les paires {IX, X, XI et XII}.",
      "De la protubérance naît la paire {V}.",
      "Du sillon bulbo-protubérantiel naissent les paires {VI, VII et VIII}.",
      "Le 4e ventricule se prolonge en haut par l'aqueduc de {Sylvius}.",
      "La substance réticulée règle aussi le {tonus} musculaire.",
      "Les pédoncules cérébelleux {moyens} relient la protubérance au cervelet.",
    ],
    l: [
      [
        "Les centres du nœud vital",
        [
          "Respiratoire",
          "Cardiomodérateur",
          "Cardio-accélérateur",
          "Vasoconstricteur",
          "Vasodilatateur",
          "Déglutition",
        ],
        1,
      ],
    ],
    a: [
      [
        "D'où naissent les nerfs crâniens",
        ["Lieu", "Paires"],
        [
          ["Bulbe", "IX, X, XI, XII"],
          ["Sillon bulbo-protubérantiel", "VI, VII, VIII"],
          ["Protubérance", "V"],
          ["Plus haut", "I, II, III, IV"],
        ],
      ],
    ],
    q: [
      ["Je contiens les centres de la respiration et du cœur.", "Nœud vital de Flourens"],
      ["Je règle la vigilance et le sommeil.", "Substance réticulée"],
    ],
    c: [
      ["Quelle paire naît de la protubérance ?", "La V", ["La X", "La XII", "La VII"], "Le nerf trijumeau."],
      [
        "Que se passe-t-il si le nœud vital est détruit ?",
        "La vie est menacée",
        ["On perd l'odorat", "On devient gaucher", "On perd un réflexe tendineux"],
        "Il commande la respiration et le cœur.",
      ],
    ],
    n: "Le cours fait naître les 12 paires du tronc cérébral. Beaucoup de livres font partir les paires I et II du cerveau, et ajoutent les pédoncules cérébraux au tronc. Garde le cours pour l'examen.",
  },
  {
    id: "cervelet",
    t: "Le cervelet",
    r: "nerf",
    p: [104, 109],
    e: [
      "Le cervelet a une partie médiane, le {vermis}, et deux {lobes latéraux}.",
      "Il maintient l'{équilibre}, {coordonne} les mouvements et règle le {tonus}.",
      "Chaque moitié contrôle le {même} côté du corps.",
      "Trois paires de {pédoncules} le relient au reste.",
    ],
    d: [
      "Il est sous le {cerveau}, en arrière du {tronc cérébral}.",
      "Sa substance blanche s'appelle l'{arbre de vie}.",
      "Ses noyaux gris sont les noyaux {dentelés} et les noyaux du {toit}.",
    ],
    a: [
      [
        "Les pédoncules cérébelleux",
        ["Pédoncules", "Relient le cervelet à"],
        [
          ["Supérieurs", "Cerveau"],
          ["Moyens", "Protubérance"],
          ["Inférieurs", "Bulbe"],
        ],
      ],
    ],
    q: [
      ["Je suis la partie médiane du cervelet.", "Vermis"],
      ["Je coordonne les mouvements et l'équilibre.", "Cervelet"],
    ],
    c: [
      [
        "Une lésion du cervelet droit touche…",
        "le côté droit du corps",
        ["le côté gauche du corps", "seulement la vue", "seulement le langage"],
        "Ses voies efférentes ne sont pas croisées.",
      ],
      [
        "Quels pédoncules vont au bulbe ?",
        "Les inférieurs",
        ["Les supérieurs", "Les moyens", "Les cérébraux"],
        "Du haut vers le bas : cerveau, protubérance, bulbe.",
      ],
    ],
  },
  {
    id: "cerveau",
    t: "Le cerveau",
    r: "nerf",
    p: [110, 122],
    e: [
      "Le cerveau pèse environ {1 200 g} ; ses deux {hémisphères} sont unis par le corps {calleux}.",
      "Trois scissures principales : {Rolando}, {Sylvius} et {perpendiculaire externe}.",
      "Chaque hémisphère a {six} lobes dans le cours.",
      "Lobe frontal : {mouvement} et comportement. Pariétal : {sensibilité}. Occipital : {vue}. Temporal : {audition}.",
      "Les centres du langage sont dans l'hémisphère {gauche} chez les droitiers.",
    ],
    d: [
      "La partie {postérieure} du lobe frontal est le centre moteur ; l'{antérieure} règle le comportement.",
      "Le lobe temporal {gauche} participe au langage.",
      "L'{insula} gère la mémoire, selon le cours.",
      "Le {thalamus} et l'{hypothalamus} entourent le 3e ventricule.",
      "L'{hypophyse} et l'{épiphyse} sont reliées au 3e ventricule.",
      "L'aqueduc de {Sylvius} unit le 3e et le 4e ventricule.",
      "Le carrefour temporo-pariéto-occipital permet la prise de {conscience} des sensations.",
    ],
    l: [
      [
        "Les six lobes d'un hémisphère",
        ["Frontal", "Pariétal", "Occipital", "Temporal", "Insula", "Corps calleux"],
        1,
      ],
      [
        "Les quatre centres du langage",
        ["Comprendre les mots parlés", "Comprendre les mots écrits", "Parler", "Écrire"],
        1,
      ],
    ],
    a: [
      [
        "Le lobe et sa fonction",
        ["Lobe", "Fonction"],
        [
          ["Frontal", "Mouvement"],
          ["Pariétal", "Sensibilité"],
          ["Occipital", "Vue"],
          ["Temporal", "Audition"],
        ],
      ],
    ],
    q: [
      ["Je relie les deux hémisphères.", "Corps calleux"],
      ["Je suis le lobe de la vue.", "Lobe occipital"],
      ["Je relie le 3e et le 4e ventricule.", "Aqueduc de Sylvius"],
    ],
    c: [
      [
        "Quel lobe est le centre de l'audition ?",
        "Le temporal",
        ["Le frontal", "Le pariétal", "L'occipital"],
        "Il est sur le côté, près de l'oreille.",
      ],
      [
        "Où sont les centres du langage chez un droitier ?",
        "À gauche",
        ["À droite", "Dans le cervelet", "Dans le bulbe"],
        "Le cours les place à droite chez les gauchers.",
      ],
    ],
    n: "La diapo 120 annonce trois ventricules mais en cite quatre : les deux latéraux, le 3e et le 4e. Le 4e est dans le tronc cérébral.",
  },
  {
    id: "craniens",
    t: "Les nerfs crâniens I à VI",
    r: "nerf",
    p: [125, 133],
    e: [
      "Il y a {12} paires de nerfs crâniens, numérotées en chiffres {romains}.",
      "I, {olfactif} : odeurs. II, {optique} : vue.",
      "III, {moteur oculaire commun} ; IV, {pathétique} ; VI, {moteur oculaire externe} : ils bougent l'œil.",
      "V, {trijumeau} : sensibilité de la {face} et muscles {masticateurs}.",
    ],
    d: [
      "Les deux nerfs optiques se croisent au {chiasma optique}.",
      "Paralysie du III : strabisme {divergent} et chute de la paupière, ou {ptosis}.",
      "Le IV innerve le muscle {grand oblique}.",
      "Le trijumeau a trois branches : {ophtalmique}, {maxillaire supérieur}, {maxillaire inférieur}.",
      "Son ganglion est le ganglion de {Gasser}.",
    ],
    l: [
      [
        "Les nerfs crâniens, de I à VI",
        [
          "I Olfactif",
          "II Optique",
          "III Moteur oculaire commun",
          "IV Pathétique",
          "V Trijumeau",
          "VI Moteur oculaire externe",
        ],
      ],
    ],
    a: [
      [
        "Numéro, nom et rôle",
        ["Paire", "Nom", "Rôle"],
        [
          ["I", "Olfactif", "Odorat"],
          ["II", "Optique", "Vue"],
          ["III", "Moteur oculaire commun", "Presque tous les muscles de l'œil"],
          ["IV", "Pathétique", "Muscle grand oblique"],
          ["V", "Trijumeau", "Face et mastication"],
          ["VI", "Moteur oculaire externe", "Œil vers le dehors"],
        ],
      ],
    ],
    q: [
      ["Ma paralysie fait tomber la paupière.", "Nerf moteur oculaire commun"],
      ["Mon ganglion est celui de Gasser.", "Nerf trijumeau"],
    ],
    c: [
      [
        "Quel nerf est la paire II ?",
        "L'optique",
        ["L'olfactif", "Le pathétique", "Le facial"],
        "La paire I est l'olfactif.",
      ],
      [
        "Quel nerf innerve les muscles masticateurs ?",
        "Le trijumeau",
        ["Le facial", "Le grand hypoglosse", "Le spinal"],
        "Le facial innerve les muscles de la mimique.",
      ],
    ],
  },
  {
    id: "craniens2",
    t: "Les nerfs crâniens VII à XII",
    r: "nerf",
    p: [133, 138],
    e: [
      "VII, {facial} : mimique. VIII, {auditif} : audition et {équilibre}.",
      "IX, {glosso-pharyngien} : langue et pharynx.",
      "X, {pneumogastrique} : cœur, poumons et organes de l'{abdomen}.",
      "XI, {spinal} : trapèze et sterno-cléido-mastoïdien. XII, {grand hypoglosse} : muscles de la {langue}.",
    ],
    d: [
      "Le VIII réunit le nerf {cochléaire}, pour entendre, et le nerf {vestibulaire}, pour l'équilibre.",
      "Le X contient beaucoup de fibres {végétatives}.",
      "Le X commande aussi les muscles du {larynx}.",
      "Le XI fait tourner la {tête}.",
      "Le XII est uniquement {moteur}.",
    ],
    l: [
      [
        "Les nerfs crâniens, de VII à XII",
        [
          "VII Facial",
          "VIII Auditif",
          "IX Glosso-pharyngien",
          "X Pneumogastrique",
          "XI Spinal",
          "XII Grand hypoglosse",
        ],
      ],
    ],
    a: [
      [
        "Numéro, nom et rôle",
        ["Paire", "Nom", "Rôle"],
        [
          ["VII", "Facial", "Mimique"],
          ["VIII", "Auditif", "Audition et équilibre"],
          ["IX", "Glosso-pharyngien", "Langue et pharynx"],
          ["X", "Pneumogastrique", "Cœur, poumons, abdomen"],
          ["XI", "Spinal", "Tourner la tête"],
          ["XII", "Grand hypoglosse", "Muscles de la langue"],
        ],
      ],
    ],
    q: [
      ["Je suis le nerf de la mimique.", "Nerf facial"],
      ["J'innerve le cœur, les poumons et l'abdomen.", "Nerf pneumogastrique"],
      ["Je fais tourner la tête.", "Nerf spinal"],
    ],
    c: [
      ["Quelle paire est le pneumogastrique ?", "X", ["VII", "IX", "XII"], "On l'appelle aussi nerf vague."],
      [
        "Quel nerf assure l'équilibre ?",
        "Le vestibulaire",
        ["Le cochléaire", "Le spinal", "Le phrénique"],
        "Avec le cochléaire, il forme la paire VIII.",
      ],
    ],
  },
  {
    id: "rachidiens",
    t: "Les nerfs rachidiens et les plexus",
    r: "nerf",
    p: [139, 147],
    x: [154, 162],
    e: [
      "Un nerf rachidien réunit une racine {postérieure} sensitive et une racine {antérieure} motrice.",
      "Il sort par le trou de {conjugaison} et se divise en deux branches {mixtes}.",
      "Les branches {antérieures} voisines forment des {plexus}.",
      "Il y a {six} plexus.",
      "Les nerfs dorsaux ne forment {pas} de plexus : ils deviennent les nerfs {intercostaux}.",
    ],
    d: [
      "Le plexus cervical superficiel est {sensitif}, le profond est {moteur}.",
      "Le nerf {phrénique} vient du plexus cervical profond et commande le {diaphragme}.",
      "Les intercostaux innervent aussi la paroi de l'{abdomen}.",
      "Le nerf {honteux interne} innerve le périnée.",
      "Le plexus cervical superficiel donne la sensibilité de la nuque, de l'{oreille}, du cou et de l'{épaule}.",
    ],
    l: [
      [
        "Les plexus, de haut en bas",
        ["Cervical", "Brachial", "Lombaire", "Sacré", "Honteux", "Sacro-coccygien"],
      ],
    ],
    a: [
      [
        "Origine des plexus",
        ["Plexus", "Racines"],
        [
          ["Cervical", "C1 à C4"],
          ["Brachial", "C5 à C8 et D1"],
          ["Lombaire", "L1 à L4"],
          ["Sacré", "L5 à S3"],
          ["Sacro-coccygien", "S5 et nerf coccygien"],
        ],
      ],
    ],
    q: [
      ["Je commande le diaphragme.", "Nerf phrénique"],
      ["Nous sommes les branches antérieures des nerfs dorsaux.", "Nerfs intercostaux"],
    ],
    c: [
      [
        "De quel plexus vient le nerf phrénique ?",
        "Cervical",
        ["Brachial", "Lombaire", "Sacré"],
        "Une lésion haute de la moelle peut donc bloquer la respiration.",
      ],
      [
        "Quelle racine est sensitive ?",
        "La postérieure",
        ["L'antérieure", "Les deux", "Aucune"],
        "Elle porte le ganglion rachidien.",
      ],
    ],
  },
  {
    id: "brachial",
    t: "Le plexus brachial",
    r: "sup",
    p: [148, 153],
    e: [
      "Le plexus brachial vient de {C5 à C8} et de {D1}.",
      "Il donne {sept} nerfs pour le membre supérieur.",
      "{Circonflexe} : deltoïde. {Musculo-cutané} : loge antérieure du bras.",
      "{Médian} : loge antérieure de l'avant-bras et éminence {thénar}.",
      "{Radial} : loges {postérieures} du bras et de l'avant-bras.",
      "{Cubital} : éminence {hypothénar} et interosseux.",
    ],
    d: [
      "Le brachial {cutané interne} et son accessoire sont seulement {sensitifs}.",
      "Les cinq autres nerfs sont {mixtes}.",
      "Médian : peau de la partie {externe} de la paume. Cubital : partie {interne}.",
      "Radial : peau du {dos} du bras, de l'avant-bras et de la main.",
      "Le circonflexe donne la sensibilité du moignon de l'{épaule}.",
    ],
    l: [
      [
        "Les sept nerfs du plexus brachial",
        [
          "Brachial cutané interne",
          "Accessoire du brachial cutané interne",
          "Circonflexe",
          "Musculo-cutané",
          "Médian",
          "Cubital",
          "Radial",
        ],
        1,
      ],
    ],
    a: [
      [
        "Le nerf et ses muscles",
        ["Nerf", "Muscles"],
        [
          ["Circonflexe", "Deltoïde"],
          ["Musculo-cutané", "Loge antérieure du bras"],
          ["Médian", "Loge antérieure de l'avant-bras, thénar"],
          ["Cubital", "Hypothénar, interosseux"],
          ["Radial", "Loges postérieures"],
        ],
      ],
    ],
    q: [
      ["J'innerve le deltoïde.", "Nerf circonflexe"],
      ["J'innerve le triceps et le dos de l'avant-bras.", "Nerf radial"],
      ["J'innerve l'éminence hypothénar.", "Nerf cubital"],
    ],
    c: [
      [
        "Quel nerf innerve le biceps brachial ?",
        "Le musculo-cutané",
        ["Le radial", "Le cubital", "Le circonflexe"],
        "Le biceps est dans la loge antérieure du bras.",
      ],
      [
        "Quel nerf est seulement sensitif ?",
        "Le brachial cutané interne",
        ["Le médian", "Le radial", "Le cubital"],
        "Avec son accessoire.",
      ],
    ],
    n: "La diapo 151 dit que le nerf cubital innerve la partie externe de l'avant-bras. Les livres disent la partie interne, du côté du petit doigt. Vérifie avec ton enseignant.",
  },
  {
    id: "lombosacre",
    t: "Les nerfs du membre inférieur",
    r: "inf",
    p: [154, 162],
    e: [
      "Le plexus {lombaire} vient de {L1 à L4} et donne six nerfs.",
      "Le nerf {crural} innerve le quadriceps ; le nerf {obturateur}, les adducteurs.",
      "Le plexus {sacré} vient de {L5 à S3} et donne le nerf {grand sciatique}.",
      "Le grand sciatique innerve l'arrière de la {cuisse}.",
      "Il se divise en sciatique poplité {externe} et {interne}.",
    ],
    d: [
      "La division se fait en haut du creux {poplité}.",
      "Quatre nerfs du plexus lombaire sont seulement {sensitifs}.",
      "Le nerf crural sort du bassin avec le {psoas}.",
      "Le nerf obturateur sort par le trou {obturateur}.",
      "Le nerf {petit sciatique} donne la sensibilité de la fesse et du dos de la cuisse.",
    ],
    l: [
      [
        "Les six nerfs du plexus lombaire",
        [
          "Grand abdomino-génital",
          "Petit abdomino-génital",
          "Fémoro-cutané",
          "Génito-crural",
          "Obturateur",
          "Crural",
        ],
        1,
      ],
    ],
    a: [
      [
        "Le nerf et ses muscles",
        ["Nerf", "Muscles"],
        [
          ["Crural", "Quadriceps"],
          ["Obturateur", "Adducteurs"],
          ["Grand sciatique", "Arrière de la cuisse"],
          ["Branches collatérales du plexus sacré", "Fessiers"],
        ],
      ],
    ],
    q: [
      ["Je suis le gros nerf du dos de la cuisse.", "Nerf grand sciatique"],
      ["J'innerve le quadriceps.", "Nerf crural"],
    ],
    c: [
      [
        "Quel nerf innerve les adducteurs ?",
        "L'obturateur",
        ["Le crural", "Le grand sciatique", "Le phrénique"],
        "Ils sont dans la loge interne de la cuisse.",
      ],
      [
        "Où le grand sciatique se divise-t-il ?",
        "En haut du creux poplité",
        ["Dans le bassin", "À la cheville", "À l'aine"],
        "En deux nerfs, poplité externe et poplité interne.",
      ],
    ],
  },
  {
    id: "sympa",
    t: "Le système sympathique",
    r: "nerf",
    p: [163, 179],
    e: [
      "Le sympathique part de la moelle, de {C8 à L2}.",
      "Le premier neurone, {préganglionnaire}, fait relais dans un {ganglion} ; le second est {postganglionnaire}.",
      "Les ganglions forment la chaîne {sympathique}, le long du rachis.",
      "Il prépare le corps à l'{action} : pupille {dilatée}, bronches {ouvertes}, vaisseaux {serrés}.",
      "Il {freine} l'intestin et ferme les sphincters.",
    ],
    d: [
      "Les influx sensitifs végétatifs sont {intéroceptifs} et normalement inconscients.",
      "Ganglions : {3} cervicaux, {12} dorsaux, {4} lombaires, {4} sacrés.",
      "Le ganglion cervical inférieur, le plus gros, s'appelle ganglion {stellaire}.",
      "Dilatation de la pupille : {mydriase}.",
      "Le sympathique fait libérer l'{adrénaline} par la glande {médullosurrénale}.",
      "Il provoque la {sudation} et la contraction de la {rate}.",
      "Il fait passer le glycogène du foie en glucose : {glycogénolyse}.",
      "Les fibres préganglionnaires forment les rameaux communicants {blancs}, entre le nerf rachidien et le {ganglion}.",
    ],
    l: [
      [
        "Le trajet du sympathique",
        ["Moelle, C8 à L2", "Neurone préganglionnaire", "Ganglion", "Neurone postganglionnaire", "Organe"],
      ],
    ],
    a: [
      [
        "Les ganglions, de chaque côté",
        ["Région", "Nombre"],
        [
          ["Cervicale", "3"],
          ["Dorsale", "12"],
          ["Lombaire", "4"],
          ["Sacrée", "4"],
        ],
      ],
    ],
    q: [
      ["Je suis la dilatation de la pupille.", "Mydriase"],
      ["Je suis le plus gros ganglion cervical.", "Ganglion stellaire"],
      ["Je relie le nerf rachidien au ganglion sympathique.", "Rameau communicant blanc"],
    ],
    c: [
      [
        "Que fait le sympathique sur les bronches ?",
        "Il les dilate",
        ["Il les serre", "Rien", "Il les ferme"],
        "Plus d'air pour agir.",
      ],
      [
        "Quelle glande libère l'adrénaline ?",
        "La médullosurrénale",
        ["Le pancréas", "La thyroïde", "L'hypophyse"],
        "Sous l'effet du sympathique.",
      ],
    ],
  },
  {
    id: "parasympa",
    t: "Le parasympathique et les médiateurs",
    r: "nerf",
    p: [180, 186],
    e: [
      "Le parasympathique suit surtout les nerfs crâniens {III}, {VII}, {IX} et {X}.",
      "Il favorise le {repos} et la {digestion}.",
      "Il {ralentit} le cœur, {serre} la pupille et les bronches, {stimule} l'intestin.",
      "Fibres postganglionnaires du sympathique : {noradrénaline}.",
      "Toutes les autres : {acétylcholine}.",
    ],
    d: [
      "Le ralentissement permanent du cœur s'appelle tonus {vagal}.",
      "Pupille serrée : {myosis}.",
      "Salive du parasympathique : {abondante} et fluide. Du sympathique : {peu abondante}.",
      "Il {ouvre} les sphincters digestifs et fait sécréter le {pancréas}.",
      "Fibres à noradrénaline : {adrénergiques}. Fibres à acétylcholine : {cholinergiques}.",
      "Des fibres parasympathiques naissent aussi des nerfs {sacrés}.",
      "Le parasympathique permet aussi l'{accommodation} de l'œil.",
    ],
    a: [
      [
        "Deux systèmes opposés",
        ["Organe", "Sympathique", "Parasympathique"],
        [
          ["Pupille", "Dilate", "Serre"],
          ["Bronches", "Dilate", "Serre"],
          ["Intestin", "Freine", "Stimule"],
          ["Sphincters digestifs", "Ferme", "Ouvre"],
          ["Salive", "Peu abondante", "Abondante"],
        ],
      ],
    ],
    q: [
      ["Je suis la constriction de la pupille.", "Myosis"],
      ["Je suis le médiateur des fibres cholinergiques.", "Acétylcholine"],
      ["Je suis le ralentissement permanent du cœur.", "Tonus vagal"],
    ],
    c: [
      [
        "Quel est l'effet du parasympathique sur le cœur ?",
        "Il le ralentit",
        ["Il l'accélère", "Aucun", "Il l'arrête"],
        "Par le nerf pneumogastrique.",
      ],
      [
        "Où trouve-t-on la noradrénaline ?",
        "Fibres postganglionnaires du sympathique",
        ["Fibres préganglionnaires du sympathique", "Fibres du parasympathique", "Plaque motrice"],
        "Les autres fibres libèrent l'acétylcholine.",
      ],
    ],
  },
  {
    id: "meninges",
    t: "Les méninges et le liquide céphalo-rachidien",
    r: "nerf",
    p: [189, 208],
    e: [
      "Trois méninges, de dehors en dedans : {dure-mère}, {arachnoïde}, {pie-mère}.",
      "Le liquide céphalo-rachidien, ou {LCR}, circule dans l'espace {sous-arachnoïdien}.",
      "Il est fait par les plexus {choroïdes} et résorbé par les granulations de {Pacchioni}.",
      "Il {protège} et soutient le tissu nerveux.",
      "Il est {clair}, couleur eau de roche ; volume : {120 à 150 cm³}.",
    ],
    d: [
      "Au rachis, l'espace {épidural} sépare la dure-mère de l'os ; au crâne, elle est collée à l'os.",
      "La dure-mère forme la {faux du cerveau}, la {tente du cervelet} et la tente de l'hypophyse.",
      "Les {sinus veineux} sont dans l'épaisseur de la dure-mère.",
      "L'arachnoïde a {deux} feuillets.",
      "La pie-mère touche le tissu nerveux et porte ses {vaisseaux}.",
      "Le LCR sort du 4e ventricule par les trous de {Magendie} et de {Luschka}.",
      "Il contient {0,60 g/l} de glucose, {0,30 g/l} de protides et {7 g/l} de chlorure de sodium.",
      "Sa densité est {1,008} ; il a très peu de cellules.",
    ],
    l: [
      ["Les méninges, de dehors en dedans", ["Dure-mère", "Arachnoïde", "Pie-mère"]],
      [
        "Le trajet du LCR",
        [
          "Plexus choroïdes",
          "Ventricules",
          "Trous de Magendie et de Luschka",
          "Espace sous-arachnoïdien",
          "Granulations de Pacchioni",
          "Sinus veineux",
        ],
      ],
    ],
    a: [
      [
        "Le LCR en chiffres",
        ["Élément", "Valeur"],
        [
          ["Volume", "120 à 150 cm³"],
          ["Densité", "1,008"],
          ["Glucose", "0,60 g/l"],
          ["Protides", "0,30 g/l"],
          ["Chlorure de sodium", "7 g/l"],
        ],
      ],
    ],
    q: [
      ["Je suis la méninge la plus résistante.", "Dure-mère"],
      ["Je fabrique le LCR.", "Plexus choroïde"],
      ["Je suis l'espace où circule le LCR.", "Espace sous-arachnoïdien"],
    ],
    c: [
      [
        "Quelle méninge touche le tissu nerveux ?",
        "La pie-mère",
        ["La dure-mère", "L'arachnoïde", "Le périoste"],
        "Elle suit tous ses replis.",
      ],
      [
        "Quel est l'aspect normal du LCR ?",
        "Clair, eau de roche",
        ["Jaune d'or", "Rouge", "Trouble"],
        "Un LCR trouble fait penser à une méningite et se signale tout de suite.",
      ],
    ],
  },
  {
    id: "peau",
    t: "Les zones de peau des nerfs",
    r: "nerf",
    p: [152, 153],
    x: [158, 159],
    e: [
      "Chaque nerf donne la sensibilité d'une zone de {peau} : une zone qui ne sent plus indique le nerf {atteint}.",
      "Main : {médian} côté pouce dans la paume, {cubital} côté petit doigt, {radial} au dos.",
      "Épaule : nerf {circonflexe}.",
      "Cuisse : {crural} en avant, {fémoro-cutané} en dehors, {petit sciatique} en arrière.",
      "Jambe : {crural} en dedans, {sciatique} en dehors et au pied.",
    ],
    d: [
      "Le {musculo-cutané} donne la sensibilité du bord externe de l'avant-bras.",
      "Le {brachial cutané interne} donne celle de la face interne du bras et de l'avant-bras.",
      "L'{obturateur} donne celle de la face interne du genou.",
      "Le {génito-crural} et les nerfs {abdomino-génitaux} donnent celle du haut de la cuisse et de l'aine.",
      "Plus bas dans la jambe, on trouve les nerfs {tibial antérieur}, {tibial postérieur} et {plantaires}.",
      "Le nerf {saphène interne} et le nerf du {quadriceps} sont des branches du nerf crural.",
    ],
    a: [
      [
        "Membre supérieur : la zone de chaque nerf",
        ["Nerf", "Zone de peau"],
        [
          ["Circonflexe", "Moignon de l'épaule"],
          ["Radial", "Dos du bras, de l'avant-bras et de la main"],
          ["Musculo-cutané", "Bord externe de l'avant-bras"],
          ["Brachial cutané interne", "Face interne du bras et de l'avant-bras"],
          ["Médian", "Paume, côté pouce"],
          ["Cubital", "Main, côté petit doigt"],
        ],
      ],
      [
        "Membre inférieur : la zone de chaque nerf",
        ["Nerf", "Zone de peau"],
        [
          ["Fémoro-cutané", "Face externe de la cuisse"],
          ["Crural", "Avant de la cuisse, dedans de la jambe"],
          ["Obturateur", "Face interne du genou"],
          ["Petit sciatique", "Arrière de la cuisse"],
          ["Sciatique", "Dehors de la jambe et pied"],
          ["Génito-crural", "Haut de la cuisse, en avant"],
        ],
      ],
    ],
    q: [
      ["Je donne la sensibilité de la paume, côté pouce.", "Nerf médian"],
      ["Je donne la sensibilité de la face externe de la cuisse.", "Nerf fémoro-cutané"],
      ["Je donne la sensibilité de l'arrière de la cuisse.", "Nerf petit sciatique"],
    ],
    c: [
      [
        "Le petit doigt ne sent plus rien. Quel nerf est atteint ?",
        "Le cubital",
        ["Le médian", "Le circonflexe", "Le musculo-cutané"],
        "Le cubital donne la sensibilité du côté du petit doigt.",
      ],
      [
        "Quel nerf donne la sensibilité du pied ?",
        "Le sciatique",
        ["Le crural", "L'obturateur", "Le fémoro-cutané"],
        "Il donne aussi celle du dehors de la jambe.",
      ],
    ],
    n: "Ces zones sont lues sur les schémas en couleur des diapos 153 et 159. Leurs limites varient un peu d'un livre à l'autre.",
  },
];
