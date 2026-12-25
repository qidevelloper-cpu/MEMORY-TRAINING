/* Fiches « Articulations », écrites d'après le cours d'arthrologie de l'INFAS, avec nos mots. Format : voir cours-soins-os.js. */
const FICHES_ARTICULATIONS = [
  {
    id: "classes",
    t: "Classer les articulations",
    r: "base",
    p: [2, 17],
    e: [
      "L'{arthrologie} étudie les articulations ; la {syndesmologie} étudie surtout les ligaments.",
      "Selon la mobilité : {synarthroses} fixes, {amphiarthroses} peu mobiles, {diarthroses} mobiles.",
      "Selon la structure : {fibreuses}, {cartilagineuses}, {fibro-cartilagineuses} et {synoviales}.",
      "Une articulation {unit} deux os et permet leur {mobilité}.",
    ],
    d: [
      "Exemple de synarthrose : les {sutures} du crâne.",
      "Exemple d'amphiarthrose : les {disques intervertébraux}.",
      "Exemple de fibro-cartilagineuse : la symphyse {pubienne}.",
      "L'articulation entre manubrium et corps du sternum est {cartilagineuse} : elle s'ossifie avec l'âge.",
      "Une articulation synoviale est une {diarthrose}.",
    ],
    a: [
      [
        "Trois degrés de mobilité",
        ["Type", "Mobilité", "Exemple"],
        [
          ["Synarthrose", "Immobile", "Sutures du crâne"],
          ["Amphiarthrose", "Semi-mobile", "Disques intervertébraux"],
          ["Diarthrose", "Mobile", "Épaule"],
        ],
      ],
    ],
    q: [
      ["Je suis une articulation fixe, comme les sutures du crâne.", "Synarthrose"],
      ["Je suis la science des articulations.", "Arthrologie"],
    ],
    c: [
      [
        "La symphyse pubienne est une articulation…",
        "semi-mobile",
        ["immobile", "très mobile", "synoviale"],
        "C'est une amphiarthrose, de structure fibro-cartilagineuse.",
      ],
      [
        "Quel est l'autre nom des articulations synoviales ?",
        "Diarthroses",
        ["Synarthroses", "Amphiarthroses", "Sutures"],
        "Ce sont les plus mobiles.",
      ],
    ],
  },
  {
    id: "surfaces",
    t: "Les six diarthroses",
    r: "base",
    p: [19, 35],
    e: [
      "Une diarthrose a trois éléments : {surfaces articulaires}, moyens d'{union} et moyens de {glissement}.",
      "Les surfaces sont couvertes de {cartilage} articulaire, lisse et {compressible}.",
      "Selon la forme des surfaces, on distingue {six} diarthroses.",
      "Quand deux surfaces s'accordent mal, un {bourrelet} ou un {ménisque} complète le contact.",
    ],
    d: [
      "Le cartilage est fait de {chondrocytes} noyés dans la {chondrine}.",
      "Le cartilage abîmé gêne l'articulation, comme dans le {rhumatisme}.",
      "{Énarthrose} : deux morceaux de sphère. {Condylienne} : deux ellipsoïdes.",
      "{Trochléenne} : une poulie. {Trochoïde} : un cylindre qui tourne.",
      "{Arthrodie} : surfaces planes, simple glissement.",
      "Le {bourrelet} adhère à l'os ; le {ménisque} est libre entre les deux surfaces.",
      "Les deux tiennent par leur bord à la {capsule}.",
      "Le cartilage articulaire est {lisse}, souple, {extensible} et compressible.",
    ],
    a: [
      [
        "Les six diarthroses",
        ["Type", "Forme", "Exemple"],
        [
          ["Énarthrose", "Sphère", "Épaule, hanche"],
          ["Condylienne", "Ellipsoïde", "Radio-carpienne"],
          ["En selle", "Emboîtement réciproque", "Trapézo-métacarpienne du pouce"],
          ["Trochléenne", "Poulie", "Huméro-cubitale"],
          ["Trochoïde", "Cylindre", "Radio-cubitale supérieure"],
          ["Arthrodie", "Surfaces planes", "Acromio-claviculaire"],
        ],
      ],
    ],
    q: [
      ["Je suis une articulation à surfaces planes.", "Arthrodie"],
      ["Je suis une cellule du cartilage.", "Chondrocyte"],
      ["Je suis posé librement entre deux surfaces, dans le genou.", "Ménisque"],
    ],
    c: [
      [
        "De quel type est l'articulation de la hanche ?",
        "Énarthrose",
        ["Trochléenne", "Arthrodie", "Trochoïde"],
        "La tête du fémur est une sphère.",
      ],
      [
        "Quelle articulation est en selle ?",
        "Trapézo-métacarpienne du pouce",
        ["Radio-carpienne", "Huméro-cubitale", "Acromio-claviculaire"],
        "Elle donne au pouce sa grande mobilité.",
      ],
    ],
    n: "La diapo 29 dit pour l'articulation en selle « concave suivant un axe, concave suivant l'autre ». Une selle est concave dans un sens et convexe dans l'autre : c'est sans doute une faute de frappe.",
  },
  {
    id: "union",
    t: "Ce qui unit et ce qui glisse",
    r: "base",
    p: [36, 41],
    e: [
      "Moyens d'union : la {capsule}, les {ligaments} et certains {tendons}.",
      "La capsule est un manchon {fibreux} fixé autour des surfaces articulaires.",
      "La {synoviale} tapisse la face profonde de la capsule et produit la {synovie}.",
      "La synovie {lubrifie} l'articulation.",
    ],
    d: [
      "Plus la capsule est {large}, plus le mouvement est ample.",
      "Un ligament peut être un {épaississement} de la capsule, un cordon {indépendant}, ou venir d'un {tendon}.",
      "La synoviale et les cartilages limitent la {cavité articulaire}.",
      "La synovie est claire, {visqueuse} et filante.",
      "Les {bourses séreuses} aident les tendons à glisser près de l'articulation.",
    ],
    a: [
      [
        "Unir ou glisser",
        ["Élément", "Rôle"],
        [
          ["Capsule", "Union"],
          ["Ligament", "Union"],
          ["Synoviale", "Glissement"],
          ["Synovie", "Glissement"],
        ],
      ],
    ],
    q: [
      ["Je suis le liquide qui lubrifie l'articulation.", "Synovie"],
      ["Je suis le manchon fibreux autour de l'articulation.", "Capsule"],
    ],
    c: [
      [
        "Qui produit la synovie ?",
        "La synoviale",
        ["Le cartilage", "Le ligament", "Le périoste"],
        "C'est une membrane mince, sous la capsule.",
      ],
      [
        "Quel élément est un moyen d'union ?",
        "Le ligament",
        ["La synovie", "La bourse séreuse", "La synoviale"],
        "Les trois autres servent au glissement.",
      ],
    ],
  },
  {
    id: "epaule",
    t: "L'articulation de l'épaule",
    r: "sup",
    p: [44, 62],
    e: [
      "L'épaule, ou articulation {scapulo-humérale}, unit la tête de l'{humérus} à la cavité {glénoïde}.",
      "La cavité est trop petite pour la tête : le {bourrelet glénoïdien} l'agrandit.",
      "La capsule est {lâche} : l'épaule bouge dans {tous} les plans.",
      "Trois ligaments {antérieurs} et un ligament {supérieur} la renforcent.",
      "Les muscles de la {coiffe des rotateurs} tiennent l'articulation.",
    ],
    d: [
      "Les ligaments gléno-huméraux, {supérieur}, {moyen} et {inférieur}, sont confondus avec la capsule.",
      "Le ligament {coraco-huméral} est distinct de la capsule.",
      "En dehors, la capsule se fixe sur le col {anatomique} de l'humérus.",
      "En avant le {sous-scapulaire}, en arrière le {sous-épineux} et le petit rond, en haut le {sus-épineux}, en bas le {triceps}.",
      "Le tendon du long {biceps} passe à l'intérieur de l'articulation.",
      "L'abduction totale est de {180°} : {90°} dans l'articulation et 90° par bascule de l'{omoplate}.",
    ],
    l: [
      [
        "Les mouvements de l'épaule",
        [
          "Antépulsion et rétropulsion",
          "Abduction et adduction",
          "Rotation externe et interne",
          "Circumduction",
        ],
        1,
      ],
    ],
    a: [
      [
        "Les muscles autour de l'épaule",
        ["Côté", "Muscle"],
        [
          ["En avant", "Sous-scapulaire"],
          ["En arrière", "Sous-épineux et petit rond"],
          ["En haut", "Sus-épineux"],
          ["En bas", "Triceps"],
        ],
      ],
    ],
    q: [
      ["J'agrandis la cavité glénoïde.", "Bourrelet glénoïdien"],
      ["Mon tendon traverse l'articulation de l'épaule.", "Long biceps"],
    ],
    c: [
      [
        "Quel ligament de l'épaule est distinct de la capsule ?",
        "Le coraco-huméral",
        ["Le gléno-huméral supérieur", "Le gléno-huméral moyen", "Le gléno-huméral inférieur"],
        "Les trois gléno-huméraux sont des épaississements de la capsule.",
      ],
      [
        "Quelle part de l'abduction vient de l'omoplate ?",
        "90°",
        ["45°", "120°", "180°"],
        "L'autre moitié se fait dans l'articulation scapulo-humérale.",
      ],
    ],
  },
  {
    id: "hanche",
    t: "L'articulation de la hanche",
    r: "inf",
    p: [63, 84],
    e: [
      "La hanche est une {énarthrose} entre l'os {coxal} et le {fémur}.",
      "Elle est {solide} et mobile ; elle supporte la {moitié} du poids du corps.",
      "Surfaces : l'{acétabulum}, ou cavité cotyloïde, et la {tête fémorale}.",
      "Elle a {quatre} ligaments.",
      "Elle a {trois} degrés de liberté.",
    ],
    d: [
      "Au centre de l'acétabulum, la {fosse} n'est pas articulaire ; autour, la surface {semi-lunaire} l'est.",
      "La {fovéa capitis} est le creux de la tête où se fixe son ligament.",
      "La capsule, épaisse, a la forme d'un tronc de {cône}.",
      "Le ligament {ilio-fémoral}, ou ligament de {Bertin}, est très solide et triangulaire.",
      "Le ligament de la {tête fémorale} n'a aucun rôle mécanique ; il est hors de la synoviale.",
      "Le ligament {ischio-fémoral} est en arrière et moins résistant.",
      "La hanche est enfouie sous des muscles : l'examen et la {chirurgie} sont difficiles.",
    ],
    l: [
      [
        "Les quatre ligaments de la hanche",
        ["Ligament de la tête fémorale", "Ilio-fémoral", "Pubo-fémoral", "Ischio-fémoral"],
        1,
      ],
    ],
    a: [
      [
        "Les ligaments de la hanche",
        ["Ligament", "Particularité"],
        [
          ["Ilio-fémoral", "Très solide, en avant"],
          ["Pubo-fémoral", "Triangle à base pubienne"],
          ["Ischio-fémoral", "En arrière, trois faisceaux"],
          ["De la tête fémorale", "Aucun rôle mécanique"],
        ],
      ],
    ],
    q: [
      ["Je suis aussi appelé ligament de Bertin.", "Ligament ilio-fémoral"],
      ["Je suis le petit creux de la tête du fémur.", "Fovéa capitis"],
    ],
    c: [
      [
        "Combien la hanche a-t-elle de ligaments dans le cours ?",
        "4",
        ["3", "7", "2"],
        "Un pour la tête fémorale et trois autour de la capsule.",
      ],
      [
        "Quelle partie de l'acétabulum touche la tête fémorale ?",
        "La surface semi-lunaire",
        ["La fosse acétabulaire", "La fovéa capitis", "La ligne âpre"],
        "L'arrière-fond n'est pas articulaire.",
      ],
    ],
    n: "La diapo 84 place la flexion et l'extension dans le plan axial. Le tableau de la diapo 145 les place dans le plan sagittal : c'est ce plan qu'il faut retenir.",
  },
  {
    id: "genou",
    t: "Le genou : surfaces et ménisques",
    r: "inf",
    p: [85, 98],
    e: [
      "Le genou unit le {fémur}, le {tibia} et la {patella}.",
      "C'est une double articulation : {fémoro-tibiale} et {fémoro-patellaire}.",
      "Il doit être {stable} en extension et {mobile}.",
      "Les ménisques sont deux croissants de {fibro-cartilage} entre le fémur et le tibia.",
      "Le ménisque interne est ouvert comme un {C}, l'externe est fermé comme un {O}.",
    ],
    d: [
      "La fémoro-tibiale est {bicondylienne}, la fémoro-patellaire est {trochléenne}.",
      "En avant du fémur, la {trochlée} ; en arrière, les deux {condyles}.",
      "Les ménisques reposent sur les cavités {glénoïdes} et améliorent la {concordance}.",
      "Chaque ménisque a une {corne} antérieure et une postérieure.",
      "Leur base périphérique donne insertion à la {capsule}.",
    ],
    a: [
      [
        "Deux articulations en une",
        ["Articulation", "Type"],
        [
          ["Fémoro-tibiale", "Bicondylienne"],
          ["Fémoro-patellaire", "Trochléenne"],
        ],
      ],
      [
        "Les deux ménisques",
        ["Ménisque", "Forme"],
        [
          ["Interne", "Ouvert comme un C"],
          ["Externe", "Fermé comme un O"],
        ],
      ],
    ],
    q: [
      ["Je suis le ménisque en forme de O.", "Ménisque externe"],
      ["Je suis l'os du genou en avant de la trochlée.", "Patella"],
    ],
    c: [
      [
        "Quel est le rôle des ménisques ?",
        "Améliorer l'accord entre condyles et tibia",
        ["Produire la synovie", "Étendre la jambe", "Fixer la patella"],
        "Ils agrandissent les cavités glénoïdes.",
      ],
      [
        "De quel type est l'articulation fémoro-patellaire ?",
        "Trochléenne",
        ["Énarthrose", "Arthrodie", "Condylienne"],
        "La patella glisse dans la gorge de la trochlée.",
      ],
    ],
  },
  {
    id: "genou2",
    t: "Le genou : ligaments, mouvements, examen",
    r: "inf",
    p: [99, 117],
    e: [
      "Le genou a {sept} ligaments en {quatre} groupes.",
      "Groupes : {croisés}, {collatéraux}, {antérieur} et plan fibreux {postérieur}.",
      "Le mouvement principal est la {flexion-extension}.",
      "La rotation n'est possible que sur un genou {fléchi}.",
      "Le {tiroir} signe une atteinte des ligaments {croisés}.",
    ],
    d: [
      "Le ligament {patellaire} va de la pointe de la patella à la tubérosité du {tibia}.",
      "Tiroir {antérieur} : croisé antérolatéral atteint. Tiroir {postérieur} : croisé postéro-interne atteint.",
      "Des mouvements de {latéralité} montrent une lésion d'un ligament {collatéral}.",
      "En flexion, les condyles {roulent} vers l'arrière et {glissent} vers l'avant.",
      "Examens : {radiographie}, {arthroscopie} et {arthrographie}.",
      "Les surfaces s'emboîtent mal : le genou est exposé aux {entorses}.",
      "La synoviale passe {devant} les ligaments croisés.",
    ],
    a: [
      [
        "Les ligaments du genou",
        ["Groupe", "Nombre"],
        [
          ["Croisés", "2"],
          ["Collatéraux", "2"],
          ["Antérieur", "1"],
          ["Plan fibreux postérieur", "2"],
        ],
      ],
      [
        "Le signe et la lésion",
        ["Signe", "Ligament atteint"],
        [
          ["Tiroir antérieur", "Croisé antérolatéral"],
          ["Tiroir postérieur", "Croisé postéro-interne"],
          ["Latéralité", "Collatéral"],
        ],
      ],
    ],
    q: [
      ["Je suis le signe d'une atteinte des ligaments croisés.", "Mouvement du tiroir"],
      ["Je vais de la patella au tibia.", "Ligament patellaire"],
    ],
    c: [
      [
        "Que traduit un tiroir antérieur ?",
        "Une atteinte du croisé antérolatéral",
        [
          "Une atteinte du collatéral tibial",
          "Une atteinte du croisé postéro-interne",
          "Une fracture de la patella",
        ],
        "Le tiroir postérieur traduit l'atteinte du croisé postéro-interne.",
      ],
      [
        "Quand la rotation du genou est-elle possible ?",
        "Genou fléchi",
        ["Genou tendu", "Dans toutes les positions", "Jamais"],
        "En extension, le genou est verrouillé et stable.",
      ],
    ],
    n: "La diapo 103 dit que les ligaments croisés sont extra-capsulaires. Beaucoup de livres les décrivent dans l'articulation mais hors de la synoviale. Garde les mots du cours et pose la question si besoin.",
  },
  {
    id: "mouvements",
    t: "Les mouvements fondamentaux",
    r: "base",
    p: [119, 133],
    x: [145, 145],
    e: [
      "Le mouvement réunit trois systèmes : {passif}, {actif} et de {commande}.",
      "Passif : {os} et articulations. Actif : {muscles}. Commande : système {nerveux}.",
      "Trois couples de mouvements : {flexion-extension}, {abduction-adduction}, {rotation}.",
      "Flexion : les segments se {rapprochent}. Extension : ils s'{éloignent}.",
      "Abduction : le membre s'{éloigne} du tronc. Adduction : il s'en {rapproche}.",
    ],
    d: [
      "Flexion et extension : plan {sagittal}, axe {frontal}.",
      "Abduction et adduction : plan {frontal}, axe {sagittal}.",
      "Rotations : plan {transversal}, axe {longitudinal}.",
      "Rotation {externe} : la face antérieure du membre s'éloigne du milieu.",
      "Rotation {horaire} : vers la droite. {Antihoraire} : vers la gauche.",
    ],
    a: [
      [
        "Plans et axes",
        ["Mouvement", "Plan", "Axe"],
        [
          ["Flexion et extension", "Sagittal", "Frontal"],
          ["Abduction et adduction", "Frontal", "Sagittal"],
          ["Rotations", "Transverse", "Longitudinal"],
        ],
      ],
    ],
    q: [
      ["J'éloigne le membre du tronc.", "Abduction"],
      ["Je rapproche deux segments, comme au coude.", "Flexion"],
    ],
    c: [
      [
        "Dans quel plan se fait l'abduction ?",
        "Frontal",
        ["Sagittal", "Transverse", "Oblique"],
        "Autour de l'axe sagittal.",
      ],
      [
        "Quel système commande le mouvement ?",
        "Le système nerveux",
        ["Le système osseux", "Le système articulaire", "Le système musculaire"],
        "Il assure aussi la coordination.",
      ],
    ],
  },
  {
    id: "complexes",
    t: "Les mouvements complexes",
    r: "base",
    p: [134, 145],
    e: [
      "La {circumduction} combine tous les mouvements ; elle existe à l'épaule et au pouce.",
      "{Antépulsion} : vers l'avant. {Rétropulsion} : vers l'arrière.",
      "{Pronation} et {supination} : rotations de l'avant-bras, par le {radius}.",
      "{Dorsiflexion} et {flexion plantaire} : à la cheville.",
      "{Inversion} : le pied tourne en dedans. {Éversion} : en dehors.",
    ],
    d: [
      "L'inclinaison {latérale} penche la tête ou le tronc, dans le plan {frontal}.",
      "Inversion = flexion {plantaire} + {adduction} + rotation {interne}.",
      "Éversion = flexion {dorsale} + {abduction} + rotation {externe}.",
      "{Antéversion} du bassin : l'épine iliaque antéro-supérieure pointe vers le {bas}.",
      "{Rétroversion} : elle pointe vers le {haut}.",
    ],
    a: [
      [
        "Inversion et éversion",
        ["Mouvement", "Flexion", "Autre", "Rotation"],
        [
          ["Inversion", "Plantaire", "Adduction", "Interne"],
          ["Éversion", "Dorsale", "Abduction", "Externe"],
        ],
      ],
    ],
    q: [
      ["Je combine tous les mouvements en cercle.", "Circumduction"],
      ["Je suis la rotation du pied en dehors.", "Éversion"],
    ],
    c: [
      [
        "Que comprend l'inversion ?",
        "Flexion plantaire, adduction, rotation interne",
        [
          "Flexion dorsale, abduction, rotation externe",
          "Flexion plantaire, abduction, rotation externe",
          "Flexion dorsale, adduction, rotation interne",
        ],
        "L'éversion est l'exact contraire.",
      ],
      [
        "Quel os tourne dans la pronation ?",
        "Le radius",
        ["Le cubitus", "L'humérus", "Le scaphoïde"],
        "Il tourne autour du cubitus.",
      ],
    ],
  },
  {
    id: "mots",
    t: "Le vocabulaire à connaître",
    r: "base",
    p: [146, 148],
    e: [
      "Le début {arthr-} parle d'articulation, {my-} de muscle, {osté-} d'os.",
      "La fin {-algie} veut dire douleur, {-ite} inflammation, {-plégie} paralysie.",
      "{Arthrose} : une articulation s'use. {Luxation} : elle se déboîte.",
      "{Entorse} : les ligaments sont étirés ou rompus.",
      "{Ankylose} : une articulation ne bouge plus, ou presque.",
    ],
    d: [
      "{Hémarthrose} : du sang dans l'articulation. {Hydarthrose} : du liquide.",
      "{Coxarthrose} : arthrose de la hanche.",
      "{Paraplégie} : les membres inférieurs. {Tétraplégie} : les quatre membres.",
      "{Ostéoporose} : l'os devient fragile. {Ostéite} : il est enflammé.",
      "{Atrophie} : un organe perd du volume.",
      "{Équinisme} : pied bloqué en flexion plantaire par les muscles du mollet.",
      "{Rachitisme} : les os manquent de calcium.",
      "{Hernie discale} : un disque vertébral dépasse.",
    ],
    a: [
      [
        "Le mot et son sens",
        ["Mot", "Sens"],
        [
          ["Arthralgie", "Douleur d'une articulation"],
          ["Myalgie", "Douleur d'un muscle"],
          ["Lombalgie", "Douleur du bas du dos"],
          ["Hémarthrose", "Sang dans l'articulation"],
          ["Hydarthrose", "Liquide dans l'articulation"],
          ["Luxation", "Déboîtement"],
          ["Myopathie", "Maladie génétique du muscle"],
          ["Décubitus", "Position allongée"],
        ],
      ],
      [
        "D'autres mots",
        ["Mot", "Sens"],
        [
          ["Crampe", "Contraction douloureuse et incontrôlée"],
          ["Contracture", "Contraction anormale qui dure"],
          ["Épanchement", "Liquide dans l'articulation"],
          ["Myologie", "Étude des muscles"],
          ["Ostéogenèse", "Formation des os"],
        ],
      ],
    ],
    q: [
      ["Je suis la douleur d'un muscle.", "Myalgie"],
      ["Je suis la paralysie des membres inférieurs.", "Paraplégie"],
      ["Je suis l'arthrose de la hanche.", "Coxarthrose"],
    ],
    c: [
      [
        "Que veut dire hémarthrose ?",
        "Du sang dans l'articulation",
        ["Du pus dans l'articulation", "Une douleur du dos", "Une fracture ouverte"],
        "Hém- vient du sang.",
      ],
      [
        "Comment appelle-t-on le déboîtement d'une articulation ?",
        "Luxation",
        ["Entorse", "Ankylose", "Arthrose"],
        "Dans l'entorse, ce sont les ligaments qui sont touchés.",
      ],
    ],
    n: "Le cours définit la pseudarthrose comme une arthrose partielle. En médecine, c'est une fracture qui ne se soude pas. Vérifie ce mot avec ton enseignant.",
  },
];
