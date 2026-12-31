# Journal

Le plus récent en premier. Chaque séance de travail ajoute son bloc.

## État

- Artifact (privé, contient les diapos : ne pas le partager) : https://claude.ai/artifact/NmeRNYDGQUz5zESjnByf7b (`b04bb2e1-968c-4dbe-8f0d-f14ffe7f6956`), sur le premier compte Claude de Daniel. Version en ligne : `1798542018-317c`.
- À publier dans l'artifact (premier compte) : le cours de médecine du 31/12/2026, et les trois cours de chirurgie, avec `fiches/cm….json` et `diapos/cm….json`. L'appli du téléphone l'a déjà.
- À confirmer par Daniel : la sauvegarde sur son compte (phrase en bas de Progrès) et la voix française sur son téléphone.

## Idées pour la suite

- Images abstraites (épreuve officielle) à la place des photos dans « Images ».
- Épreuves de 15 et 30 minutes, puis 60 minutes, pour les semaines 9 à 12.
- Statistiques de la table 00–99 : les dix nombres les plus lents.

## 2026-12-31 (soir) : trois cours de chirurgie, mot pour mot

Demande de Daniel : « fait pareil » avec trois supports de l'INFAS.
- `tools/chirurgie.py`, sur les fonctions de `medecine.py` : sémiologie chirurgicale L1 (19 maladies et 4 chapitres de bases, 178 fiches), pathologies chirurgicales L2 (41 chapitres, 372 fiches), traumatismes crâniens L3 (diaporama de M. Silue Lefanga, 12 fiches). Pages des trois supports : 409. Même code que la médecine : rien à retaper.
- Nouveau thème « types et formes ». La médecine n'a pas changé (même empreinte `6414c58b`).
- Écartés des fiches, lisibles dans les pages : présentation du cours, bibliographie, exercices, légendes de schémas.
- À faire vérifier par un enseignant (rien n'est corrigé) : âge de l'opération du testicule non descendu, « entre 4 et 8 ans » page 183 mais « entre 1 et 2 ans » page 213 (L2) ; urètre de la femme « 8 à 10 cm de diamètre » (L2), sans doute des millimètres ; transfusion dès que l'hémoglobine est sous 12 g/dl (L2), seuil très haut.
- Livre « Sémiologie médicale » (Vuibert) donné par Daniel : du commerce, rien n'en a été repris. Proposé : des fiches de sémiologie avec nos mots ; Daniel n'a pas encore répondu.

## 2026-12-31 : cours de médecine IDE 2, mot pour mot

Demande de Daniel : ajouter son PDF (178 pages) dans Soins infirmiers, en fiches à mémoriser vite, sans questions-réponses et sans changer les mots, pour maîtriser chaque maladie (signes, traitement, effets secondaires).
- `tools/medecine.py` : 50 maladies et 12 chapitres d'anatomie et de technique, 490 fiches, 1 096 idées. Le plan (blocs, thèmes) est dans l'outil ; le texte vient du PDF. L'outil s'arrête si un seul mot du plan manque.
- Écartés des fiches, lisibles dans les pages : objectifs, sommaire, bibliographie, légendes d'images.
- `soins-cours.js` : tuile « Maîtriser les maladies », choix d'un thème pour toutes les maladies, récitation puis note, lien vers la page du cours. Les 178 pages se lisent comme les diapos (`PAGE_BOOKS`).
- Le cours parle peu des effets secondaires : trois fiches (tuberculose, embolie pulmonaire, insuffisance ventriculaire gauche).
- Tableau des soins de la cirrhose (pages 135 à 137) : colonnes décalées dans le PDF, lignes regroupées d'après les espaces ; à relire par Daniel.
- Trois corrections demandées par Daniel, signalées sur la fiche ou ici (`CORRECTIONS` dans l'outil) : reflux « dans l'œsophage » et non « l'estomac » (page 111) ; pyrazinamide 25 mg/kg et non 30 (page 58), comme page 57 et l'OMS (25, de 20 à 30) ; le passage sur les calculs urinaires écrit dans la lithiase biliaire (page 148) est rangé dans la lithiase urinaire. Les pages du PDF ne changent pas.
- Code à part : le code des diapos est sur l'autre compte. Ce cours a le sien, qui commence par « COURS » (`palais-cours-code`). Daniel le garde ; il n'est pas dans le dépôt. Pour refaire le cours : `SORTIE/cours/code.json` = `["COURS…"]`. Les diapos gardent leur code.
- Reste : Daniel ouvre le lien du code sur son téléphone et relit les soins de la cirrhose.

## 2026-12-29 : neuf matières tirées de Révision INFAS

Demande de Daniel : reprendre les fiches de son autre appli au lieu de redonner les cours, et partir des fiches déjà là avant d'en créer. Dépôt privé lu seulement, rien n'y est changé.
- `tools/infas.py` fabrique un paquet par matière : chirurgie, pédiatrie, pharmacologie, santé publique, médecine, pathologies tropicales et infectieuses, gynéco-obstétrique, santé infantile, dermatologie. 1 459 fiches : 3 204 questions à choix et 3 470 réponses à réciter.
- Réponses longues : on récite, on découvre la réponse, on se note (« Je savais », « À revoir »). Elles sont rangées par thème : définition, causes, signes, examens, complications, traitement, soins infirmiers, prévention. Le thème est deviné d'après les mots de la question.
- Questions à choix : vraies mauvaises réponses de la banque, jamais inventées. Les corrections de Daniel sont appliquées, les questions désactivées sont écartées.
- Écartés : vrai ou faux, doublons, questions « sauf » ou « fausse », cas qui dépendent d'une autre question, textes trop longs, cartes « divergence », chiffres dont le signe « < » est perdu dans la source.
- Pathologies tropicales : quinze chapitres s'appelaient « Page 6 / 75 » ; nommés d'après leurs fiches.
- Santé infantile : les chapitres 31 à 51 n'ont pas de fiche dans la source ; la pédiatrie couvre la plupart de ces sujets.
- Protection : le dépôt est public, donc chiffré dans `coffre/`, avec le code des diapos. Lisible seulement dans l'artifact privé (`fiches/`).
- Les réponses n'ont pas été relues une à une avec les cours.
- Reste : SONU, planification familiale, endocrinologie, ORL, ophtalmologie, VIH, formules ; puis os, muscles, nerfs et digestif, déjà en partie dans l'appli. Daniel peut aussi donner des PDF.

## 2026-12-29 : « Mémoriser une fiche » contre la montre, partout

Demande de Daniel, approuvée sur huit photos : l'exercice principal de chaque rubrique est une fiche à mémoriser dans le temps qu'il choisit.
- `memoriser.js` : un seul moteur, sept rubriques. Fiche et temps, mémorisation, la fiche disparaît, restitution complète, correction à la fin, record, prochaine révision (1, 7, 30, 90, 180, 365 jours). Réussite à 80 %.
- Temps : 30 s, 1, 2, 3, 5 min, ou « Mon temps ». Réponse : automatique (choisir, puis écrire après une réussite), choisir, écrire.
- Bloc en haut de chaque rubrique, carte sur l'accueil au-dessus du Turbo. Rien n'est enlevé.
- Fiches faites à partir des leçons existantes, coupées en parts. Quatre choix par question au lieu des deux des photos : deviner est plus difficile.
- Une leçon est acquise quand toutes ses parties sont réussies ; ses révisions suivent. L'ancienne progression reste. Les programmes ouvrent la fiche ; les leçons de calcul et de méthode, sans fiche, gardent leur page.
- Français : la règle se lit d'abord, sans chrono. Soins : dans une énumération écrite, l'ordre ne compte pas.
- Limite, dite à Daniel : réussir vite ne prouve pas qu'on retient longtemps ; ce sont les révisions qui comptent.

## 2026-12-27 : une carte Turbo par rubrique, sur l'accueil

- Demande de Daniel, approuvée sur trois photos : dans « Jouer librement », chaque rubrique a sa carte Turbo (`turboCard`), sous son titre et avant ses épreuves.
- Un appui lance la partie tout de suite, avec les derniers réglages. À la fin, retour à l'accueil (`TB.from`). Les autres épreuves ne bougent pas.

## 2026-12-27 : Turbo, chiffres 0 à 999, siècles, trente programmes

Demandes de Daniel, dessinées en photos avant le code.
- Grands titres : chaque rubrique a son cadre et sa couleur, dans Cours, sur ses pages et sur l'accueil.
- Turbo : plusieurs questions à la fois sur une même carte (pays : drapeau, capitale, superficie, population), contre la montre, dans les sept rubriques, et un grand mélange. Les entraînements séparés restent, renommés « Capitales seulement », « Dates seulement »…
- Son système de chiffres : 9 personnages pour les centaines et 100 pour 0 à 99. L'appli fabrique les scènes 101 à 999 en deux façons : A, la centaine fait l'action du petit nombre avec lui ; B, elle fait sa propre action sur lui. Il garde les deux, supprime ou réécrit. Entraînement par centaines, 0 à 99, série, tout, lents ; longues suites.
- Code des siècles : image par siècle (19ᵉ tour Eiffel, 20ᵉ gros train, 21ᵉ grande tablette, ses exemples), quatre modèles de phrase et le sien. Entraînement avec les dates de la culture, de la mythologie et de sa liste. Pour coder, 1900 va avec le 20ᵉ ; c'est dit à l'écran.
- Trente programmes mélangés (3 mois, 6 mois, 1 an). Ajouter ou retirer un cours recalcule le rythme et garde la date de fin. Reprise après une pause : révisions d'abord, les plus oubliées en premier, dix par jour, fin reculée d'autant.
- Courbe d'oubli : estimation, 90 % au jour prévu de la révision. Ce n'est pas une mesure ; c'est dit à l'écran.
- Calendrier unique de tous les programmes suivis. Un agenda ne se met pas à jour tout seul : il faut retélécharger.
- Refus de prendre les dates de vie et de règne comme dates à coder : deux années, donc ambigu. Il reste 217 dates de culture et 15 de mythologie.
- Reste : Daniel entre ses 109 personnages, ses siècles, choisit un programme.

## 2026-12-27 : mythologie, et un moteur commun

Demande de Daniel : maîtriser toutes les notions de « La Mythologie pour les Nuls » (Blackwell et Van Heems), avec des défis de mémoire, sur trois ans, et le prouver. Un cours à part (son choix).
- 1 510 fiches, 17 domaines, 106 leçons et une leçon de méthode, écrites avec nos mots. 42 leçons sont des récits : on lit les épisodes, puis on demande « Que se passe-t-il juste après ? ».
- Trouver le nom, trouver la définition, réviser, chercher. Même règle que la culture : « sûre » après trois réussites de suite.
- Cinq défis d'une minute, aussi sur l'accueil : Dieux et héros, Grecs et Romains, Attributs, Lieux et objets, Suite de dieux.
- Tour d'un domaine, examen de cent questions, sept preuves. Trois programmes : trois ans (conseillé, une leçon chaque mardi), deux ans, un an. Calendrier.
- Couverture : `docs/couverture-mythologie.tsv`. Les 258 lignes de l'index sont toutes couvertes. Noms propres du texte : 1 428 retrouvés, 158 écartés avec leur liste (personnes, villes et pays modernes, noms secondaires). Environ 890 chaînes vues une seule fois et non reprises ne sont pas listées : débuts de phrase, lieux, longues listes de nymphes et de Troyens.
- Erreurs du livre corrigées et signalées sur la fiche : Kalki (et non Kali), Zoroastre est un prophète, Tiamat est l'eau salée et Apsû l'eau douce, Fantasia en 1940, le sanctuaire d'Ise tous les vingt ans.
- Ajout hors du livre : mythes d'Afrique (38 fiches).
- Un mythe a souvent plusieurs versions : l'appli suit celle du livre. Religions : décrites, sans avis.
- Refactoring : `culture-cours.js`, `culture-defis.js`, `culture-programme.js` deviennent `fiches-*.js`, communs aux deux livres. Le suivi de la culture générale garde exactement la même forme.
- Limites : faits relus avec le livre et des connaissances générales, pas comparés un par un à une deuxième source.
- Reste : Daniel fait le test et choisit son programme.

## 2026-12-27 : culture générale

Demande de Daniel : maîtriser toutes les notions de « La Culture générale pour les Nuls » (Braunstein et Pépin, 2e édition, 2009), avec des défis de mémoire, sur trois ans, et le prouver.
- 2 184 fiches, 13 domaines, 158 leçons et une leçon de méthode, écrites avec nos mots. Les 27 chapitres sont couverts.
- Trouver le nom, trouver la date, réviser, chercher une fiche. Une fiche est « sûre » après trois réussites de suite ; la dernière fois, un nom court s'écrit.
- Cinq défis d'une minute, aussi sur l'accueil : Qui est-ce ?, Œuvres et lieux, Dates, Notions, Frise.
- Tour d'un domaine : toutes ses fiches, une fois, avec arrêt et reprise. Examen de cent questions. Sept preuves.
- Trois programmes : trois ans (conseillé), deux ans, un an. Calendrier : une séance par leçon, et un rendez-vous répété pour les autres jours.
- Couverture : `docs/couverture-culture.tsv`. Sur 1 305 noms de l'index, 1 082 sont dans l'appli ; 223 noms secondaires sont écartés, la liste est dans le fichier.
- Dates : 553 vérifiées identiques à celles du livre. 81 écarts examinés : approximations antiques, dates de règne au lieu de la vie, ou coquilles du livre (Kipling, Oscar Wilde, Vivaldi…).
- Mise à jour depuis 2009 (choix de Daniel) : âge de l'Univers, Pluton, Union européenne, euro, prix Nobel récents, motion de censure… Signalé sur la fiche quand le livre disait autre chose.
- Ajouts hors du livre : rois et chefs d'État, figures de l'histoire africaine, lettres d'Afrique.
- Limites : les longues listes de prix Nobel sont réduites aux grands noms ; les dates absentes du livre viennent de connaissances générales, relues mais pas comparées une à une à une source ; les événements, aux noms trop longs, se demandent toujours au choix.
- `COURSES` a une cinquième famille (`g: "cg"`). `inOrder` dans un défi garde l'ordre des éléments.
- Reste : Daniel fait le test et choisit son programme.

## 2026-12-25 : pays du monde

Demande de Daniel : drapeaux, pays, capitales, superficies, populations. Maîtriser toutes les capitales, sans rien oublier, et le prouver.
- 197 pays : 193 membres de l'ONU, plus Vatican, Palestine, Kosovo, Taïwan (choix de Daniel). Afrique 54, Asie 49, Europe 45, Amérique 35, Océanie 14 (classement de l'ONU ; Chypre et le Caucase sont en Asie). 46 territoires dans des leçons à part.
- 39 leçons, une fiche et une astuce par pays, drapeaux qui se ressemblent, pièges, records.
- S'entraîner par continent : capitales, drapeaux, superficies, populations, comparer. Au début on choisit, ensuite on écrit. Une réponse est « sûre » après trois réussites de suite.
- Tour du monde : les 197 capitales écrites, chaque pays une fois, avec arrêt et reprise. Atlas avec recherche. Cinq défis d'une minute, aussi sur l'accueil. Trois programmes. Sept preuves.
- Accueil sans programme : les programmes sont rangés dans cinq volets.
- Contrôles : liste comparée à celle de l'ONU (test) ; capitales comparées à deux bases (world-countries, CIA World Factbook) ; somme des populations 8,20 milliards, comme le total mondial. Drapeaux regardés un par un.
- Changements de 2026 pris en compte : Guinée équatoriale, Ciudad de la Paz (avant : Malabo) ; Nauru devient Naoero ; drapeau du Honduras en bleu foncé ; drapeau de la Corée du Nord, nouvelles proportions. Jakarta reste la capitale de l'Indonésie.
- Sources des chiffres : Banque mondiale 2025, Insee pour les départements d'outre-mer, ministère de l'Intérieur pour Taïwan ; superficies totales, eaux intérieures comprises. Comores sans Mayotte.
- Limites : largeur exacte des bandes du nouveau drapeau nord-coréen non publiée, donc reconstituée ; statuts et capitales contestés signalés sur la fiche ; les populations changent chaque année ; une astuce est une aide de mémoire, pas une étymologie.
- Le moteur des défis de figures sert aux deux familles (`TAG_FAMILIES`).
- Reste : Daniel fait le test et choisit un programme.

## 2026-12-25 : figures de style, niveau expert

Demande de Daniel : intégrer deux livres sur les figures de style, avec des défis comme la mémorisation des images, atteindre un niveau expert et le prouver.
- 148 figures en fiches (définition, schéma, effet, astuce, exemples), 653 exemples, 113 pièges, 28 leçons en trois niveaux.
- Cinq défis d'une minute, aussi sur l'accueil : Suite de figures, Exemples et figures, Quel exemple ?, Définitions, Qui l'a écrit ?
- Reconnaître (les moins sûres d'abord), pièges, test de niveau, examen de cinquante questions, dictionnaire avec recherche.
- Six preuves. Une figure est « sûre » après trois réussites de suite, la dernière en écrivant le nom.
- Deux programmes : trois mois (conseillé), trente jours. Calendrier.
- Couverture : `docs/couverture-figures.tsv`, chaque entrée du Dictionnaire (Ricalens-Pourchot) et du Petit livre (Porée). Deux entrées écartées, avec la raison.
- Les livres ne sont pas dans le dépôt. Citations : auteurs classiques seulement ; les autres exemples sont inventés.
- Livres en désaccord : tapinose, auxèse, prolepse, prosopopée. L'appli suit le dictionnaire et le dit pour les deux premières.
- Citations du Petit livre non reprises car fautives : « L'adieu blanc des mouchoirs » (Mallarmé écrit « l'adieu suprême ») ; « Oh ! que ma quille éclate » est de Rimbaud, pas de Baudelaire.
- `COURSES` a une troisième famille (`g: "fs"`) : `frenchLessons` filtre maintenant `g === "fr"`.
- Reste : Daniel fait le test et choisit un programme ; un enseignant peut relire les exemples.

## 2026-12-25 : programme de français complet et visible

Demande de Daniel : « le programme en français complet ».
- Accueil sans programme : les quatre programmes de français se choisissent directement, à côté de ceux de mémoire. Avec un autre programme en cours : bouton « Ajouter le français ».
- Page Programme de français : section « Tout le programme », les 151 leçons par étape de quatre semaines, avec la date de chacune ; une leçon s'ouvre au toucher. Les leçons acquises vont dans « Déjà fait ».
- Les séances prévues, donc le calendrier, annoncent aussi la grande dictée et la séance intense.
- Tests complétés, pas de nouveau test.
- Reste : Daniel choisit son programme et fait le test de niveau.

## 2026-12-25 : français, niveau expert et preuve

Demande de Daniel : faire partie des 5 % les plus forts en français, utiliser ses sources, prouver que l'objectif est atteint.
- 61 leçons de plus : 151 au total (51 orthographe, 47 grammaire, 33 conjugaison, 20 vocabulaire et style). Les nouvelles sont dans `cours-francais-avance.js`.
- Exercices experts : chasse aux fautes (trouver, puis corriger), dix grandes dictées, examen de cent points en une heure.
- Page « Objectif expert » : six preuves mesurées (leçons acquises, maîtrisées, examen à 90 trois fois, dictée à 2 fautes, chasse à 14 sur 15, épreuves au niveau 7). L'appli dit clairement qu'elle ne mesure pas un rang : seul un examen extérieur le peut (Certificat Voltaire, expert à partir de 900).
- Preuve de contenu : `docs/COUVERTURE-FRANCAIS.xlsx`. 378 parties des 14 livres, 363 couvertes, 15 écartées avec la raison. 65 exercices des livres contrôlés : 13 trous trouvés, tous comblés.
- Le petit Bled, scanné de travers, a été redressé et lu. Gouvard et Laurin aussi.
- Programmes recalculés pour 151 leçons ; l'intensif passe à dix semaines.
- Limite : livres lus par ordinateur, sommaires en entier et chapitres par sondage.

## 2026-12-25 : soins à l'accueil, cours de français

Demande de Daniel : les soins infirmiers dans « Jouer librement » avec les mêmes conditions ; maîtriser orthographe, grammaire et conjugaison en un an, avec des séances intenses possibles.
- Accueil : trois familles de cartes (Mémoire, Soins infirmiers, Français), seize épreuves. Même parcours pour toutes : réglage, 3 secondes, une minute, rappel, dix niveaux. Depuis l'accueil, on revient à l'accueil.
- Français : 90 leçons (37 orthographe, 29 grammaire, 24 conjugaison), écrites avec nos mots. Réponses à choix ou à écrire, accents exigés.
- Cinq épreuves : Mots pièges, Dictée flash, Pluriels et féminins, Homophones, Verbes. Aussi : test de niveau de 30 questions, questions mêlées (les erreurs repassent d'abord), dictée à la voix, séance intense de 15, 30 ou 60 minutes.
- Quatre programmes : un an (conseillé), six mois, cent jours, intensif. Ils glissent si un jour est manqué. Calendrier `.ics`.
- Contrôles hors dépôt : 4 100 formes de conjugaison comparées au lexique Lefff (seuls écarts : « je puis », impératifs volontairement absents, « il vêt ») ; tous les mots passés au dictionnaire `dictionary-fr`.
- Sources : 14 livres donnés par Daniel (Bled, Bescherelle, Larousse, Pour les Nuls, Grammaire progressive…). Sommaires et points délicats consultés, pas lus en entier. Aucun extrait dans le dépôt.
- Reste : avis de Daniel sur la difficulté ; voix de la dictée à confirmer sur son téléphone.

## 2026-12-25 : compétition sur les cours, détails, schémas, cahier de charge

- Compétition (`soins-defis.js`) : Notions, Listes, Tableaux, Schémas, Fiche éclair. On mémorise en 1 à 5 minutes, on restitue sans correction, dix points par élément, le temps gagné compte en cas de sans-faute. Dix niveaux, records, tournoi des cinq épreuves, réponse écrite possible, une épreuve par jour dans les programmes infirmiers.
- Détails ajoutés après comparaison mot à mot avec les cours ; deux fiches de plus (numéros des dents, zones de peau des nerfs) : 91 fiches. Neuf schémas de plus (23 au total).
- Corrigé pendant l'audit JavaScript : un double appui répondait aussi à la question suivante.
- `docs/CAHIER-DE-CHARGE.xlsx` et `tools/cahier.py` : les tâches de Daniel, qui se cochent au fur et à mesure.
- Daniel veut qu'on lui demande quels skills activer au début de chaque travail.

## 2026-12-25 : diapos directement dans l'appli

Daniel ne veut pas importer de fichiers : les diapos sont maintenant dans chaque fiche, juste après l'essentiel.
- Téléphone : `coffre/` (25 Mo, chiffré AES-GCM) vient avec le site. Un lien à toucher une fois, ou un code, l'ouvre. Le code est affiché dans l'artifact, « Mes diapos ».
- Le chiffrement garde les diapos de l'enseignant illisibles pour le public. L'import de fichiers est retiré.
- « Tout garder sur ce téléphone » prend aussi les diapos.
- Reste : confirmer le lien sur le téléphone de Daniel.

## 2026-12-25 : soins infirmiers

Demande de Daniel : maîtriser six cours de l'INFAS (résumés entiers et détails), avec des exercices utiles, ses diapos et les dix programmes proposés.
- 89 fiches écrites après lecture du texte des 1 109 diapos : essentiel, détails, listes, tableaux, « qui suis-je », QCM expliqués. 14 schémas redessinés.
- Une fiche est apprise à 80 %, puis revient à 1, 7, 30, 90, 180 et 365 jours. Exercices : réciter, trous (3 niveaux), listes, tableaux, schéma muet, qui suis-je, QCM, examen blanc de 20 questions.
- Dix programmes (`NURSE_PLANS`), n° 5 « Par région du corps » conseillé. Ils glissent si un jour est manqué. Accueil : soins d'abord, puis mémoire ; le n° 10 allège la séance de mémoire. Calendrier `.ics` avec le nom des fiches.
- Diapos : Daniel les veut dans l'appli. Le site GitHub est public et les diapos sont signées par son enseignant : elles sont donc dans l'artifact privé et, sur le téléphone, importées par lui à partir de six fichiers. Rien dans le dépôt ; `tools/audit.py` bloque si elles y arrivent.
- Points du cours à vérifier avec l'enseignant : affichés dans les fiches (champ `n`), par exemple 208 os, pseudarthrose, nerf cubital, acide gastrique.
- Barre du bas cachée pendant une série ; étiquettes collées en bas de l'écran.
- Reste : les légendes des schémas sans texte n'ont été vues qu'en miniature ; avis de Daniel sur la difficulté ; import des diapos sur son téléphone à confirmer.

## 2026-12-24 : se repérer facilement

Daniel avait du mal à s'y retrouver. Constats de l'audit et corrections :
- Le smiley « Fait » s'affichait en géant et cachait les épreuves : corrigé, testé.
- Les couleurs ne voulaient rien dire : maintenant une couleur par rubrique.
- Titres trop proches du texte : trois tailles bien distinctes, bandeau de couleur, trait entre les sections.
- Accueil : deux départs concurrents ; maintenant la prochaine tâche d'abord, le programme rangé par rubrique, le jeu libre ensuite.
- Atelier et Cours en longues pages : menus, puis une page par outil et par cours.
- La touche Retour quittait la page et on arrivait au milieu de l'écran : adresses par sous-écran, retour en haut.

## 2026-12-24 : nouveau nom, Memory Training

- Nom affiché partout : titre, icône, calendrier. Même `id` de manifeste et mêmes clés : la progression reste.

## 2026-12-24 : couleurs, programmes de 3, 6 et 12 mois, calendrier

- Une couleur par tâche du jour, par rubrique de la barre du bas et par leçon.
- `PLANS` dans `programme.js` : trois durées, page `#programme` avec étapes datées. Un ancien départ sans durée vaut 3 mois.
- Dimanche léger (révisions et une leçon) : Daniel consacre ce jour à autre chose.
- Fichier `.ics` (version installée seulement, téléchargement bloqué dans l'artifact) et liens Google Agenda par étape.
- À confirmer par Daniel : l'import du fichier dans le calendrier de son téléphone.

## 2026-12-24 : installation activée

- Dépôt public, GitHub Pages actif, site vérifié dans un vrai navigateur.
- Lien d'installation ajouté dans Progrès (artifact). Le téléchargement complet réessaie seul après une coupure.

## 2026-12-24 : audit avant publication

- Corrigé : un refus d'enregistrer (mémoire pleine) était silencieux ; un message s'affiche. Une sauvegarde illisible est gardée sous `palais1-illisible`.
- Le lien d'installation donne 404 : le dépôt est encore privé (vérifié). Historique Git relu avant ouverture : aucune clé, aucun livre, aucun e-mail personnel.

## 2026-12-24 : nouveau décor, cours des autres livres, installation

- Décor inspiré de deux images de Daniel : autocollants de couleur aux contours noirs, barre du bas, thème noir. Polices dans le dépôt.
- Trois cours de plus (27 leçons) et un test de lecture sur des récits de la Bible.
- Version installable par GitHub Pages : icônes, hors connexion, bandeau de mise à jour, téléchargement complet.
- Le dépôt est privé : Pages demande de le rendre public (ou un abonnement GitHub). Ce choix revient à Daniel, il n'est pas encore fait.

## 2026-12-24 : cours

- Daniel veut lire les leçons des livres et maîtriser toute la méthode Trachtenberg.
- Rubrique Cours : 59 leçons à lire, exemples pas à pas, calcul avec ses propres nombres, questions corrigées étape par étape.
- Une leçon est acquise à 80 %, puis revient à 1, 7, 30, 90, 180 et 365 jours. Une leçon par jour dans le programme.
- L'ancien « Calcul rapide » de l'Atelier est remplacé par le cours.
- Tests : les étapes de chaque leçon calculée sont comparées au vrai résultat sur 400 tirages.

## 2026-12-24 : livres, Bible, championnat, dépôt partagé

- Sept livres analysés (`docs/LIVRES.md`).
- Longue durée : Bible Louis Segond 1910 entière, textes personnels, 1 000 décimales de π, révisions espacées, contrôle au mot près.
- Championnat : huit épreuves en format cinq minutes, barème de l'International Association of Memory.
- Atelier : personnages et actions, cartes reliées à la table, concentration, calcul rapide.
- Programme de 12 semaines avec tâches du jour qui se cochent toutes seules.
- Progression transférable d'un compte à l'autre.
- Corrigé : taille des groupes de chiffres (seulement 4 ou 6 proposés) ; fusion entre appareils quand une horloge retarde.
- Dépôt : `CLAUDE.md`, `tools/audit.py`, `tests/tester.py`, skills du projet.

## 2026-12-24 : plus de photos

- 1 440 photos d'objets et 384 visages, tirage « le moins vu d'abord ».

## 2026-12-24 : première version

- Six épreuves dans l'esprit de Memory League, duels, palais, table 00–99, vraies photos.
