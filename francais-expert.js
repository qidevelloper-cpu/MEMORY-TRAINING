/* Français, niveau expert : réserves de la chasse aux fautes et des grandes dictées, écrites pour l'appli.
   Une ligne de CHASSE : « texte {juste|faute} texte @ leçon ». Sans accolades : la phrase est correcte. */
const CHASSE = `
Les fleurs que tu as {cueillies|cueilli} sentent bon. @ fg.pp_avoir
Elles se sont {parlé|parlées} pendant une heure. @ fg.pp_pronominal
Elle s'est {lavé|lavée} les mains avant le repas. @ fg.pp_pronominal
La maison qu'il a {fait|faite} construire est grande. @ fg.pp_cas
Des mangues, j'en ai {mangé|mangées} trois. @ fg.pp_cas
Ils se sont {succédé|succédés} à la tête du service. @ fg.pp_pronominal
Nous avons {rencontré|rencontrés} vos parents hier. @ fg.pp_avoir
Les deux sœurs sont {parties|parti} sans prévenir. @ fg.pp_etre
Quelle erreur a-t-il {commise|commis} ? @ fg.pp_avoir
Elles se sont {rendu|rendues} compte de leur oubli. @ fg.pp_pronominal
Vos lettres, je les ai toutes {lues|lu}. @ fg.pp_avoir
La chaleur qu'il a {fait|faite} nous a fatigués. @ fg.pp_cas
C'est moi qui {ai|a} fermé la porte. @ fg.accords_verbe
La plupart des clients {paient|paie} en espèces. @ fg.accords_verbe
Je les {vois|voient} chaque matin au marché. @ fg.sujet
Au fond de la cour {jouent|joue} trois enfants. @ fg.sujet
Le directeur, ainsi que son adjoint, {est|sont} absent. @ fg.accords_expert
Tout le monde {est|sont} venu à la fête. @ fg.accords_verbe
Ce sont les voisins qui nous {aident|aide}. @ fg.sujet
Moins de deux jours {ont|a} suffi. @ fg.accords_expert
Si j'{avais|aurais} su, je serais venu. @ fc.concordance
Je {serai|serais} là demain à huit heures, promis. @ fc.conditionnel
Il faut que tu {voies|vois} un médecin. @ fc.subjonctif1
Bien qu'il {soit|est} malade, il travaille. @ fc.subjonctif2
Après qu'il {est|soit} parti, nous avons ri. @ fc.subjonctif2
Il {conclut|concluera} un accord chaque année. @ fc.difficiles
Nous {courrons|courerons} plus vite demain. @ fc.futur
Il {résout|résoud} tous les problèmes. @ fc.indre
{Mange|Manges} ta soupe avant qu'elle refroidisse ! @ fc.imperatif
Vous {faites|faisez} des progrès étonnants. @ fc.present3
Il est parti sans {fermer|fermé} la porte. @ fc.er_e
Avez-vous {terminé|terminer} votre rapport ? @ fc.er_e
Il faut que nous {ayons|ayions} du courage. @ fc.subjonctif1
Hier, nous {criions|crions} de joie. @ fc.imparfait
J'{enverrai|envoierai} le dossier lundi. @ fc.yer
Il {vainquit|vaincut} ses adversaires. @ fc.ps1
Ils se {sont|son} trompés de route. @ fo.on_son
{Quoi qu'|Quoiqu'}il arrive, restez calmes. @ fo.quoique
Je {leur|leurs} ai dit la vérité. @ fo.on_son
Ces deux {différends|différents} ont opposé les voisins. @ fo.pieges
Il a pris {davantage|d'avantage} de temps. @ fo.quoique
{Quant|Quand} à moi, je refuse. @ fo.quel
Je me demande {où|ou} il est passé. @ fo.a_ou_la
Il est {censé|sensé} arriver à midi. @ fo.homo_mots
On {n'a|a} rien trouvé dans la maison. @ fo.on_son
Elle est {prête|près} à tout pour réussir. @ fo.ni_si
{Peut-être|Peut être} viendra-t-elle demain. @ fo.quoique
{Quelles|Quelle} que soient vos raisons, prévenez-moi. @ fg.meme_quelque
Il a agi {exprès|express} pour nous gêner. @ fo.invariables
Elle porte des chaussures {marron|marrons}. @ fg.couleurs
Il a des yeux {bleu clair|bleus clairs}. @ fg.couleurs
Une heure et {demie|demi} plus tard, il dormait. @ fg.nu_demi
Elles sont {tout|toutes} étonnées de te voir. @ fg.tout
Ils habitent {quatre-vingts|quatre-vingt} maisons neuves. @ fo.nombres
Il a payé deux {cent|cents} dix francs. @ fo.nombres
Trois {mille|milles} personnes ont défilé. @ fo.nombres
Des combats {navals|navaux} ont eu lieu ici. @ fg.pluriel_adj
Il a acheté deux {chefs-d'œuvre|chef-d'œuvres}. @ fo.composes
Les {travaux|travails} de la route avancent. @ fo.pluriel
Ce travail est très {fatigant|fatiguant}. @ fg.adj_verbal
Il a parlé {brièvement|brèvement} de son voyage. @ fg.adverbes
Elle répond toujours {prudemment|prudament}. @ fg.adverbes
Son {accueil|acceuil} a été chaleureux. @ fo.ail
Il a commis une faute de {langage|language}. @ fo.pieges
Ce choix est un vrai {dilemme|dilemne}. @ fo.pieges
Le {rythme|rhytme} de la danse s'accélère. @ fo.lettre_h
Il faut {développer|développper} cette idée. @ fo.pieges
Le malade a eu un {infarctus|infractus}. @ fo.pieges
Je vous {saurais|serais} gré de répondre vite. @ fo.sens
Il faut pallier {ce|à ce} manque de personnel. @ fg.constructions
C'est la personne {dont|que} je t'ai parlé. @ fg.relatifs
C'est de lui {que|dont} je parle. @ fg.relatifs
Je me {rappelle|rappelle de} cette journée. @ fo.sens
Il a fait une {allocution|allocation} devant le personnel. @ fo.paronymes2
L'orage est {imminent|éminent}, rentrons vite. @ fo.paronymes
Il a {recouvré|recouvert} la vue après l'opération. @ fo.paronymes
Des {arrhes|arrhe} ont été versées hier. @ fo.pluriels2
Il a réussi {malgré|malgrés} la fatigue. @ fo.invariables
Les {Ivoiriens|ivoiriens} aiment le football. @ fo.majuscules
Il parle {français|Français} avec aisance. @ fo.majuscules
{Va-t'en|Va-t-en} avant la nuit ! @ fo.nombres
Que {fera-t-il|fera t'il} demain ? @ fo.nombres
Ce gâteau est {meilleur|plus meilleur} que l'autre. @ fg.comparatif
Il est arrivé {tout de suite|de suite} après toi. @ fg.adverbes2
Les personnes {intéressées|intéressés} peuvent s'inscrire. @ fg.epithete
Ces trois infirmières travaillent la nuit depuis un an.
Il s'est aperçu trop tard de son erreur.
Les efforts qu'ils ont faits ont été récompensés.
Elle s'est fait opérer la semaine dernière.
Quoique fatigués, ils ont fini leur travail.
Je ne pense pas qu'il ait raison cette fois.
Ils nous ont laissé des consignes claires.
Des nouveau-nés dormaient dans la salle voisine.
Nous étions convenus de nous revoir au printemps.
Le peu de confiance qu'il m'a montré m'a découragé.
Cette pomme a l'air bonne, mais elle est acide.
Tout étonnée qu'elle fût, elle garda son calme.`
  .trim()
  .split("\n");
/* Grandes dictées : { t: titre, l: phrases }. */
const GRANDES_DICTEES = [
  {
    t: "Le marché du matin",
    l: [
      "Dès l'aube, les vendeuses que nous avions croisées la veille s'étaient déjà installées sous les manguiers.",
      "Des paniers tout neufs débordaient d'oranges, d'aubergines et de piments verts ou rouge vif.",
      "Quelles que fussent leurs peines, elles se saluaient avec une gaieté qui ne trompait personne.",
      "Une cliente, que les prix avaient surprise, discutait âprement ; une autre s'était laissé convaincre sans résister.",
      "Vers midi, la chaleur devint accablante et chacun rentra chez soi.",
    ],
  },
  {
    t: "La garde de nuit",
    l: [
      "Les deux infirmières se sont relayées toute la nuit auprès des malades qu'on leur avait confiés.",
      "Elles se sont parlé à voix basse, se sont souri, puis se sont remises au travail.",
      "Les remèdes qu'elles ont préparés ont été administrés aux heures prescrites.",
      "Un nouveau-né, que la fièvre avait affaibli, s'est enfin endormi.",
      "Quand le jour se leva, elles étaient épuisées, mais satisfaites des soins qu'elles avaient donnés.",
    ],
  },
  {
    t: "L'orage",
    l: [
      "Il avait plu toute la semaine et les chemins s'étaient changés en ruisseaux.",
      "Soudain, un éclair déchira le ciel ; les volets, mal fermés, claquèrent violemment.",
      "Les enfants, apeurés, coururent se blottir près de leur grand-mère.",
      "« Quoi qu'il arrive, dit-elle, nous resterons ensemble. »",
      "Peu à peu, le tonnerre s'éloigna, et l'on n'entendit plus que l'eau qui s'égouttait des toits.",
    ],
  },
  {
    t: "Le vieux livre",
    l: [
      "Dans le grenier, où personne n'était monté depuis des années, Awa découvrit un livre relié de cuir.",
      "Les pages, jaunies et cornées, exhalaient une odeur de poussière.",
      "Plus elle avançait dans sa lecture, plus elle était émue par les lettres que son aïeul y avait glissées.",
      "Il y racontait les épreuves qu'il avait traversées, sans jamais s'en être plaint.",
      "Elle referma l'ouvrage en se promettant de le relire tout entier.",
    ],
  },
  {
    t: "La réunion",
    l: [
      "La plupart des membres du comité étaient arrivés en avance ; quelques-uns, cependant, manquaient encore.",
      "Le président, ainsi que la secrétaire, avait préparé un rapport exhaustif.",
      "Les propositions qu'on y lisait ont suscité maintes réticences.",
      "Après deux heures et demie de débats, un accord a enfin été conclu.",
      "Tous se sont félicités de cette issue, si inattendue qu'elle fût.",
    ],
  },
  {
    t: "Le voyageur",
    l: [
      "Il s'était résolu à partir, quoique ses amis l'en eussent dissuadé.",
      "Il n'emportait que le strict nécessaire : deux chemises bleu foncé, un couteau et quelque argent.",
      "Les régions qu'il parcourut lui semblèrent d'abord hostiles, puis familières.",
      "Partout, des inconnus l'accueillirent comme s'ils l'avaient toujours attendu.",
      "Lorsqu'il revint, vingt ans plus tard, nul ne le reconnut, hormis son vieux chien.",
    ],
  },
  {
    t: "La leçon",
    l: [
      "Notre maîtresse nous avait prévenus : la réussite appartient à ceux qui persévèrent.",
      "Elle exigeait que nous relisions chaque phrase et que nous vérifiions chaque accord.",
      "Les fautes que nous avions commises, elle ne les corrigeait pas : elle nous les laissait chercher.",
      "Que de soirées nous avons passées, penchés sur nos cahiers !",
      "Aujourd'hui, je lui sais gré de cette rigueur, dont j'ai tiré tant de profit.",
    ],
  },
  {
    t: "Le fleuve",
    l: [
      "Le fleuve, que les pluies avaient grossi, roulait des eaux brunes et tumultueuses.",
      "Des pirogues, amarrées çà et là, se heurtaient dans un bruit sourd.",
      "Un vieux pêcheur réparait ses filets en fredonnant un air que nul n'avait oublié.",
      "« Le poisson se fait rare, soupira-t-il, mais il faut bien vivre. »",
      "Ses mains calleuses, brûlées par le soleil, n'avaient rien perdu de leur habileté.",
    ],
  },
  {
    t: "Le concours",
    l: [
      "Quatre-vingts candidats s'étaient présentés ; une dizaine seulement seraient admis.",
      "Les épreuves, réputées difficiles, exigeaient rigueur, mémoire et sang-froid.",
      "Fatou, qui s'y était longuement préparée, ne se laissa pas impressionner.",
      "Elle relut les réponses qu'elle avait rédigées et supprima deux phrases superflues.",
      "Le lendemain, elle apprit qu'elle était reçue : ses efforts n'avaient pas été vains.",
    ],
  },
  {
    t: "La forêt",
    l: [
      "À mesure que nous avancions, la forêt devenait plus dense et le silence, plus profond.",
      "Des lianes entremêlées pendaient aux branches, pareilles à de longs serpents assoupis.",
      "Nous nous étions égarés, bien que nous eussions suivi scrupuleusement la carte.",
      "Notre guide, imperturbable, s'arrêta, observa la mousse sur les troncs et rebroussa chemin.",
      "Une demi-heure plus tard, nous aperçûmes enfin les toits que nous avions tant cherchés.",
    ],
  },
];
