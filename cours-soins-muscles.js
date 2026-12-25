/* Fiches « Muscles », écrites d'après le cours de myologie de l'INFAS, avec nos mots. Format : voir cours-soins-os.js. */
const FICHES_MUSCLES = [
  {
    id: "types",
    t: "Muscles striés et muscles lisses",
    r: "base",
    p: [1, 18],
    e: [
      "La {myologie} est l'étude des muscles, organes {actifs} du mouvement.",
      "Les muscles {striés} obéissent à la volonté ; ils dépendent du système nerveux {cérébro-spinal}.",
      "Les muscles {lisses} échappent à la volonté ; ils dépendent du système nerveux {végétatif}.",
      "Un muscle strié a un {corps charnu} et deux {extrémités} qui s'insèrent.",
      "On distingue des muscles {longs}, {plats}, {courts} et {annulaires}.",
    ],
    d: [
      "Deux tendons : {biceps} ; trois : {triceps} ; quatre : {quadriceps}.",
      "Un muscle {digastrique} a deux corps charnus unis par un tendon.",
      "Autour d'un orifice comme la bouche, le muscle est {orbiculaire} ; autour d'un viscère creux, c'est un {sphincter}.",
      "L'insertion se fait par un {tendon}, par une {aponévrose} ou directement par les fibres charnues.",
      "Le {périmysium} colle au muscle ; l'{aponévrose} d'enveloppe sépare les muscles entre eux.",
      "Le glissement est aidé par les {bourses séreuses} et les gaines {synoviales}.",
      "On trouve des muscles lisses dans les {viscères} creux, les voies respiratoires et urinaires et les {vaisseaux}.",
    ],
    a: [
      [
        "Strié ou lisse",
        ["Muscle", "Volonté", "Commande"],
        [
          ["Strié", "Oui", "Système cérébro-spinal"],
          ["Lisse", "Non", "Système végétatif"],
        ],
      ],
    ],
    q: [
      ["Je suis un muscle en anneau autour d'un viscère creux.", "Sphincter"],
      ["Je suis l'enveloppe collée au muscle.", "Périmysium"],
    ],
    c: [
      [
        "Un muscle long à trois tendons est un…",
        "triceps",
        ["biceps", "quadriceps", "digastrique"],
        "Le nom compte les tendons, ou chefs.",
      ],
      [
        "Où trouve-t-on des muscles lisses ?",
        "Dans la paroi des vaisseaux",
        ["Dans la cuisse", "Dans la langue", "Dans la paume de la main"],
        "Les vaisseaux et les viscères creux fonctionnent sans la volonté.",
      ],
    ],
  },
  {
    id: "fibre",
    t: "La fibre musculaire",
    r: "base",
    p: [19, 40],
    e: [
      "La cellule du muscle s'appelle {fibre musculaire} ; son cytoplasme est le {sarcoplasme}, sa membrane le {sarcolemme}.",
      "La fibre striée a {plusieurs} noyaux, en périphérie ; la fibre lisse en a {un seul}.",
      "Les {myofibrilles} alternent des bandes claires {I} et des bandes sombres {A}.",
      "Les filaments fins sont faits d'{actine}, les épais de {myosine}.",
      "À la contraction, les filaments {glissent} l'un dans l'autre et les bandes {I} raccourcissent.",
    ],
    d: [
      "La strie {Z} coupe la bande I ; la strie {M} est au milieu de la bande H.",
      "La bande {H} est la partie claire au milieu de la bande A.",
      "La longueur des filaments ne {change pas} pendant la contraction.",
      "Les bandes I disparaissent quand le muscle s'est raccourci de {35 %}.",
      "Le nerf touche la fibre à la {plaque motrice}.",
      "Fibre {rouge} : riche en myoglobine, contraction lente. Fibre {blanche} : contraction rapide.",
      "La contraction de la fibre striée est {rapide} ; celle de la fibre lisse est {lente et puissante}.",
      "La fibre striée peut atteindre {15 cm} et {100} noyaux.",
      "La fibre lisse, en {fuseau}, mesure 20 à {500} microns ; elle n'a pas de myoglobine.",
    ],
    a: [
      [
        "Fibre striée, fibre lisse",
        ["Fibre", "Noyau", "Striation", "Contraction"],
        [
          ["Striée", "Plusieurs", "Oui", "Rapide"],
          ["Lisse", "Un seul", "Non", "Lente et puissante"],
        ],
      ],
      [
        "Les bandes et les stries",
        ["Repère", "Place"],
        [
          ["Bande I", "Claire, filaments fins"],
          ["Bande A", "Sombre, filaments épais"],
          ["Strie Z", "Au milieu de la bande I"],
          ["Bande H", "Au milieu de la bande A"],
          ["Strie M", "Au milieu de la bande H"],
        ],
      ],
    ],
    q: [
      ["Je suis la membrane de la fibre musculaire.", "Sarcolemme"],
      ["Je suis l'endroit où le nerf touche le muscle.", "Plaque motrice"],
      ["Je suis la protéine des filaments épais.", "Myosine"],
    ],
    c: [
      [
        "Que deviennent les bandes A au début de la contraction ?",
        "Elles gardent leur longueur",
        ["Elles disparaissent", "Elles s'allongent", "Elles deviennent claires"],
        "Ce sont les bandes I qui raccourcissent. Au-delà de 35 %, les bandes A raccourcissent à leur tour.",
      ],
      [
        "Quelle fibre est riche en myoglobine ?",
        "La fibre rouge",
        ["La fibre blanche", "La fibre lisse", "La fibre nerveuse"],
        "La myoglobine lui donne sa couleur et stocke l'oxygène.",
      ],
    ],
  },
  {
    id: "chimie",
    t: "De quoi le muscle est fait",
    r: "base",
    p: [41, 44],
    e: [
      "Le muscle contient de l'{eau}, des {minéraux} et des {protéines}.",
      "L'eau forme {75 à 80 %} de sa masse, surtout à l'{intérieur} des fibres.",
      "La {myoglobine} stocke l'{oxygène}.",
      "Trois protéines font les myofibrilles : {myosine}, {actine} et {tropomyosine}.",
    ],
    d: [
      "Le {phosphore} entre dans le phosphagène et l'acide {adénosine-triphosphorique}.",
      "Minéraux présents : sodium, {potassium}, magnésium, {calcium}, zinc et phosphore.",
    ],
    a: [
      [
        "Les protéines des myofibrilles",
        ["Protéine", "Part", "Place"],
        [
          ["Myosine", "35 à 40 %", "Filaments épais"],
          ["Actine", "14 %", "Filaments fins"],
          ["Tropomyosine", "4 à 5 %", "Myofibrille"],
        ],
      ],
    ],
    q: [
      ["Je stocke l'oxygène dans le muscle.", "Myoglobine"],
      ["Je suis la protéine des filaments fins.", "Actine"],
    ],
    c: [
      [
        "Quelle part de la masse du muscle est de l'eau ?",
        "75 à 80 %",
        ["35 à 40 %", "50 à 55 %", "14 %"],
        "La plus grande partie est dans les fibres.",
      ],
      [
        "Quelle est la protéine la plus abondante des myofibrilles ?",
        "La myosine",
        ["L'actine", "La tropomyosine", "La myoglobine"],
        "35 à 40 % des protéines du muscle.",
      ],
    ],
  },
  {
    id: "proprietes",
    t: "Les quatre propriétés du muscle",
    r: "base",
    p: [45, 69],
    e: [
      "Le muscle a quatre propriétés : {excitabilité}, {contractilité}, {élasticité} et {tonicité}.",
      "L'excitabilité : il répond à une excitation par une {contraction}.",
      "La {rhéobase} est l'intensité minimale qui fait contracter le muscle.",
      "Loi du {tout ou rien} : une fois le seuil atteint, la fibre donne d'emblée son {maximum}.",
      "Le {tonus} est une légère tension permanente et {involontaire}, même au repos.",
    ],
    d: [
      "La {chronaxie} est le temps de passage nécessaire d'un courant double de la {rhéobase}.",
      "Chronaxie {basse} : muscle rapide. Chronaxie {élevée} : muscle lent.",
      "Le {myographe} de Marey enregistre la contraction ; la courbe s'appelle {myogramme}.",
      "Une excitation unique donne une {secousse} : latence, {contraction}, relâchement.",
      "Excitations pendant le relâchement : tétanos {imparfait}. Pendant la contraction : tétanos {parfait}.",
      "La contraction volontaire normale est un tétanos {parfait}.",
      "Pendant la phase {réfractaire}, la fibre est inexcitable.",
      "Fibres lentes {ST} : endurance. Fibres rapides {FT} : effort bref et intense.",
      "L'élasticité est {parfaite} : le muscle revient à sa longueur de départ. Elle {amortit} les chocs.",
      "Une atteinte de la {moelle} ou du nerf, ou une longue inaction, diminue le tonus.",
    ],
    l: [["La secousse musculaire, dans l'ordre", ["Excitation", "Latence", "Contraction", "Relâchement"]]],
    a: [
      [
        "Définir chaque propriété",
        ["Propriété", "Définition"],
        [
          ["Excitabilité", "Réagir à une excitation"],
          ["Contractilité", "Se raccourcir"],
          ["Élasticité", "Reprendre sa longueur"],
          ["Tonicité", "Rester un peu tendu au repos"],
        ],
      ],
    ],
    q: [
      ["Je suis l'intensité minimale pour faire contracter un muscle.", "Rhéobase"],
      ["Je suis la tension légère d'un muscle au repos.", "Tonus"],
      ["J'enregistre la contraction d'un muscle.", "Myographe"],
    ],
    c: [
      [
        "Quel type de tétanos correspond à la contraction volontaire ?",
        "Le tétanos parfait",
        ["Le tétanos imparfait", "La secousse isolée", "La phase réfractaire"],
        "Les secousses fusionnent en une courbe régulière.",
      ],
      [
        "Un muscle à chronaxie basse est…",
        "rapide",
        ["lent", "lisse", "inexcitable"],
        "Il lui faut peu de temps pour répondre.",
      ],
    ],
  },
  {
    id: "energie",
    t: "Chaleur, électricité et énergie",
    r: "base",
    p: [70, 92],
    e: [
      "La contraction s'accompagne de phénomènes {thermiques}, {électriques}, {hormonaux}, {mécaniques} et {chimiques}.",
      "Le médiateur libéré à la plaque motrice est l'{acétylcholine}.",
      "Contraction {isotonique} : les insertions se rapprochent. Contraction {isométrique} : elles restent fixes.",
      "La contraction se fait surtout {sans} oxygène ; la restauration se fait {avec} oxygène.",
      "Le muscle lisse suit les mêmes lois, mais plus {lentement}, souvent par ondes {péristaltiques}.",
    ],
    d: [
      "Au repos, le muscle dégage environ {10} calories par minute et par kilogramme.",
      "La chaleur {initiale} se dégage pendant la contraction, la chaleur {retardée} après.",
      "Au repos, la surface du muscle est {positive} et l'intérieur {négatif}.",
      "En activité, la surface devient négative : c'est la {dépolarisation}, qui part de la plaque motrice.",
      "Travail = {poids} × {hauteur}.",
      "Exercice intense : surtout les {glucides}. Faible ou moyen : les {lipides}. Très long : les {acides gras}.",
      "La {glycolyse} dégrade le glycogène et donne de l'acide {lactique}.",
      "L'énergie libérée devient {mécanique}, {électrique} et {thermique}.",
    ],
    a: [
      [
        "Deux façons de travailler",
        ["Travail", "Contraction", "Insertions", "Mesure"],
        [
          ["Dynamique", "Isotonique", "Se rapprochent", "Ergomètre"],
          ["Statique", "Isométrique", "Restent fixes", "Dynamomètre"],
        ],
      ],
      [
        "Les réactions chimiques",
        ["Réaction", "Oxygène"],
        [
          ["Glycolyse", "Sans oxygène"],
          ["Hydrolyse des composés phosphorés", "Sans oxygène"],
          ["Oxydations", "Avec oxygène"],
        ],
      ],
    ],
    q: [
      ["Je suis le médiateur chimique de la plaque motrice.", "Acétylcholine"],
      ["Je suis l'acide produit par la glycolyse.", "Acide lactique"],
    ],
    c: [
      [
        "Tu portes un sac sans bouger. La contraction est…",
        "isométrique",
        ["isotonique", "péristaltique", "réfractaire"],
        "Les insertions restent fixes : c'est un travail statique.",
      ],
      [
        "Quel carburant domine dans un exercice intense ?",
        "Les glucides",
        ["Les lipides", "Les protéines", "Les vitamines"],
        "Les lipides dominent quand l'effort est faible ou moyen.",
      ],
    ],
  },
  {
    id: "tete",
    t: "Les muscles de la tête",
    r: "tete",
    p: [93, 106],
    e: [
      "Le corps compte {637} muscles striés : {7} impairs et {315} paires.",
      "La tête a trois groupes : muscles {annexés} aux organes, {masticateurs} et {peauciers}.",
      "Les quatre masticateurs, de chaque côté : {temporal}, {masséter}, ptérygoïdiens {interne} et {externe}.",
      "Les peauciers bougent la {peau} : ils font la {mimique}.",
      "Tous les peauciers dépendent du nerf {facial}.",
    ],
    d: [
      "Le {temporal} va de la fosse temporale au maxillaire inférieur.",
      "Le {masséter} va de l'arcade {zygomatique} à l'angle de la mâchoire.",
      "Les ptérygoïdiens vont du {sphénoïde} au maxillaire inférieur ; ce sont les plus {profonds}.",
      "L'{orbiculaire} des paupières ferme l'œil ; celui des lèvres ferme la bouche.",
      "Le {buccinateur} sert à souffler et à siffler.",
      "Le {myrtiforme} rétrécit la narine ; le {dilatateur} l'agrandit.",
    ],
    a: [
      [
        "Les muscles des émotions",
        ["Émotion", "Muscle"],
        [
          ["Étonnement", "Frontal"],
          ["Colère", "Sourcilier"],
          ["Joie", "Zygomatiques"],
          ["Sourire", "Risorius"],
          ["Menace", "Canin"],
          ["Frayeur", "Peaucier du cou"],
        ],
      ],
    ],
    q: [
      ["Je suis le muscle de la colère.", "Sourcilier"],
      ["Je commande tous les muscles peauciers.", "Nerf facial"],
      ["Je vais de l'arcade zygomatique à l'angle de la mâchoire.", "Masséter"],
    ],
    c: [
      [
        "Quel muscle est masticateur ?",
        "Le masséter",
        ["Le buccinateur", "Le risorius", "Le frontal"],
        "Les masticateurs sont le temporal, le masséter et les deux ptérygoïdiens.",
      ],
      [
        "Quel est le muscle de l'étonnement ?",
        "Le frontal",
        ["Le canin", "Le sourcilier", "Le risorius"],
        "Il élève les sourcils et les paupières supérieures.",
      ],
    ],
  },
  {
    id: "cou",
    t: "Les muscles du cou",
    r: "tete",
    p: [107, 117],
    e: [
      "Le cou a trois groupes : {prévertébraux}, {sus et sous-hyoïdiens}, {latéraux}.",
      "Les prévertébraux {fléchissent} la tête.",
      "Les sus-hyoïdiens {élèvent} l'os hyoïde ; les sous-hyoïdiens l'{abaissent}.",
      "Sur le côté, de la profondeur à la surface : {scalènes}, {sterno-cléido-mastoïdien}, {peaucier} du cou.",
      "Un seul sterno-cléido-mastoïdien contracté donne l'attitude du {torticolis}.",
    ],
    d: [
      "Si l'os hyoïde est fixe, les sus-hyoïdiens abaissent la {mâchoire} inférieure.",
      "Les trois scalènes vont des vertèbres {cervicales} aux {deux} premières côtes.",
      "Les scalènes qui élèvent les côtes aident l'{inspiration}.",
      "Le sterno-cléido-mastoïdien va de l'{occipital} et de la mastoïde au {sternum} et à la clavicule.",
      "D'un seul côté, il incline la tête de {son côté}, la fléchit et la tourne du côté {opposé}.",
      "Le peaucier du cou est le muscle de la {frayeur}.",
    ],
    l: [
      [
        "Les muscles prévertébraux",
        ["Grand droit antérieur", "Petit droit antérieur", "Droit latéral", "Long du cou"],
        1,
      ],
      ["Les muscles sus-hyoïdiens", ["Stylo-hyoïdien", "Digastrique", "Mylo-hyoïdien", "Génio-hyoïdien"], 1],
      [
        "Les muscles sous-hyoïdiens",
        ["Sterno-cléido-hyoïdien", "Sterno-thyroïdien", "Thyro-hyoïdien", "Omo-hyoïdien"],
        1,
      ],
      [
        "Côté du cou, de la profondeur à la surface",
        ["Scalènes", "Sterno-cléido-mastoïdien", "Peaucier du cou"],
      ],
    ],
    q: [
      ["Quand je me contracte seul, je donne le torticolis.", "Sterno-cléido-mastoïdien"],
      ["Nous allons du cou aux deux premières côtes.", "Scalènes"],
    ],
    c: [
      [
        "Quel muscle est sus-hyoïdien ?",
        "Le digastrique",
        ["L'omo-hyoïdien", "Le thyro-hyoïdien", "Le sterno-thyroïdien"],
        "Les trois autres sont sous-hyoïdiens.",
      ],
      [
        "Quel est le rôle des sous-hyoïdiens ?",
        "Abaisser l'os hyoïde",
        ["Élever l'os hyoïde", "Fermer la mâchoire", "Élever les côtes"],
        "Les sus-hyoïdiens l'élèvent pendant la déglutition.",
      ],
    ],
  },
  {
    id: "dos",
    t: "Les muscles de la nuque et du dos",
    r: "tronc",
    p: [118, 125],
    e: [
      "Le dos a des muscles {profonds}, le long de la colonne, et des muscles {superficiels}.",
      "Les muscles profonds {étendent} le rachis et la tête.",
      "Les deux plus superficiels sont le {trapèze} et le {grand dorsal}.",
      "Le trapèze élève le moignon de l'{épaule}.",
      "Le grand dorsal est {adducteur} et rotateur {interne} du bras ; il sert à {grimper}.",
    ],
    d: [
      "À la nuque : {splénius}, {complexus}, droits postérieurs et obliques de la tête.",
      "Au tronc, les muscles {spinaux} forment la {masse commune}.",
      "Contractés d'un seul côté, les muscles profonds {inclinent} et tournent la colonne.",
      "Le trapèze va de l'{occipital} et de la colonne à l'{épine de l'omoplate} et à la clavicule.",
      "Le grand dorsal va de la crête {iliaque} et du bas de la colonne au haut de l'{humérus}.",
      "Si l'omoplate est fixe, le trapèze {étend} la tête.",
    ],
    l: [
      [
        "Muscles superficiels, de la profondeur à la surface",
        ["Petits dentelés postérieurs", "Rhomboïdes", "Trapèze et grand dorsal"],
      ],
    ],
    q: [
      ["Je suis le muscle de l'action de grimper.", "Grand dorsal"],
      ["J'élève le moignon de l'épaule et je pars de l'occipital.", "Trapèze"],
    ],
    c: [
      [
        "Où se termine le grand dorsal ?",
        "En haut de l'humérus",
        ["Sur l'occipital", "Sur le sternum", "Sur le radius"],
        "Il part du bassin et de la moitié basse de la colonne.",
      ],
      [
        "Quel est le rôle des muscles spinaux ?",
        "Étendre la colonne",
        ["Fléchir la colonne", "Abaisser les côtes", "Fléchir le bras"],
        "Ils sont le long des apophyses épineuses.",
      ],
    ],
  },
  {
    id: "thorax",
    t: "Les muscles du thorax",
    r: "tronc",
    p: [126, 131],
    e: [
      "Muscles principaux : {grand pectoral}, {petit pectoral}, {sous-clavier}, {grand dentelé} et {intercostaux}.",
      "Le grand pectoral est {adducteur} de l'humérus.",
      "Les intercostaux ferment les espaces entre les {côtes} et servent à la {respiration}.",
    ],
    d: [
      "Le grand pectoral va de la face antérieure du {thorax} au haut de l'{humérus}.",
      "Le petit pectoral va de l'apophyse {coracoïde} aux {3e, 4e et 5e} côtes.",
      "Le sous-clavier va de la {clavicule} à la {première} côte.",
      "Le grand dentelé va du bord interne de l'{omoplate} aux {dix} premières côtes.",
      "Si le thorax est fixe, le grand dentelé pousse l'épaule en {avant}.",
    ],
    a: [
      [
        "Trajet et action",
        ["Muscle", "Trajet", "Action"],
        [
          ["Grand pectoral", "Thorax → humérus", "Adducteur du bras"],
          ["Petit pectoral", "Coracoïde → côtes 3, 4, 5", "Abaisse l'épaule, inspire"],
          ["Sous-clavier", "Clavicule → 1re côte", "Inspire"],
          ["Grand dentelé", "Omoplate → dix côtes", "Avance l'épaule, inspire"],
        ],
      ],
    ],
    q: [
      ["Je vais de la coracoïde aux 3e, 4e et 5e côtes.", "Petit pectoral"],
      ["Je m'enroule autour du thorax depuis l'omoplate.", "Grand dentelé"],
    ],
    c: [
      [
        "Quelle est l'action du grand pectoral ?",
        "Adducteur du bras",
        ["Abducteur du bras", "Extenseur de l'avant-bras", "Rotateur externe du bras"],
        "Il rapproche l'humérus du tronc.",
      ],
      [
        "Où finit le sous-clavier ?",
        "Sur la première côte",
        ["Sur l'humérus", "Sur la cinquième côte", "Sur l'acromion"],
        "Il part de la clavicule, juste au-dessus.",
      ],
    ],
  },
  {
    id: "abdomen",
    t: "Les muscles de l'abdomen",
    r: "tronc",
    p: [132, 137],
    e: [
      "Cinq muscles de chaque côté : {grand droit}, {pyramidal}, {grand oblique}, {petit oblique} et {transverse}.",
      "Ils {protègent} les viscères et les {compriment} pour la défécation, la miction et l'expiration forcée.",
      "Ils {fléchissent} le thorax.",
      "La ligne {blanche} sépare les deux grands droits.",
      "Les points faibles sont l'anneau {ombilical} et le canal {inguinal} : des {hernies} y sont possibles.",
    ],
    d: [
      "Le grand droit va du bas du thorax au {pubis}.",
      "Le pyramidal est devant la partie {basse} du grand droit, dans sa gaine.",
      "Le {grand oblique} est le plus superficiel des muscles larges ; le {transverse} est le plus profond.",
      "Le grand oblique va du thorax à la crête {iliaque} et à la ligne blanche.",
      "Le transverse va de la colonne {lombaire} à la ligne blanche.",
    ],
    l: [["Muscles larges, de la surface à la profondeur", ["Grand oblique", "Petit oblique", "Transverse"]]],
    q: [
      ["Je suis la bande fibreuse entre les deux grands droits.", "Ligne blanche"],
      ["Je suis le muscle large le plus profond de l'abdomen.", "Transverse"],
    ],
    c: [
      [
        "Où se forment les hernies inguinales ?",
        "Au canal inguinal",
        ["À l'ombilic", "Au centre phrénique", "À la crête iliaque"],
        "C'est un point faible, en bas de la paroi.",
      ],
      [
        "Quel muscle large est le plus superficiel ?",
        "Le grand oblique",
        ["Le petit oblique", "Le transverse", "Le carré des lombes"],
        "Ses fibres descendent en avant.",
      ],
    ],
  },
  {
    id: "diaphragme",
    t: "Diaphragme, psoas-iliaque, carré des lombes",
    r: "tronc",
    p: [138, 147],
    e: [
      "Le {diaphragme} est un muscle plat, en {dôme}, qui sépare le thorax de l'abdomen.",
      "C'est le muscle essentiel de la {respiration} ; il dépend du nerf {phrénique}.",
      "Le {psoas-iliaque} fléchit la cuisse sur le bassin.",
      "Le {carré des lombes} incline la colonne de son côté.",
    ],
    d: [
      "Les fibres du diaphragme rejoignent un tendon central, le {centre phrénique}.",
      "L'empreinte du {cœur} le divise en deux {coupoles}.",
      "En haut, il touche le {cœur} et les {poumons} ; en bas, le {foie}, l'{estomac} et la {rate}.",
      "Il laisse passer la {veine cave inférieure}, l'{œsophage} et l'{aorte}.",
      "Le psoas-iliaque va de la colonne {lombaire} et de l'aile iliaque au {petit trochanter}.",
      "Le carré des lombes va de la crête iliaque à la colonne et à la {12e} côte ; il aide à {expirer}.",
    ],
    l: [["Ce qui traverse le diaphragme", ["Veine cave inférieure", "Œsophage", "Aorte"], 1]],
    a: [
      [
        "Trois muscles intérieurs",
        ["Muscle", "Fin du trajet", "Action"],
        [
          ["Diaphragme", "Centre phrénique", "Respirer"],
          ["Psoas-iliaque", "Petit trochanter", "Fléchir la cuisse"],
          ["Carré des lombes", "Colonne et 12e côte", "Incliner la colonne"],
        ],
      ],
    ],
    q: [
      ["Je suis le nerf du diaphragme.", "Nerf phrénique"],
      ["Je me fixe sur le petit trochanter et je fléchis la cuisse.", "Psoas-iliaque"],
    ],
    c: [
      [
        "Quel organe est sous le diaphragme ?",
        "Le foie",
        ["Le cœur", "Le poumon droit", "Le péricarde"],
        "Avec l'estomac et la rate, il touche sa face inférieure.",
      ],
      [
        "Quel est le muscle principal de la respiration ?",
        "Le diaphragme",
        ["Le grand pectoral", "Le carré des lombes", "Le trapèze"],
        "Les autres aident seulement.",
      ],
    ],
  },
  {
    id: "epaule",
    t: "Les muscles de l'épaule",
    r: "sup",
    p: [148, 152],
    e: [
      "Six muscles : {deltoïde}, {sus-épineux}, {sous-épineux}, {petit rond}, {grand rond} et {sous-scapulaire}.",
      "{Deltoïde} et {sus-épineux} écartent le bras : ils sont abducteurs.",
      "{Sous-épineux} et {petit rond} tournent le bras en dehors.",
      "{Grand rond} et {sous-scapulaire} rapprochent le bras et le tournent en dedans.",
    ],
    d: [
      "Le deltoïde va de la {clavicule}, de l'épine et de l'{acromion} à la face externe de l'humérus.",
      "Il donne à l'épaule sa forme {arrondie}.",
      "Sus-épineux, sous-épineux et petit rond finissent sur la {grosse} tubérosité de l'humérus.",
      "Le grand rond finit sur la coulisse {bicipitale}.",
      "Le sous-scapulaire part de la face {antérieure} de l'omoplate et finit sur la {petite} tubérosité.",
    ],
    a: [
      [
        "Insertions et action",
        ["Muscle", "Départ", "Arrivée", "Action"],
        [
          ["Deltoïde", "Clavicule, épine, acromion", "Face externe de l'humérus", "Abducteur"],
          ["Sus-épineux", "Omoplate, au-dessus de l'épine", "Grosse tubérosité", "Abducteur"],
          [
            "Sous-épineux et petit rond",
            "Omoplate, au-dessous de l'épine",
            "Grosse tubérosité",
            "Rotateur externe",
          ],
          ["Grand rond", "Omoplate", "Coulisse bicipitale", "Adducteur, rotateur interne"],
          [
            "Sous-scapulaire",
            "Face antérieure de l'omoplate",
            "Petite tubérosité",
            "Adducteur, rotateur interne",
          ],
        ],
      ],
    ],
    q: [
      ["Je donne à l'épaule sa forme arrondie.", "Deltoïde"],
      ["Je pars de la face antérieure de l'omoplate.", "Sous-scapulaire"],
    ],
    c: [
      [
        "Quel muscle est rotateur externe du bras ?",
        "Le petit rond",
        ["Le grand rond", "Le sous-scapulaire", "Le deltoïde"],
        "Avec le sous-épineux.",
      ],
      [
        "Où finit le sous-scapulaire ?",
        "Sur la petite tubérosité",
        ["Sur la grosse tubérosité", "Sur la coulisse bicipitale", "Sur l'olécrane"],
        "Les trois muscles postérieurs finissent sur la grosse tubérosité.",
      ],
    ],
  },
  {
    id: "bras",
    t: "Les muscles du bras",
    r: "sup",
    p: [153, 158],
    e: [
      "Loge antérieure : {biceps brachial}, {coraco-brachial} et {brachial antérieur}.",
      "Loge postérieure : un seul muscle, le {triceps brachial}.",
      "Le biceps et le brachial antérieur {fléchissent} l'avant-bras.",
      "Le triceps l'{étend}.",
    ],
    d: [
      "Le biceps part de l'{omoplate} par {deux} tendons et finit sur la tubérosité {bicipitale} du radius.",
      "Le coraco-brachial va de la {coracoïde} à l'humérus ; il le porte en avant et en {dedans}.",
      "Le brachial antérieur finit sur l'apophyse {coronoïde} du cubitus.",
      "Le triceps a trois chefs : {longue portion}, {vaste externe} et {vaste interne}.",
      "La longue portion part de l'{omoplate}, les deux vastes de la face postérieure de l'{humérus}.",
      "Le triceps finit sur l'{olécrane}.",
    ],
    l: [["Les trois chefs du triceps brachial", ["Longue portion", "Vaste externe", "Vaste interne"], 1]],
    a: [
      [
        "Insertions et action",
        ["Muscle", "Départ", "Arrivée", "Action"],
        [
          ["Biceps brachial", "Omoplate", "Tubérosité bicipitale du radius", "Fléchit l'avant-bras"],
          ["Coraco-brachial", "Apophyse coracoïde", "Humérus", "Avance l'humérus"],
          [
            "Brachial antérieur",
            "Face antérieure de l'humérus",
            "Coronoïde du cubitus",
            "Fléchit l'avant-bras",
          ],
          ["Triceps brachial", "Omoplate et humérus", "Olécrane", "Étend l'avant-bras"],
        ],
      ],
    ],
    q: [
      ["Je suis le seul muscle de la loge postérieure du bras.", "Triceps brachial"],
      ["Je finis sur la tubérosité bicipitale du radius.", "Biceps brachial"],
    ],
    c: [
      [
        "Où finit le triceps brachial ?",
        "Sur l'olécrane",
        ["Sur la coronoïde", "Sur le radius", "Sur la coracoïde"],
        "Il tire sur le cubitus et étend l'avant-bras.",
      ],
      [
        "Quel muscle fléchit l'avant-bras ?",
        "Le brachial antérieur",
        ["Le triceps brachial", "Le deltoïde", "Le sus-épineux"],
        "Comme le biceps brachial.",
      ],
    ],
  },
  {
    id: "avantbras",
    t: "Les muscles de l'avant-bras",
    r: "sup",
    p: [159, 178],
    e: [
      "L'avant-bras a trois loges : {antérieure}, {externe} et {postérieure}.",
      "La loge antérieure a {quatre} plans et {huit} muscles : elle {fléchit} et met en pronation.",
      "La loge externe a {quatre} muscles : deux {supinateurs} et deux {radiaux}.",
      "La loge postérieure a {huit} muscles en deux couches : elle {étend}.",
    ],
    d: [
      "Les palmaires et le cubital antérieur vont de l'{épitrochlée} au {carpe} ; ils fléchissent la main.",
      "Le {fléchisseur commun superficiel} donne quatre tendons aux quatre derniers doigts.",
      "Le {carré pronateur} est le plus profond, tendu entre cubitus et radius.",
      "Le long {supinateur} ne suit pas son nom : il {fléchit} l'avant-bras.",
      "Les deux {radiaux} vont de l'humérus aux {2e et 3e} métacarpiens ; ils étendent la main.",
      "Le cubital {postérieur} va de l'{épicondyle} au 5e métacarpien.",
      "L'{anconé} va de l'humérus au cubitus ; il étend l'avant-bras.",
      "Gaines synoviales des fléchisseurs : une {radiale}, une {cubitale} et trois {digitales}.",
    ],
    l: [
      [
        "Loge antérieure, plan superficiel",
        ["Grand palmaire", "Petit palmaire", "Cubital antérieur", "Rond pronateur"],
        1,
      ],
      ["Loge externe", ["Court supinateur", "Long supinateur", "Premier radial", "Deuxième radial"], 1],
      [
        "Loge postérieure, couche superficielle",
        ["Anconé", "Cubital postérieur", "Extenseur propre du 5e doigt", "Extenseur commun des doigts"],
        1,
      ],
      [
        "Loge postérieure, couche profonde",
        [
          "Extenseur propre de l'index",
          "Long abducteur du pouce",
          "Court extenseur du pouce",
          "Long extenseur du pouce",
        ],
        1,
      ],
    ],
    a: [
      [
        "Dans quelle loge ?",
        ["Muscle", "Loge"],
        [
          ["Rond pronateur", "Antérieure"],
          ["Carré pronateur", "Antérieure"],
          ["Fléchisseur propre du pouce", "Antérieure"],
          ["Premier radial", "Externe"],
          ["Court supinateur", "Externe"],
          ["Anconé", "Postérieure"],
          ["Extenseur commun des doigts", "Postérieure"],
        ],
      ],
    ],
    q: [
      ["Je m'appelle supinateur, mais je fléchis l'avant-bras.", "Long supinateur"],
      ["Je suis le muscle le plus profond de la loge antérieure.", "Carré pronateur"],
    ],
    c: [
      [
        "Où s'arrêtent les deux radiaux ?",
        "Sur les 2e et 3e métacarpiens",
        ["Sur le 5e métacarpien", "Sur le carpe", "Sur l'olécrane"],
        "Le cubital postérieur, lui, finit sur le 5e métacarpien.",
      ],
      [
        "Quel relief sert de départ aux palmaires ?",
        "L'épitrochlée",
        ["L'épicondyle", "L'olécrane", "L'acromion"],
        "Les fléchisseurs partent en dedans, les extenseurs de l'épicondyle, en dehors.",
      ],
    ],
  },
  {
    id: "main",
    t: "Les muscles de la main",
    r: "sup",
    p: [179, 186],
    e: [
      "La main a trois groupes : {thénar} en dehors, {hypothénar} en dedans, et un groupe {moyen}.",
      "L'éminence thénar a {quatre} muscles qui bougent le {pouce}.",
      "L'éminence hypothénar a {quatre} muscles, du côté du {petit doigt}.",
      "Le groupe moyen réunit les {interosseux} et les {lombricaux}.",
    ],
    d: [
      "Les muscles thénar vont du {carpe} au squelette du pouce.",
      "Le {palmaire cutané} est un muscle peaucier de l'éminence hypothénar.",
      "Les interosseux vont des {métacarpiens} aux phalanges.",
      "Les lombricaux tiennent aux tendons {fléchisseurs} des doigts.",
    ],
    l: [
      [
        "Les muscles thénar",
        ["Court abducteur du pouce", "Court fléchisseur du pouce", "Opposant du pouce", "Adducteur du pouce"],
        1,
      ],
      [
        "Les muscles hypothénar",
        ["Palmaire cutané", "Court fléchisseur du 5e doigt", "Adducteur du 5e doigt", "Opposant du 5e doigt"],
        1,
      ],
    ],
    q: [
      ["Je suis la bosse de la paume, côté pouce.", "Éminence thénar"],
      ["Nous tenons aux tendons fléchisseurs des doigts.", "Lombricaux"],
    ],
    c: [
      [
        "Quel muscle appartient à l'éminence hypothénar ?",
        "Le palmaire cutané",
        ["L'opposant du pouce", "Les lombricaux", "Le carré pronateur"],
        "C'est un muscle peaucier, du côté du petit doigt.",
      ],
      [
        "Que ferment les muscles interosseux ?",
        "Les espaces entre les métacarpiens",
        ["La gaine radiale", "Le canal carpien", "Les espaces entre les côtes"],
        "Ils vont des métacarpiens aux phalanges.",
      ],
    ],
    n: "Le cours écrit « adducteur du 5e doigt ». Les livres d'anatomie disent en général « abducteur ». Garde le mot du cours et vérifie avec ton enseignant.",
  },
  {
    id: "bassin",
    t: "Les muscles du bassin",
    r: "inf",
    p: [187, 191],
    e: [
      "Le bassin a deux groupes : {fessiers} et {pelvi-trochantériens}.",
      "Les trois fessiers sont le {grand}, le {moyen} et le {petit}.",
      "Les fessiers {étendent} et {écartent} la cuisse.",
      "Les pelvi-trochantériens tournent la cuisse en {dehors}.",
    ],
    d: [
      "Les fessiers vont de l'aile iliaque et du {sacrum} au grand trochanter et à la ligne {âpre}.",
      "Ils sont très développés chez l'homme à cause de la station {debout}.",
      "Les pelvi-trochantériens vont du bassin au {grand trochanter}.",
    ],
    l: [
      ["Les fessiers, de la surface à la profondeur", ["Grand fessier", "Moyen fessier", "Petit fessier"]],
      [
        "Les pelvi-trochantériens",
        [
          "Pyramidal du bassin",
          "Obturateur interne",
          "Jumeaux supérieur et inférieur",
          "Obturateur externe",
          "Carré crural",
        ],
        1,
      ],
    ],
    q: [
      ["Je suis le fessier le plus superficiel.", "Grand fessier"],
      ["Nous tournons tous la cuisse en dehors.", "Pelvi-trochantériens"],
    ],
    c: [
      [
        "Quelle est l'action des pelvi-trochantériens ?",
        "Rotation externe de la cuisse",
        ["Rotation interne de la cuisse", "Flexion de la jambe", "Adduction de la cuisse"],
        "Ils tirent le grand trochanter vers l'arrière.",
      ],
      [
        "Quel muscle est pelvi-trochantérien ?",
        "Le carré crural",
        ["Le carré des lombes", "Le couturier", "Le moyen fessier"],
        "Avec le pyramidal, les obturateurs et les jumeaux.",
      ],
    ],
  },
  {
    id: "cuisse",
    t: "Les muscles de la cuisse",
    r: "inf",
    p: [192, 202],
    e: [
      "La cuisse a trois loges : {antérieure}, {interne} et {postérieure}.",
      "En avant : {couturier}, {quadriceps crural} et {tenseur du fascia lata}.",
      "En dedans : les {adducteurs}, le {pectiné} et le {droit interne} ; ils rapprochent la cuisse.",
      "En arrière : les {ischio-jambiers} ; ils étendent la cuisse et {fléchissent} la jambe.",
      "Le quadriceps {étend} la jambe.",
    ],
    d: [
      "Le {couturier}, très long, va de l'os iliaque à la face interne du {tibia} ; il fléchit la cuisse et la tourne en dehors.",
      "Les quatre chefs du quadriceps se réunissent en un tendon sur la {rotule}.",
      "Le {droit antérieur} part de l'os iliaque, les trois autres chefs du {fémur}.",
      "Les adducteurs vont du {pubis} à la ligne {âpre} du fémur.",
      "Le {droit interne} finit sur le tibia : il fléchit aussi la jambe.",
      "Les ischio-jambiers partent de la tubérosité {ischiatique}.",
    ],
    l: [
      ["Les quatre chefs du quadriceps", ["Droit antérieur", "Crural", "Vaste externe", "Vaste interne"], 1],
      [
        "La loge interne",
        ["Pectiné", "Moyen adducteur", "Petit adducteur", "Grand adducteur", "Droit interne"],
        1,
      ],
      ["Les ischio-jambiers", ["Demi-membraneux", "Demi-tendineux", "Biceps crural"], 1],
    ],
    a: [
      [
        "Loge et action",
        ["Muscle", "Loge", "Action"],
        [
          ["Quadriceps", "Antérieure", "Étend la jambe"],
          ["Couturier", "Antérieure", "Fléchit la cuisse"],
          ["Grand adducteur", "Interne", "Rapproche la cuisse"],
          ["Biceps crural", "Postérieure", "Fléchit la jambe"],
        ],
      ],
    ],
    q: [
      ["Je suis très long et je croise la cuisse en écharpe.", "Couturier"],
      ["Nous partons de la tubérosité ischiatique.", "Ischio-jambiers"],
    ],
    c: [
      [
        "Quel muscle est un ischio-jambier ?",
        "Le demi-tendineux",
        ["Le droit interne", "Le pectiné", "Le couturier"],
        "Avec le demi-membraneux et le biceps crural.",
      ],
      [
        "Quel chef du quadriceps part de l'os iliaque ?",
        "Le droit antérieur",
        ["Le crural", "Le vaste externe", "Le vaste interne"],
        "Il peut donc aussi fléchir la hanche.",
      ],
    ],
  },
  {
    id: "jambe",
    t: "Les muscles de la jambe",
    r: "inf",
    p: [203, 213],
    e: [
      "La jambe a trois loges : {antérieure}, {postérieure} et {externe}.",
      "En avant, les muscles {fléchissent} le pied et {étendent} les orteils.",
      "En arrière, le {triceps sural} étend le pied par le tendon d'{Achille}.",
      "En dehors, les deux {péroniers latéraux} portent la plante du pied en dehors.",
    ],
    d: [
      "Le triceps sural réunit les deux {jumeaux}, venus du fémur, et le {soléaire}, venu du tibia.",
      "Le tendon d'Achille se fixe sur le {calcanéum}.",
      "Le {jambier antérieur} va du tibia au tarse et fléchit le pied.",
      "Le {jambier postérieur} va du tibia au tarse et étend le pied.",
      "Le {poplité} va du fémur au tibia et fléchit la jambe.",
      "Le {long} péronier latéral traverse la plante et finit sur le {premier} métatarsien ; il soutient la voûte.",
      "Le {court} péronier latéral finit sur le {5e} métatarsien.",
    ],
    l: [
      [
        "La loge antérieure",
        [
          "Jambier antérieur",
          "Extenseur commun des orteils",
          "Extenseur propre du gros orteil",
          "Péronier antérieur",
        ],
        1,
      ],
      [
        "Loge postérieure, couche profonde",
        [
          "Poplité",
          "Jambier postérieur",
          "Fléchisseur commun des orteils",
          "Fléchisseur propre du gros orteil",
        ],
        1,
      ],
      ["Les trois chefs du triceps sural", ["Jumeau externe", "Jumeau interne", "Soléaire"], 1],
    ],
    a: [
      [
        "Action de chaque muscle",
        ["Muscle", "Loge", "Action"],
        [
          ["Jambier antérieur", "Antérieure", "Fléchit le pied"],
          ["Triceps sural", "Postérieure", "Étend le pied"],
          ["Poplité", "Postérieure", "Fléchit la jambe"],
          ["Court péronier latéral", "Externe", "Porte la plante en dehors"],
        ],
      ],
    ],
    q: [
      ["Je relie le triceps sural au calcanéum.", "Tendon d'Achille"],
      ["Je traverse la plante du pied et je soutiens sa voûte.", "Long péronier latéral"],
    ],
    c: [
      [
        "Quel muscle fait partie du triceps sural ?",
        "Le soléaire",
        ["Le poplité", "Le jambier postérieur", "Le couturier"],
        "Avec les deux jumeaux.",
      ],
      [
        "Quelle est l'action du jambier antérieur ?",
        "Fléchir le pied sur la jambe",
        ["Étendre le pied", "Fléchir la jambe", "Fléchir les orteils"],
        "Il est dans la loge antérieure.",
      ],
    ],
  },
  {
    id: "pied",
    t: "Les muscles du pied",
    r: "inf",
    p: [214, 220],
    e: [
      "Le dos du pied n'a qu'un muscle, le {pédieux}.",
      "Le pédieux {étend} les quatre premiers orteils.",
      "La plante a trois groupes : {interne}, {externe} et {moyen}, comme la main.",
    ],
    d: [
      "Le pédieux part du {calcanéum} et donne {quatre} tendons.",
      "Le groupe interne bouge le {gros orteil}, le groupe externe le {5e} orteil.",
      "Le groupe moyen réunit {interosseux}, lombricaux et deux muscles courts.",
      "La {chair carrée de Sylvius} et le court fléchisseur plantaire {fléchissent} les orteils.",
    ],
    l: [
      [
        "Groupe interne de la plante",
        ["Adducteur du gros orteil", "Court fléchisseur du gros orteil", "Abducteur du gros orteil"],
        1,
      ],
    ],
    q: [
      ["Je suis le seul muscle du dos du pied.", "Pédieux"],
      ["Je suis un muscle court et carré de la plante, au nom d'un médecin.", "Chair carrée de Sylvius"],
    ],
    c: [
      [
        "D'où part le pédieux ?",
        "Du calcanéum",
        ["Du tibia", "De l'astragale", "Du péroné"],
        "Il va vers les quatre premiers orteils.",
      ],
      [
        "Quel est le rôle de la chair carrée de Sylvius ?",
        "Fléchir les orteils",
        ["Étendre les orteils", "Écarter le gros orteil", "Étendre le pied"],
        "Comme le court fléchisseur plantaire.",
      ],
    ],
    n: "Pour le 5e orteil, la diapo 218 écrit « adducteur » et le schéma de la diapo 220 écrit « abducteur ». Demande à ton enseignant quel mot il attend.",
  },
];
