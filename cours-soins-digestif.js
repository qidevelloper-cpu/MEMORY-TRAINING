/* Fiches « Appareil digestif » et « Physiologie digestive », écrites d'après les cours de l'INFAS, avec nos mots.
   Format : voir cours-soins-os.js. */
const FICHES_DIGESTIF = [
  {
    id: "vue",
    t: "Le tube digestif et ses glandes",
    r: "dig",
    p: [2, 8],
    e: [
      "L'appareil digestif transforme les {aliments} en {nutriments} utilisables par les cellules.",
      "Il comprend le {tube digestif}, fait d'organes creux, et des {glandes annexes}, organes pleins.",
      "Le tube va de la {bouche} à l'{anus}.",
      "Le {péritoine} enveloppe les organes de l'abdomen.",
    ],
    d: [
      "Les organes pleins étudiés sont le {foie}, le {pancréas} et la {rate}.",
      "La {rate} n'a aucun rôle digestif : elle est étudiée ici à cause de ses rapports.",
    ],
    l: [
      [
        "Le trajet des aliments",
        ["Bouche", "Pharynx", "Œsophage", "Estomac", "Intestin grêle", "Côlon", "Rectum", "Anus"],
      ],
    ],
    q: [
      ["J'enveloppe les organes de l'abdomen.", "Péritoine"],
      ["Je suis entre le pharynx et l'estomac.", "Œsophage"],
    ],
    c: [
      [
        "Quel organe est une glande annexe du tube digestif ?",
        "Le pancréas",
        ["L'œsophage", "Le duodénum", "Le rectum"],
        "C'est un organe plein ; les trois autres sont creux.",
      ],
      [
        "Qu'est-ce qui suit l'estomac ?",
        "L'intestin grêle",
        ["Le côlon", "Le pharynx", "Le rectum"],
        "Il commence par le duodénum.",
      ],
    ],
  },
  {
    id: "bouche",
    t: "La bouche et les dents",
    r: "dig",
    p: [9, 22],
    e: [
      "La bouche est limitée par les {lèvres}, le {palais}, le plancher et les {joues}.",
      "Elle communique avec le pharynx par l'{isthme du gosier}.",
      "Une dent a une ou plusieurs {racines}, un {collet} et une {couronne}.",
      "Quatre sortes de dents : {incisives}, {canines}, {prémolaires} et {molaires}.",
      "Dentition de lait : {20} dents. Dentition définitive : {32} dents.",
    ],
    d: [
      "Au centre de la dent, la {pulpe} contient les vaisseaux et les nerfs.",
      "Autour, l'{ivoire} ; il est couvert d'{émail} sur la couronne et de {cément} sur la racine.",
      "Les dents de lait sortent de {6 mois} à {3 ans} ; elles tombent à partir de {7 ans}.",
      "La dentition définitive est complète vers {25 ans}.",
    ],
    l: [["La dent, de la couronne à la racine", ["Couronne", "Collet", "Racine"]]],
    a: [
      [
        "Le rôle des dents",
        ["Dent", "Rôle", "Nombre chez l'adulte"],
        [
          ["Incisive", "Couper", "8"],
          ["Canine", "Déchirer", "4"],
          ["Prémolaire", "Écraser", "8"],
          ["Molaire", "Broyer", "12"],
        ],
      ],
      [
        "Les tissus de la dent",
        ["Tissu", "Place"],
        [
          ["Pulpe", "Au centre"],
          ["Ivoire", "Autour de la pulpe"],
          ["Émail", "Sur la couronne"],
          ["Cément", "Sur la racine"],
        ],
      ],
    ],
    q: [
      ["Je couvre l'ivoire de la couronne.", "Émail"],
      ["Je suis la dent pointue qui déchire.", "Canine"],
      ["Je suis le passage entre la bouche et le pharynx.", "Isthme du gosier"],
    ],
    c: [
      [
        "Combien l'adulte a-t-il de molaires ?",
        "12",
        ["8", "4", "20"],
        "Avec 8 incisives, 4 canines et 8 prémolaires, cela fait 32 dents.",
      ],
      [
        "Que contient la pulpe ?",
        "Des vaisseaux et des nerfs",
        ["De l'émail", "Du cément", "De la salive"],
        "C'est la partie vivante au centre de la dent.",
      ],
    ],
    n: "Pour les dents de lait, le cours écrit « huit prémolaires ». Beaucoup de livres disent « huit molaires de lait ». Le nombre total, 20, est le même.",
  },
  {
    id: "dents",
    t: "Les numéros des dents",
    r: "dig",
    p: [23, 28],
    e: [
      "Chaque dent a un numéro à {deux} chiffres : le premier donne le {quart} de la bouche, le second la {place} de la dent.",
      "Adulte : {1} en haut à droite, {2} en haut à gauche, {3} en bas à gauche, {4} en bas à droite.",
      "Enfant : {5} en haut à droite, {6} en haut à gauche, {7} en bas à gauche, {8} en bas à droite.",
      "On compte à partir du {milieu} : 1 et 2 sont les {incisives}, 3 la {canine}.",
      "Droite et gauche sont celles du {patient}.",
    ],
    d: [
      "Chez l'adulte, 4 et 5 sont les {prémolaires}, 6, 7 et 8 les {molaires}.",
      "La dent {18} est la dernière molaire en haut à droite.",
      "Les dents de lait vont de {51} à {85} ; chaque quart en a {cinq}.",
      "Chez l'adulte, chaque quart a {huit} dents.",
    ],
    l: [["Les quarts de l'adulte, de 1 à 4", ["Haut droit", "Haut gauche", "Bas gauche", "Bas droit"]]],
    a: [
      [
        "Quel quart de la bouche ?",
        ["Quart", "Adulte", "Enfant"],
        [
          ["Haut droit", "11 à 18", "51 à 55"],
          ["Haut gauche", "21 à 28", "61 à 65"],
          ["Bas gauche", "31 à 38", "71 à 75"],
          ["Bas droit", "41 à 48", "81 à 85"],
        ],
      ],
      [
        "Le second chiffre chez l'adulte",
        ["Chiffre", "Dent"],
        [
          ["1", "Incisive centrale"],
          ["2", "Incisive latérale"],
          ["3", "Canine"],
          ["4 et 5", "Prémolaires"],
          ["6, 7 et 8", "Molaires"],
        ],
      ],
    ],
    q: [
      ["Je suis la canine en haut à gauche d'un adulte.", "23"],
      ["Je suis la dernière molaire en bas à droite d'un adulte.", "48"],
      ["Je suis la canine en bas à gauche d'un enfant.", "73"],
    ],
    c: [
      [
        "Quelle dent porte le numéro 13 ?",
        "La canine en haut à droite",
        ["La canine en haut à gauche", "Une incisive en bas", "Une molaire en haut à droite"],
        "1 : en haut à droite. 3 : canine.",
      ],
      [
        "Quel numéro peut être une dent de lait ?",
        "64",
        ["24", "38", "47"],
        "Les dents de lait commencent par 5, 6, 7 ou 8.",
      ],
      [
        "Où se trouve la dent 36 ?",
        "En bas à gauche",
        ["En haut à gauche", "En bas à droite", "En haut à droite"],
        "3 : en bas à gauche. 6 : première molaire.",
      ],
    ],
  },
  {
    id: "langue",
    t: "La langue",
    r: "dig",
    p: [29, 34],
    e: [
      "La langue a un {squelette}, {17} muscles et une {muqueuse}.",
      "Elle sert à la {mastication}, à la {déglutition}, à la {phonation} et au goût.",
      "Les {papilles gustatives} sont les organes du goût.",
      "Les plus grosses, les papilles {caliciformes}, dessinent le {V lingual}.",
    ],
    d: [
      "Le squelette est fait de l'os {hyoïde} et du {septum lingual}.",
      "La pointe du V s'appelle le {foramen cæcum} ; le V s'ouvre en {avant}.",
      "Les papilles sont nombreuses {en avant} du V et rares en arrière.",
    ],
    a: [
      [
        "Les nerfs de la langue",
        ["Fonction", "Nerf"],
        [
          ["Bouger", "Grand hypoglosse (XII)"],
          ["Sentir le toucher", "Lingual, branche du trijumeau (V)"],
          ["Goûter", "Glosso-pharyngien (IX) et facial (VII)"],
        ],
      ],
    ],
    q: [
      ["Je fais bouger la langue.", "Nerf grand hypoglosse"],
      ["Je suis la pointe du V lingual.", "Foramen cæcum"],
    ],
    c: [
      [
        "Quel nerf porte le goût ?",
        "Le glosso-pharyngien",
        ["Le grand hypoglosse", "Le phrénique", "Le pathétique"],
        "Avec le nerf facial.",
      ],
      [
        "Combien la langue a-t-elle de muscles ?",
        "17",
        ["7", "12", "31"],
        "Ils lui donnent sa grande mobilité.",
      ],
    ],
  },
  {
    id: "salive",
    t: "Les glandes salivaires",
    r: "dig",
    p: [35, 41],
    e: [
      "Il y a trois paires principales : {parotides}, {sous-maxillaires} et {sublinguales}.",
      "La {parotide} est la plus grosse ; le nerf {facial} la traverse.",
      "Chaque glande a son canal : {Sténon}, {Wharton}, {Rivinus}.",
    ],
    d: [
      "La parotide est en arrière de la {mandibule}, en avant du conduit {auditif}.",
      "Elle est traversée aussi par la veine {jugulaire externe} et l'artère {carotide externe}.",
      "Le canal de Wharton s'ouvre près du {frein} de la langue.",
      "La sublinguale est dans le {plancher} de la bouche.",
    ],
    a: [
      [
        "Les trois glandes",
        ["Glande", "Poids", "Canal"],
        [
          ["Parotide", "25 g", "Sténon"],
          ["Sous-maxillaire", "7 g", "Wharton"],
          ["Sublinguale", "3 g", "Rivinus"],
        ],
      ],
    ],
    q: [
      ["Je suis le canal de la parotide.", "Canal de Sténon"],
      ["Je suis le canal de la glande sous-maxillaire.", "Canal de Wharton"],
    ],
    c: [
      [
        "Quel nerf traverse la parotide ?",
        "Le nerf facial",
        ["Le nerf trijumeau", "Le nerf vague", "Le nerf optique"],
        "Il la divise en deux lobes. Une lésion peut paralyser la face.",
      ],
      [
        "Quelle glande pèse environ 3 g ?",
        "La sublinguale",
        ["La parotide", "La sous-maxillaire", "La thyroïde"],
        "La plus petite des trois.",
      ],
    ],
  },
  {
    id: "pharynx",
    t: "Le pharynx et l'œsophage",
    r: "dig",
    p: [42, 50],
    e: [
      "Le pharynx a trois étages : {rhinopharynx}, {oropharynx} et {hypopharynx}.",
      "L'hypopharynx est le carrefour {aéro-digestif}.",
      "L'œsophage mesure {25 cm} et relie le pharynx à l'{estomac}.",
      "Il commence à la {6e} vertèbre cervicale et finit au {cardia}.",
      "Il traverse le {cou}, le {thorax}, le {diaphragme} et le haut de l'abdomen.",
    ],
    d: [
      "Les muscles du pharynx sont {élévateurs} ou {constricteurs} ; ils servent à la déglutition.",
      "Les {amygdales palatines} sont entre les piliers antérieur et postérieur du voile.",
      "Au cou, l'œsophage est en {arrière} de la trachée.",
      "Il passe le diaphragme à la hauteur de la {10e} vertèbre dorsale.",
      "Sa paroi a trois couches : {musculaire}, {sous-muqueuse}, {muqueuse}.",
      "Son épithélium est {pavimenteux stratifié}.",
    ],
    l: [
      ["Le pharynx, de haut en bas", ["Rhinopharynx", "Oropharynx", "Hypopharynx"]],
      ["Paroi de l'œsophage, de dehors en dedans", ["Musculaire", "Sous-muqueuse", "Muqueuse"]],
    ],
    q: [
      ["Je suis l'orifice entre l'œsophage et l'estomac.", "Cardia"],
      ["Je suis l'autre nom du rhinopharynx.", "Cavum"],
    ],
    c: [
      [
        "À quelle hauteur commence l'œsophage ?",
        "6e vertèbre cervicale",
        ["1re vertèbre dorsale", "10e vertèbre dorsale", "2e vertèbre lombaire"],
        "À la 10e dorsale, il traverse le diaphragme.",
      ],
      [
        "Où est l'œsophage au cou ?",
        "En arrière de la trachée",
        ["En avant de la trachée", "À droite du larynx", "En arrière des vertèbres"],
        "Il est donc entre la trachée et la colonne.",
      ],
    ],
  },
  {
    id: "estomac",
    t: "L'estomac",
    r: "dig",
    p: [51, 63],
    e: [
      "L'estomac est une poche en {J}, entre l'œsophage et l'intestin.",
      "Il est dans l'{hypocondre gauche} et l'{épigastre}.",
      "L'entrée est le {cardia}, la sortie est le {pylore}.",
      "Segment vertical : {grosse tubérosité} et {corps}. Segment horizontal : {antre}.",
      "Sa paroi a {quatre} couches.",
    ],
    d: [
      "Dimensions moyennes : {25} cm de long, 11 cm de large, 9 cm d'avant en arrière.",
      "Bord gauche : {grande courbure}. Bord droit : {petite courbure}.",
      "La musculeuse a des fibres circulaires, longitudinales et {obliques}.",
      "Les cellules pariétales n'existent que dans le {corps}, ou fundus.",
      "Les cellules {G} sécrètent la gastrine ; les cellules entéro-chromaffines, la {sérotonine}.",
      "Les artères viennent du tronc {cœliaque} : coronaire stomachique, {hépatique} et {splénique}.",
    ],
    l: [
      ["La paroi de l'estomac, de dehors en dedans", ["Séreuse", "Musculeuse", "Sous-muqueuse", "Muqueuse"]],
      ["Les branches du tronc cœliaque", ["Coronaire stomachique", "Hépatique", "Splénique"], 1],
    ],
    a: [
      [
        "Les cellules de l'estomac",
        ["Cellule", "Sécrétion"],
        [
          ["À mucus", "Mucus protecteur"],
          ["Pariétale", "Acide chlorhydrique et facteur intrinsèque"],
          ["Principale", "Pepsinogène, puis pepsine"],
          ["Endocrine G", "Gastrine"],
        ],
      ],
    ],
    q: [
      ["Je suis la porte entre l'estomac et le duodénum.", "Pylore"],
      ["Je sécrète l'acide chlorhydrique.", "Cellule pariétale"],
      ["Je suis la poche à air de l'estomac.", "Grosse tubérosité"],
    ],
    c: [
      [
        "Que sécrètent les cellules principales ?",
        "Le pepsinogène",
        ["L'acide chlorhydrique", "La gastrine", "Le facteur intrinsèque"],
        "Il devient pepsine au contact de l'acide.",
      ],
      [
        "Quel bord est la grande courbure ?",
        "Le bord gauche",
        ["Le bord droit", "Le bord supérieur", "Le bord postérieur"],
        "La petite courbure est à droite.",
      ],
    ],
  },
  {
    id: "grele",
    t: "L'intestin grêle",
    r: "dig",
    p: [64, 77],
    e: [
      "L'intestin grêle mesure environ {7 m} ; il va du {pylore} à la valvule {iléo-cæcale}.",
      "Il a une partie fixe, le {duodénum}, et une partie mobile, le {jéjuno-iléon}.",
      "Sa muqueuse a des replis : {valvules conniventes} et {villosités}.",
      "Le duodénum entoure la tête du {pancréas}.",
      "Le {mésentère} attache le jéjuno-iléon à la paroi et porte ses vaisseaux.",
    ],
    d: [
      "Le duodénum mesure {25 cm} et a {quatre} portions.",
      "Dans la {deuxième} portion s'ouvrent les canaux du pancréas et la voie biliaire.",
      "Canal de {Wirsung} et cholédoque : ampoule de {Vater}. Canal de {Santorini} : petite caroncule.",
      "Glandes de {Brunner} : dans le duodénum. Glandes de {Lieberkühn} : entre les villosités.",
      "Dans l'iléon, les follicules lymphoïdes forment les plaques de {Peyer}.",
      "Le diverticule de {Meckel} se trouve parfois à 80 cm de la fin de l'iléon.",
      "L'artère {mésentérique supérieure} nourrit le jéjuno-iléon.",
    ],
    l: [["L'intestin grêle, dans l'ordre", ["Duodénum", "Jéjunum", "Iléon"]]],
    a: [
      [
        "Les noms propres de l'intestin",
        ["Nom", "Désigne"],
        [
          ["Vater", "Ampoule commune bile et pancréas"],
          ["Wirsung", "Canal principal du pancréas"],
          ["Santorini", "Canal accessoire du pancréas"],
          ["Brunner", "Glandes du duodénum"],
          ["Lieberkühn", "Glandes entre les villosités"],
          ["Peyer", "Amas lymphoïdes de l'iléon"],
          ["Meckel", "Reste du canal vitellin"],
        ],
      ],
    ],
    q: [
      ["Je suis la partie fixe de l'intestin grêle.", "Duodénum"],
      ["J'attache le jéjuno-iléon à la paroi postérieure.", "Mésentère"],
      ["Je suis l'orifice commun de la bile et du suc pancréatique.", "Ampoule de Vater"],
    ],
    c: [
      [
        "Où sont les plaques de Peyer ?",
        "Dans l'iléon",
        ["Dans l'estomac", "Dans le duodénum", "Dans l'œsophage"],
        "Ce sont des amas de tissu lymphoïde.",
      ],
      [
        "Quelle portion du duodénum reçoit la bile ?",
        "La deuxième",
        ["La première", "La troisième", "La quatrième"],
        "Par l'ampoule de Vater.",
      ],
    ],
  },
  {
    id: "colon",
    t: "Le gros intestin",
    r: "dig",
    p: [78, 92],
    e: [
      "Le côlon mesure environ {1,50 m} et encadre l'intestin grêle.",
      "Il se reconnaît à ses trois {bandelettes}, à ses {bosselures} et à ses appendices {épiploïques}.",
      "Il commence par le {cæcum}, dans la fosse iliaque {droite}, qui porte l'{appendice}.",
      "Il finit par le {rectum}, fait de l'{ampoule rectale} et du canal {anal}.",
    ],
    d: [
      "Sa muqueuse n'a {ni} valvules conniventes ni {villosités}.",
      "La valvule iléo-cæcale s'appelle aussi valvule de {Bauhin}.",
      "Point de {Mac Burney} : milieu de la ligne entre l'ombilic et l'épine iliaque antéro-supérieure ; il sert au diagnostic de l'{appendicite}.",
      "Angle droit : angle {hépatique}. Angle gauche : angle {splénique}.",
      "Moitié droite : artère mésentérique {supérieure}. Moitié gauche : artère mésentérique {inférieure}.",
      "L'anus a un sphincter {strié}.",
      "Le grand {épiploon} se fixe sur le côlon transverse.",
    ],
    l: [
      [
        "Le côlon, dans l'ordre",
        ["Cæcum", "Côlon ascendant", "Côlon transverse", "Côlon descendant", "Côlon sigmoïde", "Rectum"],
      ],
    ],
    q: [
      ["Je suis le début du gros intestin.", "Cæcum"],
      ["Je suis le point qui fait mal dans l'appendicite.", "Point de Mac Burney"],
      ["Je suis entre le côlon descendant et le rectum.", "Côlon sigmoïde"],
    ],
    c: [
      [
        "Quelle artère nourrit la moitié gauche du côlon ?",
        "La mésentérique inférieure",
        ["La mésentérique supérieure", "La splénique", "L'hépatique"],
        "La moitié droite dépend de la mésentérique supérieure.",
      ],
      [
        "Où est l'appendice ?",
        "Sur le cæcum",
        ["Sur le sigmoïde", "Sur le duodénum", "Sur le côlon transverse"],
        "Donc dans la fosse iliaque droite.",
      ],
    ],
  },
  {
    id: "foie",
    t: "Le foie",
    r: "dig",
    p: [93, 106],
    e: [
      "Le foie est la plus grosse {glande} annexe ; il pèse {1 500 g}.",
      "Il est dans l'hypocondre {droit}, sous le {diaphragme}.",
      "Ses cellules sont groupées en {lobules}, séparés par les espaces de {Kiernan}, ou espaces porte.",
      "Il reçoit deux sangs : la {veine porte}, riche en aliments, et l'{artère hépatique}, riche en oxygène.",
      "Tout le sang repart par les veines {sus-hépatiques} vers la veine {cave inférieure}.",
    ],
    d: [
      "Il a trois faces : {supérieure}, {inférieure} et {postérieure}.",
      "La face inférieure a {trois} sillons : droit, gauche et {transverse}.",
      "La veine porte assure la circulation {fonctionnelle}, l'artère hépatique la circulation {nutritionnelle}.",
      "Au centre de chaque lobule passe la veine {centrolobulaire}.",
      "Les cellules du foie sont riches en {glycogène}.",
      "Le ligament {suspenseur} fixe le foie au diaphragme.",
    ],
    l: [
      [
        "Le sang dans le foie",
        [
          "Veine porte et artère hépatique",
          "Lobule",
          "Veine centrolobulaire",
          "Veines sus-hépatiques",
          "Veine cave inférieure",
        ],
      ],
    ],
    a: [
      [
        "Les deux arrivées de sang",
        ["Vaisseau", "Sang riche en", "Circulation"],
        [
          ["Veine porte", "Aliments", "Fonctionnelle"],
          ["Artère hépatique", "Oxygène", "Nutritionnelle"],
        ],
      ],
    ],
    q: [
      ["Je rapporte au foie le sang du tube digestif.", "Veine porte"],
      ["Je suis l'espace entre les lobules du foie.", "Espace de Kiernan"],
    ],
    c: [
      ["Combien pèse le foie ?", "1 500 g", ["70 g", "500 g", "3 000 g"], "70 g est le poids du pancréas."],
      [
        "Où vont les veines sus-hépatiques ?",
        "Dans la veine cave inférieure",
        ["Dans la veine porte", "Dans la veine splénique", "Dans l'aorte"],
        "Elles recueillent tout le sang du foie.",
      ],
    ],
  },
  {
    id: "bile",
    t: "Les voies biliaires",
    r: "dig",
    p: [107, 114],
    e: [
      "La {bile} est faite par les cellules du foie.",
      "Les canaux hépatiques {droit} et {gauche} forment le canal hépatique {commun}.",
      "Canal hépatique commun + canal {cystique} = canal {cholédoque}.",
      "Le cholédoque s'ouvre dans la {deuxième} portion du duodénum.",
      "La {vésicule biliaire} garde la bile entre les digestions.",
    ],
    d: [
      "La vésicule se vide par le canal {cystique}.",
      "Le sphincter d'{Oddi} entoure l'orifice commun, à l'ampoule de {Vater}.",
      "Le cholédoque traverse le {pancréas}.",
      "La voie biliaire {accessoire} est la vésicule et son canal ; la voie {principale} va jusqu'au duodénum.",
    ],
    l: [
      [
        "Le chemin de la bile",
        [
          "Canalicules intralobulaires",
          "Canalicules périlobulaires",
          "Canaux hépatiques droit et gauche",
          "Canal hépatique commun",
          "Canal cholédoque",
          "Duodénum",
        ],
      ],
    ],
    q: [
      ["Je suis le réservoir de la bile.", "Vésicule biliaire"],
      ["Je suis le muscle qui ferme l'orifice de la bile.", "Sphincter d'Oddi"],
      ["Je suis le canal de la vésicule.", "Canal cystique"],
    ],
    c: [
      [
        "Quels canaux forment le cholédoque ?",
        "Hépatique commun et cystique",
        ["Hépatiques droit et gauche", "Wirsung et Santorini", "Cystique et Wirsung"],
        "Les canaux hépatiques droit et gauche forment d'abord le canal hépatique commun.",
      ],
      [
        "Où s'ouvre le cholédoque ?",
        "Dans la 2e portion du duodénum",
        ["Dans l'estomac", "Dans le jéjunum", "Dans la 4e portion du duodénum"],
        "Avec le canal de Wirsung, à l'ampoule de Vater.",
      ],
    ],
  },
  {
    id: "pancreas",
    t: "Le pancréas et la rate",
    r: "dig",
    p: [115, 127],
    x: [155, 155],
    e: [
      "Le pancréas pèse {70 g} et mesure {15 cm} ; il a une {tête}, un {corps} et une {queue}.",
      "Sa partie {exocrine} fait le suc pancréatique ; sa partie {endocrine} fait des hormones.",
      "Les îlots de {Langerhans} sont la partie endocrine.",
      "La {rate} est un organe {lymphoïde} : défense et destruction des globules {rouges}.",
    ],
    d: [
      "La tête est entourée par le {duodénum} ; la queue touche presque la {rate}.",
      "Le canal principal est le {Wirsung}, l'accessoire le {Santorini}.",
      "La rate est sous la coupole {gauche} du diaphragme, en avant du rein {gauche}.",
      "Les vaisseaux entrent dans la rate par le {hile}.",
      "L'artère {splénique} vient du tronc cœliaque ; la veine splénique rejoint la veine {porte}.",
    ],
    a: [
      [
        "Les cellules des îlots",
        ["Cellule", "Hormone"],
        [
          ["A", "Glucagon"],
          ["B", "Insuline"],
          ["D", "Somatostatine"],
          ["F ou PP", "Polypeptide pancréatique"],
        ],
      ],
    ],
    q: [
      ["Je suis l'hormone des cellules B.", "Insuline"],
      ["Je détruis les vieux globules rouges.", "Rate"],
    ],
    c: [
      [
        "Quelle cellule sécrète le glucagon ?",
        "La cellule A",
        ["La cellule B", "La cellule D", "La cellule G"],
        "La cellule B sécrète l'insuline.",
      ],
      [
        "Qu'est-ce qui entoure la tête du pancréas ?",
        "Le duodénum",
        ["La rate", "Le côlon transverse", "Le jéjunum"],
        "Comme un pneu autour d'une roue.",
      ],
    ],
  },
  {
    id: "peritoine",
    t: "Le péritoine",
    r: "dig",
    p: [128, 138],
    e: [
      "Le péritoine est une {séreuse} à deux feuillets : {pariétal} et {viscéral}.",
      "Entre les deux se trouve la {cavité péritonéale}.",
      "Un {méso} attache un organe à la paroi et lui apporte ses {vaisseaux}.",
      "Un organe peut être {intrapéritonéal}, apparemment extrapéritonéal ou {réellement} extrapéritonéal.",
    ],
    d: [
      "Feuillet pariétal : contre la {paroi}. Feuillet viscéral : contre les {organes}.",
      "Un organe apparemment extrapéritonéal est {accolé} à la paroi et a perdu son méso.",
      "En bas, le péritoine forme le cul-de-sac de {Douglas}.",
      "En haut, il tapisse le {diaphragme}.",
    ],
    a: [
      [
        "Les mésos",
        ["Organe", "Méso"],
        [
          ["Estomac", "Mésogastre"],
          ["Duodénum", "Mésoduodénum"],
          ["Jéjuno-iléon", "Mésentère"],
          ["Côlon", "Mésocôlon"],
        ],
      ],
      [
        "Où sont les organes ?",
        ["Organe", "Situation"],
        [
          ["Estomac", "Intrapéritonéal"],
          ["Côlon transverse", "Intrapéritonéal"],
          ["Duodénum", "Apparemment extrapéritonéal"],
          ["Pancréas", "Apparemment extrapéritonéal"],
          ["Rein", "Réellement extrapéritonéal"],
        ],
      ],
    ],
    q: [
      ["Je suis le méso du jéjuno-iléon.", "Mésentère"],
      ["Je suis le feuillet collé à la paroi de l'abdomen.", "Péritoine pariétal"],
    ],
    c: [
      [
        "Quel organe est réellement extrapéritonéal ?",
        "Le rein",
        ["L'estomac", "Le côlon transverse", "Le jéjunum"],
        "Le péritoine a toujours couvert sa seule face antérieure.",
      ],
      [
        "Que contient un méso ?",
        "Des vaisseaux",
        ["De la bile", "Du chyme", "De la synovie"],
        "Il suspend l'organe et le nourrit.",
      ],
    ],
  },
  {
    id: "abdomen",
    t: "Les régions de l'abdomen",
    r: "dig",
    p: [139, 153],
    e: [
      "Le côlon {transverse} et son méso séparent l'abdomen en {deux} étages.",
      "Étage {sus-mésocolique} : foie, estomac, duodénum, pancréas, rate.",
      "Étage {sous-mésocolique} : intestin grêle et gros intestin.",
      "En clinique, on divise l'abdomen en {neuf} régions.",
    ],
    d: [
      "L'étage du haut est caché en partie par le {gril costal}.",
      "L'épigastre contient aussi le {plexus solaire}.",
      "Le {petit épiploon} relie l'estomac au foie ; il contient le pédicule {hépatique}.",
      "Derrière l'estomac se trouve l'{arrière-cavité} des épiploons.",
    ],
    a: [
      [
        "Les neuf régions et leur contenu",
        ["Région", "Organe principal"],
        [
          ["Hypocondre droit", "Foie"],
          ["Épigastre", "Estomac"],
          ["Hypocondre gauche", "Rate"],
          ["Flanc droit", "Côlon ascendant"],
          ["Région périombilicale", "Côlon transverse"],
          ["Flanc gauche", "Côlon descendant"],
          ["Fosse iliaque droite", "Cæcum et appendice"],
          ["Hypogastre", "Vessie"],
          ["Fosse iliaque gauche", "Côlon sigmoïde"],
        ],
      ],
    ],
    q: [
      ["Je suis la région de la vessie.", "Hypogastre"],
      ["Je suis la région du foie.", "Hypocondre droit"],
      ["Je suis la région de l'appendice.", "Fosse iliaque droite"],
    ],
    c: [
      [
        "Quel organe est dans l'hypocondre gauche ?",
        "La rate",
        ["Le foie", "Le cæcum", "La vessie"],
        "Le foie est à droite.",
      ],
      [
        "Une douleur à l'épigastre fait penser d'abord à…",
        "l'estomac",
        ["l'appendice", "la vessie", "le sigmoïde"],
        "C'est l'organe principal de cette région ; d'autres causes existent.",
      ],
    ],
  },
];

const FICHES_PHYSIO = [
  {
    id: "nutrition",
    t: "Nutrition et digestion",
    r: "dig",
    p: [1, 8],
    e: [
      "La {nutrition} réunit tout ce qui permet à l'organisme de se {maintenir} et d'agir grâce aux aliments.",
      "La {digestion} transforme les aliments pour permettre leur {assimilation}.",
      "Ces transformations sont {mécaniques} et {chimiques}.",
    ],
    d: ["Les aliments ont un rôle {plastique}, construire, ou {énergétique}, fournir de l'énergie."],
    a: [
      [
        "Les fonctions de nutrition",
        ["Fonction", "Rôle"],
        [
          ["Digestive", "Dégrader les aliments"],
          ["Respiratoire et circulatoire", "Apporter aux cellules"],
          ["Excrétoire", "Éliminer les déchets"],
          ["Endocrinienne", "Régler les métabolismes"],
        ],
      ],
    ],
    q: [["Je transforme les aliments pour qu'ils soient assimilés.", "Digestion"]],
    c: [
      [
        "Quelle fonction élimine les déchets ?",
        "Excrétoire",
        ["Digestive", "Endocrinienne", "Circulatoire"],
        "Les reins en sont un exemple.",
      ],
      [
        "Quels sont les deux types de transformation des aliments ?",
        "Mécaniques et chimiques",
        ["Nerveuses et hormonales", "Rapides et lentes", "Volontaires et réflexes"],
        "Le broyage est mécanique, les enzymes agissent chimiquement.",
      ],
    ],
  },
  {
    id: "avaler",
    t: "Mâcher et avaler",
    r: "dig",
    p: [9, 20],
    e: [
      "La {mastication} broie les aliments et les mêle à la {salive} : cela forme le {bol alimentaire}.",
      "La {déglutition} le conduit de la bouche à l'{estomac}.",
      "Elle a deux temps : {pharyngien} et {œsophagien}.",
      "Au temps pharyngien, les voies {aériennes} se ferment.",
      "Au temps œsophagien, des mouvements {péristaltiques} poussent le bol.",
    ],
    d: [
      "Le {voile du palais} s'élève et ferme les fosses nasales.",
      "L'{épiglotte} s'abaisse et ferme le {larynx}, qui monte.",
      "Péristaltisme : contraction en {arrière} du bol, dilatation en {avant}.",
      "La déglutition est un {réflexe}, déclenché au contact de l'arrière-gorge.",
      "Son centre est voisin du centre {respiratoire} : on ne respire pas en avalant.",
      "La voie motrice passe surtout par le nerf {pneumogastrique}.",
    ],
    a: [
      [
        "Qui fait quoi dans la mastication",
        ["Organe", "Rôle"],
        [
          ["Dents", "Triturer"],
          ["Langue", "Placer les aliments"],
          ["Glandes salivaires", "Humidifier"],
          ["Muscles masticateurs", "Bouger la mandibule"],
        ],
      ],
    ],
    l: [
      [
        "De la bouche à l'estomac",
        ["Mastication", "Bol alimentaire", "Temps pharyngien", "Temps œsophagien", "Arrivée dans l'estomac"],
      ],
    ],
    q: [
      ["Je ferme le larynx quand tu avales.", "Épiglotte"],
      ["Je suis l'aliment mâché et mêlé de salive.", "Bol alimentaire"],
    ],
    c: [
      [
        "Qu'est-ce qui ferme les fosses nasales pendant la déglutition ?",
        "Le voile du palais",
        ["L'épiglotte", "La langue", "Le cardia"],
        "L'épiglotte ferme le larynx.",
      ],
      [
        "Pourquoi arrête-t-on de respirer en avalant ?",
        "Les deux centres nerveux sont voisins",
        ["L'œsophage comprime les poumons", "Le diaphragme se perce", "La salive bloque le nez"],
        "Le centre de la déglutition est à côté du centre respiratoire.",
      ],
    ],
  },
  {
    id: "brassage",
    t: "L'estomac au travail",
    r: "dig",
    p: [21, 26],
    e: [
      "L'estomac {brasse} les aliments avec le suc gastrique et en fait le {chyme}.",
      "Le {pylore} s'ouvre par moments, quand l'{acidité} est suffisante.",
      "L'estomac commence à se vider vers {20 minutes} et finit en {5 à 6 heures}.",
      "Le parasympathique {stimule} l'estomac ; le sympathique le {freine}.",
    ],
    d: [
      "Le pylore laisse passer les {liquides} et retient les solides.",
      "Les particules passent quand elles font moins de {0,25 mm}.",
      "La région {antro-pylorique} broie ; le {fundus} vide surtout les liquides.",
      "Les {lipides} sont les plus lents : plus de {six} heures.",
      "Le parasympathique {relâche} le pylore.",
    ],
    q: [
      ["Je suis la bouillie acide qui sort de l'estomac.", "Chyme"],
      ["Je trie ce qui sort de l'estomac.", "Pylore"],
    ],
    a: [
      [
        "Deux systèmes contraires",
        ["Système", "Mouvements de l'estomac", "Pylore"],
        [
          ["Parasympathique", "Augmentés", "Relâché"],
          ["Sympathique", "Diminués", "Contracté"],
        ],
      ],
    ],
    c: [
      [
        "Quels aliments restent le plus longtemps dans l'estomac ?",
        "Les lipides",
        ["Les liquides", "Les glucides", "Les vitamines"],
        "Leur évacuation dure plus de six heures.",
      ],
      [
        "Quelle taille maximale passe le pylore ?",
        "0,25 mm",
        ["2,5 mm", "1 cm", "5 mm"],
        "Le broyage réduit peu à peu les particules.",
      ],
    ],
    n: "La diapo 23 donne 5 à 6 heures pour vider l'estomac, la diapo 37 donne 4 à 6 heures.",
  },
  {
    id: "transit",
    t: "Le transit et la défécation",
    r: "dig",
    p: [27, 46],
    e: [
      "Trois mouvements de l'intestin : {segmentaires}, {pendulaires} et {péristaltiques}.",
      "Le transit va de la bouche à l'{anus} ; l'essentiel du temps se passe dans le {côlon}.",
      "Le transit normal dure de {6 h 30} à {24 heures}.",
      "La défécation est un {réflexe} : le rectum se distend ; le centre est dans la moelle {sacrée}.",
      "Le sphincter {strié} de l'anus obéit à la volonté.",
    ],
    d: [
      "Des mouvements {antipéristaltiques} font refluer le chyme et aident la digestion.",
      "La valvule iléo-cæcale est atteinte en {3 à 4 heures}.",
      "Gaz du côlon : {300 à 1 000 ml} par jour.",
      "Selles : {150 à 200 g} par jour, moulées et homogènes.",
      "Dans l'occlusion intestinale, l'arrêt des {gaz} est le signe le plus {précoce}.",
      "La radiologie utilise un produit opaque, la {baryte}.",
      "L'étude des selles est chimique, {microscopique} et {bactériologique}.",
      "L'angle gauche du côlon est atteint en {20 à 24} heures.",
      "Gaz du côlon : azote, gaz carbonique, {méthane}, {hydrogène} et hydrogène sulfureux.",
    ],
    a: [
      [
        "Les mouvements de l'intestin",
        ["Mouvement", "Effet"],
        [
          ["Segmentaire", "Fragmenter le chyme"],
          ["Pendulaire", "Mélanger aux sucs"],
          ["Péristaltique", "Faire avancer"],
          ["Antipéristaltique", "Faire refluer"],
        ],
      ],
    ],
    q: [
      ["Je fais avancer le chyme.", "Mouvement péristaltique"],
      ["Mon arrêt est le premier signe d'occlusion.", "Émission des gaz"],
    ],
    c: [
      [
        "Où est le centre de la défécation ?",
        "Dans la moelle sacrée",
        ["Dans le cervelet", "Dans le bulbe", "Dans la moelle cervicale"],
        "Le sphincter strié dépend, lui, de la volonté.",
      ],
      [
        "Quel mouvement mélange le chyme aux sucs ?",
        "Pendulaire",
        ["Péristaltique", "Segmentaire", "Antipéristaltique"],
        "Le péristaltique fait avancer, le segmentaire fragmente.",
      ],
    ],
    n: "La diapo 31 dit que le rectum est atteint entre la 6e et la 9e heure. Les diapos 37 et 38 donnent un passage plus lent dans le côlon, jusqu'à 24 heures. Demande la valeur attendue.",
  },
  {
    id: "salive",
    t: "L'action de la salive",
    r: "dig",
    p: [47, 54],
    e: [
      "La salive contient une enzyme, l'{amylase salivaire}, ou {ptyaline}.",
      "Elle commence la digestion des {glucides}.",
      "Elle coupe les sucres {complexes} en sucres doubles, surtout du {maltose}.",
      "Elle {ramollit} et {lubrifie} le bol alimentaire.",
    ],
    d: [
      "Volume : environ {800} cm³ par jour, entre 500 et {1 500}.",
      "La sécrétion est {continue} et augmente aux {repas}, par réflexe.",
      "Les centres sont dans le plancher du {4e ventricule}.",
      "Le maltose forme {70 à 90 %} du résultat ; il y a très peu de {glucose}.",
      "Elle contient aussi de l'eau, des sels, de l'{urée} et des {mucines}.",
    ],
    q: [
      ["Je suis l'autre nom de l'amylase salivaire.", "Ptyaline"],
      ["Je suis le sucre double produit par l'amylase.", "Maltose"],
    ],
    c: [
      [
        "Quels aliments la salive commence-t-elle à digérer ?",
        "Les glucides",
        ["Les lipides", "Les protides", "Les vitamines"],
        "Grâce à l'amylase salivaire.",
      ],
      [
        "Quel volume de salive par jour, en moyenne ?",
        "800 cm³",
        ["80 cm³", "3 000 cm³", "150 cm³"],
        "Entre 500 et 1 500 cm³.",
      ],
    ],
    n: "La diapo 53 cite la cellulose parmi les sucres coupés par l'amylase. La diapo 106 dit que nos enzymes n'attaquent pas la cellulose : c'est cette phrase qu'il faut retenir.",
  },
  {
    id: "gastrique",
    t: "L'action du suc gastrique",
    r: "dig",
    p: [55, 64],
    e: [
      "Le suc gastrique est très {acide} ; volume : {1 500 cm³} par jour.",
      "Il contient de l'{acide chlorhydrique}, du {mucus}, du {pepsinogène} et le {facteur intrinsèque}.",
      "L'acide transforme le pepsinogène en {pepsine}.",
      "La pepsine coupe les protides en {polypeptides}.",
      "La sécrétion dépend des {nerfs} et d'une hormone, la {gastrine}.",
    ],
    d: [
      "L'acide {détruit} les microbes et stimule le {pancréas}.",
      "Le facteur intrinsèque permet l'absorption de la vitamine {B12}.",
      "Sans vitamine B12 : anémie {pernicieuse}.",
      "La pepsine coagule le {lait}.",
      "La voie nerveuse passe par les nerfs {pneumogastriques} ; le goût, l'odeur et la vue la déclenchent.",
      "La gastrine vient des cellules {G} de l'{antre}.",
      "La sécrétion de gastrine s'arrête à pH {1}.",
    ],
    l: [
      [
        "Du pepsinogène aux polypeptides",
        ["Pepsinogène inactif", "Action de l'acide chlorhydrique", "Pepsine active", "Polypeptides"],
      ],
    ],
    a: [
      [
        "Chaque élément du suc gastrique",
        ["Élément", "Rôle"],
        [
          ["Acide chlorhydrique", "Active le pepsinogène"],
          ["Mucus", "Protège la muqueuse"],
          ["Pepsine", "Coupe les protides"],
          ["Facteur intrinsèque", "Fait absorber la vitamine B12"],
        ],
      ],
    ],
    q: [
      ["Je permets l'absorption de la vitamine B12.", "Facteur intrinsèque"],
      ["Je suis l'hormone de l'antre de l'estomac.", "Gastrine"],
      ["Je suis la forme inactive de la pepsine.", "Pepsinogène"],
    ],
    c: [
      [
        "Que provoque un manque de vitamine B12 ?",
        "Une anémie pernicieuse",
        ["Un diabète", "Une occlusion", "Un rachitisme"],
        "Sans facteur intrinsèque, elle n'est pas absorbée.",
      ],
      [
        "Qu'est-ce qui active le pepsinogène ?",
        "L'acide chlorhydrique",
        ["La bile", "L'entérokinase", "Le mucus"],
        "L'entérokinase active, elle, le trypsinogène.",
      ],
    ],
    n: "La diapo 56 donne 2 à 3 % d'acide chlorhydrique. D'autres sources donnent plutôt 2 à 3 pour mille (‰) : vérifie le signe avec ton enseignant.",
  },
  {
    id: "enzymes",
    t: "Les enzymes du pancréas",
    r: "dig",
    p: [65, 81],
    e: [
      "Le suc pancréatique est {alcalin} grâce aux {bicarbonates} ; volume : 1 500 à {4 000 cm³} par jour.",
      "Ses enzymes agissent sur les {protides}, les {glucides} et les {lipides}.",
      "Le trypsinogène devient {trypsine} grâce à l'{entérokinase} de l'intestin.",
      "La {trypsine} active ensuite les autres enzymes des protides.",
      "La {lipase} coupe les triglycérides en {glycérol} et {acides gras}, avec l'aide de la bile.",
    ],
    d: [
      "Les {endopeptidases} coupent à l'intérieur des chaînes, les {exopeptidases} aux extrémités.",
      "Endopeptidases : {trypsinogène}, {chymotrypsinogène}, {pro-élastase}.",
      "Les enzymes des protides sont sécrétées {inactives} ; l'amylase et la lipase sont {actives} d'emblée.",
      "La {colipase} active la lipase.",
      "Les {phospholipases} coupent les phospholipides.",
      "Les {nucléases} dégradent les acides nucléiques.",
      "Le {calcium} est nécessaire pour activer le trypsinogène.",
      "{Kallicréine} et bradykinine n'ont aucun rôle digestif.",
    ],
    a: [
      [
        "Qui active qui ?",
        ["Forme inactive", "Forme active", "Activée par"],
        [
          ["Trypsinogène", "Trypsine", "Entérokinase"],
          ["Chymotrypsinogène", "Chymotrypsine", "Trypsine"],
          ["Pro-élastase", "Élastase", "Trypsine"],
          ["Procarboxypeptidase", "Carboxypeptidase", "Trypsine"],
        ],
      ],
      [
        "L'enzyme et sa cible",
        ["Enzyme", "Cible"],
        [
          ["Trypsine", "Protides"],
          ["Amylase", "Sucres complexes"],
          ["Maltase", "Maltose"],
          ["Lipase", "Triglycérides"],
          ["Nucléases", "Acides nucléiques"],
        ],
      ],
    ],
    q: [
      ["Je transforme le trypsinogène en trypsine.", "Entérokinase"],
      ["J'aide la lipase à agir.", "Colipase"],
    ],
    c: [
      [
        "Quelle enzyme est sécrétée sous forme active ?",
        "L'amylase",
        ["Le trypsinogène", "La pro-élastase", "Le chymotrypsinogène"],
        "Les enzymes des protides sont sécrétées inactives, sinon elles attaqueraient le pancréas.",
      ],
      [
        "Que donne la lipase à partir des triglycérides ?",
        "Glycérol et acides gras",
        ["Glucose et fructose", "Acides aminés", "Polypeptides"],
        "C'est la saponification.",
      ],
    ],
  },
  {
    id: "secretion",
    t: "Commander et explorer le pancréas",
    r: "dig",
    p: [82, 89],
    e: [
      "Le chyme {acide} qui arrive dans le {duodénum} déclenche la sécrétion.",
      "Deux mécanismes : {nerveux}, par le pneumogastrique, et {hormonal}.",
      "Deux hormones : la {sécrétine} et la {cholécystokinine-pancréozymine}.",
      "On explore le pancréas par le {sang}, le {tubage duodénal} et les {selles}.",
    ],
    d: [
      "La sécrétine vient des cellules {S} du duodénum et du jéjunum.",
      "La cholécystokinine agit surtout sur les {enzymes}.",
      "Des enzymes élevées dans le sang font penser à une {pancréatite aiguë}.",
      "{Stéatorrhée} : des graisses dans les selles.",
      "Un cathéter dans le canal de {Wirsung} donne du suc pur.",
    ],
    q: [
      ["Je suis l'hormone des cellules S.", "Sécrétine"],
      ["Je suis la présence de graisses dans les selles.", "Stéatorrhée"],
    ],
    c: [
      [
        "Qu'est-ce qui déclenche la sécrétion du pancréas ?",
        "Le chyme acide dans le duodénum",
        ["La distension du rectum", "La vitamine B12", "La fermeture de l'anus"],
        "Il agit par le nerf pneumogastrique et par deux hormones.",
      ],
      [
        "Quand les enzymes pancréatiques montent-elles dans le sang ?",
        "Dans la pancréatite aiguë",
        ["Après chaque repas", "Pendant le sommeil", "Dans la constipation"],
        "Ce dosage aide au diagnostic.",
      ],
    ],
  },
  {
    id: "bile",
    t: "L'action de la bile",
    r: "dig",
    p: [90, 97],
    e: [
      "La bile est un liquide jaune d'or ; volume : {800 à 1 000 cm³} par jour.",
      "Le foie la sécrète {sans arrêt} ; elle n'arrive dans l'intestin que pendant la {digestion}.",
      "Entre les repas, elle est gardée et {concentrée} dans la {vésicule}.",
      "Elle {émulsionne} les graisses : elle les change en très petites gouttes.",
      "Les {sels biliaires} font son action ; les {pigments} font sa couleur.",
    ],
    d: [
      "Les pigments viennent de l'{hémoglobine} des vieux globules rouges.",
      "La {cholécystokinine} et le pneumogastrique contractent la vésicule et ouvrent le sphincter d'{Oddi}.",
      "Les sels biliaires retournent au foie : c'est le cycle {entéro-hépatique}.",
      "La bile aide à absorber les vitamines {liposolubles}.",
      "Elle {élimine} des déchets et des médicaments.",
      "Elle augmente le {péristaltisme}.",
      "Rôle {cholérétique} : les sels biliaires stimulent la sécrétion de bile.",
    ],
    a: [
      [
        "Dans la bile",
        ["Élément", "Rôle ou origine"],
        [
          ["Sels biliaires", "Émulsionner les graisses"],
          ["Pigments biliaires", "Restes de l'hémoglobine"],
          ["Eau et mucus", "Milieu de la bile"],
        ],
      ],
    ],
    q: [
      ["Je change les graisses en très petites gouttes.", "Bile"],
      ["Je suis l'hormone qui contracte la vésicule.", "Cholécystokinine"],
      ["Je suis le voyage des sels biliaires entre l'intestin et le foie.", "Cycle entéro-hépatique"],
    ],
    c: [
      [
        "Que fait la bile aux graisses ?",
        "Elle les émulsionne",
        ["Elle les coupe en acides aminés", "Elle les brûle", "Elle les stocke"],
        "C'est une transformation physique ; la lipase fait le travail chimique.",
      ],
      [
        "D'où viennent les pigments biliaires ?",
        "De l'hémoglobine",
        ["De la caséine", "Du glycogène", "De la cellulose"],
        "Elle est libérée par la destruction des vieux globules rouges.",
      ],
    ],
  },
  {
    id: "intestin",
    t: "Le suc intestinal et le résultat final",
    r: "dig",
    p: [98, 112],
    e: [
      "Le suc intestinal vient des {entérocytes} ; il {termine} la digestion.",
      "Protides → {acides aminés}.",
      "Glucides → {sucres simples}.",
      "Lipides → {glycérol} et {acides gras}.",
      "Les fibres, comme la {cellulose}, ne sont pas digérées par nos enzymes.",
    ],
    d: [
      "Les {peptidases} coupent les peptides ; chacune libère un acide aminé précis.",
      "Avec les sels biliaires, les lipides forment de fines particules, les {micelles}.",
      "Les microbes du {côlon} dégradent une partie de la cellulose.",
      "Protides : polypeptides, puis {dipeptides}, puis acides aminés.",
      "Peptidases : {aminopeptidases} et {dipeptidases}.",
      "Fibres alimentaires : {cellulose} et {lignines}.",
    ],
    l: [
      ["La digestion des protides", ["Protéines", "Polypeptides", "Dipeptides", "Acides aminés"]],
      ["La digestion des glucides", ["Sucres complexes", "Sucres doubles", "Sucres simples"]],
    ],
    a: [
      [
        "Les enzymes des sucres doubles",
        ["Enzyme", "Sucre", "Résultat"],
        [
          ["Maltase", "Maltose", "Deux glucoses"],
          ["Sucrase", "Saccharose", "Glucose et fructose"],
          ["Tréhalase", "Tréhalose", "Deux glucoses"],
          ["β-galactosidase", "Lactose", "Glucose et galactose"],
        ],
      ],
      [
        "Quel suc agit sur quoi ?",
        ["Suc", "Aliments"],
        [
          ["Salive", "Glucides"],
          ["Suc gastrique", "Protides"],
          ["Bile", "Lipides"],
          ["Suc pancréatique", "Les trois"],
          ["Suc intestinal", "Les trois"],
        ],
      ],
    ],
    q: [
      ["Je dédouble le lactose.", "β-galactosidase"],
      ["Nous sommes la forme finale des protides.", "Acides aminés"],
    ],
    c: [
      [
        "Que donne le saccharose ?",
        "Glucose et fructose",
        ["Deux glucoses", "Glucose et galactose", "Deux fructoses"],
        "Sous l'action de la sucrase.",
      ],
      [
        "Quel suc n'agit que sur les protides ?",
        "Le suc gastrique",
        ["La salive", "Le suc pancréatique", "Le suc intestinal"],
        "Grâce à la pepsine.",
      ],
    ],
  },
  {
    id: "absorption",
    t: "L'absorption et le microbiote",
    r: "dig",
    p: [113, 124],
    e: [
      "L'absorption se fait dans l'{intestin}, par deux voies : {sanguine} et {lymphatique}.",
      "Sucres simples et acides aminés : voie {sanguine}, par la veine {porte}, vers le {foie}.",
      "Lipides : voie {lymphatique}, sous forme de {chylomicrons}, sans passer par le foie.",
      "Le tube digestif a aussi un rôle {hormonal} et un rôle {immunitaire}.",
    ],
    d: [
      "Les chylomicrons passent par les {chylifères}, puis le canal {thoracique}, puis le système {cave}.",
      "Les plaques de {Peyer} servent à la défense.",
      "Les microbes sont les plus nombreux dans le {côlon} ; c'est une flore {commensale}.",
      "Ces microbes fabriquent des {vitamines}, peu absorbées.",
      "Hormones du tube digestif : {gastrine}, {sécrétine}, {cholécystokinine}.",
      "Cellules entéro-chromaffines : {sérotonine}. Cellules intermédiaires : {cholécystokinine}.",
    ],
    l: [
      [
        "Le trajet des lipides absorbés",
        ["Cellule intestinale", "Chylomicrons", "Chylifères", "Canal thoracique", "Système cave", "Poumon"],
      ],
      ["Le trajet des sucres simples", ["Veines de l'intestin", "Veine porte", "Foie"]],
    ],
    a: [
      [
        "Quelle voie ?",
        ["Nutriment", "Voie"],
        [
          ["Sucres simples", "Sanguine"],
          ["Acides aminés", "Sanguine"],
          ["Lipides", "Lymphatique"],
        ],
      ],
    ],
    q: [
      ["Nous transportons les lipides dans la lymphe.", "Chylomicrons"],
      ["Je conduis les sucres simples au foie.", "Veine porte"],
    ],
    c: [
      [
        "Quel nutriment ne passe pas d'abord par le foie ?",
        "Les lipides",
        ["Le glucose", "Les acides aminés", "Le fructose"],
        "Ils passent par la lymphe et le canal thoracique.",
      ],
      [
        "Où les microbes sont-ils les plus nombreux ?",
        "Dans le côlon",
        ["Dans l'estomac", "Dans le duodénum", "Dans l'œsophage"],
        "Leur nombre augmente quand on s'éloigne de la bouche.",
      ],
    ],
    n: "Dans le tableau de la diapo 120, les lignes semblent décalées. Les autres diapos disent : cellules G, gastrine ; cellules S, sécrétine ; cellules D du pancréas, somatostatine.",
  },
  {
    id: "foie",
    t: "Les fonctions du foie",
    r: "dig",
    p: [125, 142],
    e: [
      "Le foie règle la {glycémie} : il stocke le glucose en {glycogène} et le libère au besoin.",
      "Il fabrique l'{albumine} et des facteurs de {coagulation}.",
      "Il transforme l'ammoniac en {urée}.",
      "Il stocke le {fer}.",
      "Il {épure} le plasma : bilirubine, médicaments, toxiques.",
    ],
    d: [
      "La synthèse des facteurs de coagulation demande la vitamine {K}.",
      "Facteurs faits par le foie : I, {II}, {V}, IX et {X}.",
      "Le foie fabrique du {cholestérol}, des triglycérides et des lipoprotéines {VLDL} et {HDL}.",
      "L'épuration a deux temps : {captation}, puis {transformation} et excrétion dans la bile.",
      "L'{appétit} est la part psychique de la faim.",
      "{Anorexie} : absence d'appétit. {Boulimie} : excès d'appétit.",
      "La vue d'un aliment peut faire sécréter le suc {psychique}.",
      "Protéines du foie : protéines de {structure} et protéines {plasmatiques}.",
      "L'organisme consomme {150 à 180} mg de glucose par kilogramme et par heure.",
    ],
    a: [
      [
        "Les mots du foie",
        ["Mot", "Sens"],
        [
          ["Glycogenèse", "Glucose → glycogène"],
          ["Glycogénolyse", "Glycogène → glucose"],
          ["Néoglucogenèse", "À partir d'acides aminés ou gras"],
          ["Fonction uréopoïétique", "Fabriquer l'urée"],
          ["Fonction martiale", "Stocker le fer"],
        ],
      ],
      [
        "Les facteurs de coagulation faits par le foie",
        ["Facteur", "Nom"],
        [
          ["I", "Fibrinogène"],
          ["II", "Prothrombine"],
          ["V", "Accélérine"],
          ["IX", "Antihémophilique B"],
          ["X", "Stuart"],
        ],
      ],
    ],
    q: [
      ["Je suis le stockage du fer par le foie.", "Fonction martiale"],
      ["Je suis la vitamine nécessaire à la coagulation.", "Vitamine K"],
      ["Je suis la réserve de glucose du foie.", "Glycogène"],
      ["Je suis le facteur I de la coagulation.", "Fibrinogène"],
      ["Je suis le facteur II de la coagulation.", "Prothrombine"],
    ],
    c: [
      [
        "Que veut dire glycogénolyse ?",
        "Dégrader le glycogène en glucose",
        ["Fabriquer du glycogène", "Stocker du fer", "Fabriquer de l'urée"],
        "-lyse veut dire couper, -genèse fabriquer.",
      ],
      [
        "Que fabrique le foie à partir de l'ammoniac ?",
        "L'urée",
        ["La bile", "L'albumine", "Le cholestérol"],
        "Elle est ensuite éliminée dans l'urine.",
      ],
    ],
  },
];
