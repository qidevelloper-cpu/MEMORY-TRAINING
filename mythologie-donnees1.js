/* Mythologie, données 1 : les mythes, la Grèce, Troie et la tragédie.
   Chapitres 1 à 8 du livre de référence, avec nos mots. Même format que culture-donnees1.js, et en plus :
     « = Titre » ouvre un récit, « - épisode » en donne les étapes dans l'ordre (cinq au moins). On demande l'épisode suivant.
   Ajouter les fiches à la fin d'une leçon : le suivi est par rang. Un récit forme une leçon à lui seul, ne pas l'allonger. */
const MYTHS_1 = String.raw`
## bases | Comprendre les mythes
# mythe | Qu'est-ce qu'un mythe ?
N mythe | récit sacré qui explique le monde, les dieux et les hommes
N légende | récit embelli à partir d'une personne ou d'un fait réels | | Le roi Arthur, par exemple.
N conte populaire | histoire inventée pour distraire ou donner une leçon | | Les frères Grimm en ont recueilli beaucoup.
N tradition orale | transmission des récits par la parole, avant l'écriture
N aède | poète grec qui chante les exploits des héros
N mythologie comparée | étude des ressemblances entre les mythes des peuples
P Georges Dumézil | savant français des trois fonctions indo-européennes : prêtre, guerrier, producteur | 1898-1986
N cosmogonie | récit de la naissance du monde
N théogonie | récit de la naissance des dieux
N eschatologie | récit de la fin du monde
N panthéon | ensemble des dieux d'un peuple
N demi-dieu | enfant d'un dieu et d'un être humain
N héros culturel | personnage qui apporte aux hommes un bienfait, comme le feu
N arnaqueur / trickster / farceur | personnage rusé qui trompe tout le monde, comme Coyote ou Loki
N oracle | réponse d'un dieu à une question, et lieu où on la reçoit
N épithète | surnom ajouté au nom d'un dieu ou d'un héros | | « Zeus l'assembleur des nuées ».
N métamorphose | changement de forme, en animal ou en plante
P Johnny Appleseed | planteur de pommiers devenu un mythe américain | 1774-1845 | De son vrai nom John Chapman.
P Br'er Rabbit | lapin malin des contes noirs du sud des États-Unis | | Publié par Joel Chandler Harris. Il a sans doute des ancêtres africains.
# sources | Les auteurs qui racontent les mythes
P Homère | poète de l'Iliade et de l'Odyssée | VIIIᵉ siècle av. J.-C.
P Hésiode | poète de la Théogonie et des Travaux et les Jours | VIIIᵉ siècle av. J.-C.
P Apollonios de Rhodes | poète des Argonautiques | IIIᵉ siècle av. J.-C.
O Bibliothèque d'Apollodore | grand résumé des mythes grecs, d'auteur incertain
P Pausanias | voyageur grec qui décrit les temples et leurs récits | IIᵉ siècle
P Pindare | poète grec des odes aux athlètes vainqueurs | 518-438 av. J.-C.
P Ovide | poète romain des Métamorphoses, exilé par Auguste | 43 av. J.-C.-17
P Virgile | poète romain de l'Énéide | 70-19 av. J.-C.
P Apulée | auteur latin de L'Âne d'or, où se trouve Psyché | IIᵉ siècle
P Snorri Sturluson | Islandais de l'Edda en prose | 1179-1241
P Livius Andronicus | ancien esclave grec qui traduit l'Odyssée en latin | IIIᵉ siècle av. J.-C.
P Dante | poète guidé aux Enfers par Virgile | 1265-1321
P Alexander Pope | Anglais qui traduit Homère en vers | 1688-1744
O Edda poétique | recueil de poèmes scandinaves anonymes
# heritage | Les mythes autour de nous
N Pléiades | amas d'étoiles, sept filles d'Atlas | | Les Polynésiens l'appellent Matariki, « petits yeux ».
N programme Apollo | vols américains vers la Lune, au nom d'un dieu grec
N programme Gemini | capsules américaines à deux places, au nom des jumeaux
P Troïlos / Troïlus | jeune prince troyen devenu un héros d'amour au Moyen Âge | | Shakespeare en fait une pièce, avec Cressida.
O Pygmalion de Shaw | pièce d'un professeur qui transforme une fleuriste | 1913 | Devenue My Fair Lady.
O L'Anneau du Nibelung | quatre opéras de Wagner tirés des mythes germaniques | 1876 | L'Or du Rhin, La Walkyrie, Siegfried, Le Crépuscule des dieux.
N talon d'Achille | point faible d'une personne forte
N boîte de Pandore | source de malheurs qu'il ne fallait pas ouvrir | | En grec, c'était une jarre.
N fil d'Ariane | moyen de se diriger dans une difficulté
N travail de Pénélope | ouvrage toujours recommencé
N rocher de Sisyphe | effort inutile et sans fin
N tonneau des Danaïdes | dépense ou tâche qui n'a pas de fin
N supplice de Tantale | avoir tout près ce que l'on ne peut pas prendre
N lit de Procuste | règle unique imposée à tous de force
N pomme de discorde | cause d'une dispute
N cheval de Troie | piège qui fait entrer l'ennemi | | Aussi un virus informatique.
N écuries d'Augias | grand désordre ou corruption à nettoyer
N de Charybde en Scylla | d'un malheur à un malheur pire
N narcissisme | amour excessif de soi-même
N panique | peur soudaine, d'après le dieu Pan
N aphrodisiaque | qui excite le désir, d'après une déesse
N le mot « odyssée » / odyssée | long voyage plein d'aventures
N le mot « dédale » / dédale | lieu compliqué où l'on se perd
N le mot « mentor » / mentor | conseiller sage, d'après l'ami d'Ulysse
N mégère | femme méchante, d'après une Érinye
## creation | La naissance du monde grec
# chaos | Du Chaos aux Titans
N Chaos | vide du commencement, avant toute chose
P Gaia / Gaïa / Gé | la Terre mère, sortie du vide initial
P Ouranos | le Ciel, fils et époux de Gaia
P Érèbe | les ténèbres souterraines
P Nyx | déesse de la Nuit
N Tartare | prison la plus profonde des Enfers
P Eurynomé | déesse qui danse sur les eaux dans le mythe pélasge | | Avec le serpent Ophion.
P Borée | vent du nord
N Hécatonchires / Cent-Bras | géants à cent bras et cinquante têtes | | Cottos, Briarée et Gygès.
N Cyclopes forgerons | trois forgerons à un œil qui font la foudre | | Brontès, Stéropès et Argès.
N Titans | six fils et six filles du Ciel et de la Terre
P Cronos | Titan à la faucille qui mange ses enfants
P Rhéa | mère de Zeus, qui trompe son mari avec une pierre
P Océan / Océanos | Titan du fleuve qui entoure le monde
P Téthys | Titanide de la mer, mère des fleuves
P Hypérion | Titan de la lumière, père du Soleil et de la Lune
P Théia | Titanide mère du Soleil, de la Lune et de l'Aurore
P Thémis | Titanide de la justice et de l'ordre
P Mnémosyne | Titanide de la mémoire, mère des Muses
P Japet | Titan père de Prométhée et d'Atlas
P Phœbé | Titanide brillante, grand-mère d'Apollon
P Coéos | Titan époux de Phœbé, père de Léto
P Crios | un des douze Titans, grand-père de Nikè
P Atlas | Titan condamné à porter le ciel
P Amalthée | chèvre qui nourrit Zeus bébé | | Sa corne devient la corne d'abondance.
N Curètes | danseurs armés qui couvrent les pleurs de Zeus bébé
P Typhon | monstre géant écrasé sous l'Etna
P Échidna | femme-serpent, mère de presque tous les monstres
N Titanomachie | guerre de dix ans entre Zeus et la génération de Cronos
N Gigantomachie | combat des dieux contre les Géants, gagné avec Héraclès
P Porphyrion | roi des Géants, foudroyé pour avoir attaqué Héra
P Métis | première épouse de Zeus, la ruse, avalée par lui
# r-zeus | Récit : la prise du pouvoir par Zeus
= La prise du pouvoir par Zeus
- La Terre et le Ciel ont des enfants : le Ciel les enferme sous terre.
- La Terre donne une faucille à Cronos, qui mutile son père.
- Du sang naissent les Géants et les Érinyes ; de l'écume naît Aphrodite.
- Cronos apprend qu'un de ses enfants le renversera : il les avale tous.
- Rhéa cache Zeus en Crète et donne une pierre à avaler.
- Devenu grand, Zeus fait vomir ses frères et sœurs à Cronos.
- Zeus libère les Cyclopes, qui lui donnent la foudre.
- Les Olympiens battent les Titans et les jettent au Tartare.
- Zeus, Poséidon et Hadès se partagent le monde.
# hommes | Prométhée, Pandore et le déluge
P Prométhée | Titan qui façonne les hommes et leur donne le feu volé
P Épiméthée | frère étourdi de Prométhée, « celui qui réfléchit après »
P Pandore | première femme, envoyée aux hommes avec une jarre de maux
N Espérance | seule chose restée au fond de la jarre
L Caucase | montagne où l'aigle mange chaque jour le foie de Prométhée
P Lycaon | roi cruel changé en loup pour avoir servi de la chair humaine à Zeus
P Deucalion | fils de Prométhée sauvé du déluge dans une arche
P Pyrrha | femme sauvée du déluge, mère d'une nouvelle humanité
L mont Parnasse | montagne où l'arche se pose après le déluge | | Aussi la montagne des Muses.
L Dodone | sanctuaire où Zeus parle par le bruit des chênes
N Hyperboréens | peuple heureux qui vit au-delà du vent du nord
N Éthiopiens d'Homère | peuple du sud chez qui les dieux aiment festoyer
N Pont-Euxin | nom grec de la mer Noire, « mer accueillante »
N âge d'or | premier temps des hommes, sans travail ni vieillesse | | Puis viennent l'argent, le bronze, les héros et le fer.
P Hellen | fils de Deucalion, ancêtre de tous les Grecs
# r-promethee | Récit : Prométhée et les hommes
= Prométhée et les hommes
- Prométhée façonne les hommes dans l'argile.
- Il trompe Zeus au partage du bœuf : les dieux ont les os et la graisse.
- Furieux, Zeus cache le feu aux hommes.
- Prométhée vole une étincelle dans le ciel et la donne aux hommes.
- Zeus l'enchaîne au Caucase, où un aigle lui mange le foie.
- Zeus envoie Pandore à Épiméthée, avec une jarre.
- Pandore ouvre la jarre : tous les maux s'échappent, sauf l'Espérance.
- Bien plus tard, Héraclès tue l'aigle et libère Prométhée.
## olympe | Les dieux de l'Olympe
# zeus-freres | Zeus, Poséidon et Hadès
P Zeus | roi des dieux, maître de la foudre
P Poséidon | dieu de la mer, des chevaux et des tremblements de terre
P Hadès | dieu des Enfers, qui possède un casque d'invisibilité
L Olympe | montagne où habitent les dieux grecs
N égide | bouclier ou cuirasse magique de Zeus et d'Athéna
N Zeus Xénios | le dieu protecteur des hôtes et des étrangers
N Zeus-Amon | le dieu grec uni au grand dieu de Thèbes, en Égypte
N trident | fourche à trois dents du dieu de la mer
P Amphitrite | reine de la mer, épouse de Poséidon
P Triton | fils de Poséidon qui souffle dans une conque
P Nérée | vieillard de la mer, père de cinquante nymphes
P Protée | dieu marin qui change de forme pour ne pas répondre
P Orion | chasseur géant devenu une constellation
P Ganymède | beau prince troyen enlevé par un aigle, échanson des dieux
N Pluton des Grecs / Ploutôn | surnom qui veut dire « le riche »
P Perséphone / Coré | fille de Déméter, reine des Enfers
P Cerbère | chien à trois têtes, gardien des Enfers
P Charon | passeur des morts, payé d'une pièce
L Styx | fleuve par lequel les dieux font leurs serments
L Léthé | fleuve de l'oubli
L Achéron | fleuve du chagrin que traversent les morts
P Minos juge des morts / Minos | un des trois juges des Enfers, ancien roi de Crète | | Avec Rhadamanthe et Éaque.
N nectar et ambroisie | boisson et nourriture qui rendent immortel
# amours-zeus | Les amours de Zeus
P Danaé | princesse visitée par une pluie d'or, mère de Persée
P Léda | reine de Sparte séduite par un cygne
P Europe | princesse enlevée en Crète par un taureau blanc
P Io | jeune femme changée en génisse et piquée par un taon
P Argos aux cent yeux | gardien tué par Hermès, dont les yeux ornent le paon
P Alcmène | mère d'Héraclès, trompée par Zeus déguisé en son mari
P Amphitryon | mari de la mère d'Héraclès
P Sémélé | princesse brûlée par l'éclat de Zeus, mère de Dionysos
P Callisto | nymphe changée en ourse, devenue la Grande Ourse
P Arcas | fils de Callisto, ancêtre des Arcadiens
P Léto | mère des jumeaux Apollon et Artémis
P Égine | nymphe enlevée par Zeus, mère d'Éaque
P Antiope de Thèbes | femme séduite par Zeus en satyre, mère d'Amphion
P Castor et Pollux / Dioscures | jumeaux fils de Léda, l'un mortel, l'autre immortel
P Sarpédon | fils de Zeus tué par Patrocle à Troie
# jeunes-dieux | Apollon, Héphaïstos, Arès, Hermès, Dionysos
P Apollon | dieu de la lumière, de la musique et des oracles
L Délos | île où naissent Apollon et sa sœur
L Delphes | sanctuaire de la Pythie, « nombril du monde »
P Pythie | prêtresse qui donne les réponses d'Apollon
P Python | serpent tué par Apollon à Delphes
P Marsyas | satyre écorché vif après un concours de musique
P Asclépios | dieu de la médecine, au bâton entouré d'un serpent
P Coronis | mère d'Asclépios, trahie par un corbeau
L Épidaure | sanctuaire de guérison au théâtre magnifique
P Arion | chanteur sauvé par un dauphin
N laurier | arbre sacré d'Apollon, depuis la fuite de Daphné
P Héphaïstos | dieu boiteux du feu et de la forge
P Arès | dieu de la guerre brutale
N Phobos et Deimos | Terreur et Effroi, fils du dieu de la guerre | | Noms des deux lunes de Mars.
L Aréopage | colline d'Athènes où l'on juge les meurtres
P Hermès | messager aux sandales ailées, dieu des voleurs et des marchands
N caducée | baguette aux deux serpents d'Hermès
N Hermès psychopompe | le dieu qui conduit les âmes des morts
P Pan | dieu aux pieds de bouc, joueur de flûte en Arcadie
P Dionysos | dieu du vin, de la fête et du théâtre
N Ménades / Bacchantes | femmes en délire qui suivent Dionysos
N Satyres | compagnons de Dionysos, mi-hommes, mi-boucs
P Silène | vieux compagnon ivre de Dionysos, monté sur un âne
P Penthée | roi de Thèbes déchiré par sa mère en transe
P Lycurgue de Thrace | roi puni pour avoir chassé Dionysos
N thyrse | bâton entouré de lierre des fidèles de Dionysos
# deesses | Les grandes déesses
P Héra | reine des dieux, protectrice du mariage, jalouse
P Ixion | roi attaché à une roue de feu pour avoir désiré Héra
P Hébé | déesse de la jeunesse, qui sert à boire aux dieux
P Ilithye | déesse des accouchements
P Aphrodite | déesse de l'amour, née de l'écume
L Cythère | île où aborde Aphrodite à sa naissance | | Puis elle va à Chypre.
P Éros | enfant ailé aux flèches d'amour
P Adonis | beau jeune homme tué par un sanglier, pleuré par Aphrodite
P Déméter | déesse du blé et des moissons
L Éleusis | ville des mystères de Déméter
P Triptolème | jeune homme qui enseigne le blé aux hommes
P Athéna | déesse de la sagesse, née casquée du crâne de Zeus
N Parthénos | surnom d'Athéna qui veut dire « vierge » | | D'où le Parthénon.
N chouette | oiseau d'Athéna
N olivier | arbre offert par Athéna à la ville d'Athènes
P Érichthonios | roi d'Athènes né de la terre, élevé par Athéna
P Nikè | déesse ailée de la victoire
P Artémis | déesse de la chasse et de la lune, sœur d'Apollon
P Actéon | chasseur changé en cerf et dévoré par ses chiens
P Niobé | mère trop fière dont les quatorze enfants sont tués
P Hestia | déesse du foyer, la plus discrète
P Séléné | déesse de la Lune
P Hélios | dieu du Soleil, sur son char
P Éos | déesse de l'aurore aux doigts de rose
P Tithon | mari de l'Aurore, immortel mais toujours plus vieux
P Phaéton | fils du Soleil qui perd le contrôle du char
P Hécate | déesse des carrefours et de la magie
P Éris | déesse de la discorde, qui lance une pomme d'or
P Iris | messagère des dieux, l'arc-en-ciel
P Tyché | déesse de la chance
P Némésis | déesse de la juste vengeance
# groupes | Muses, Moires, Nymphes et Érinyes
N Muses | neuf filles de Zeus et de la Mémoire
L Hélicon | montagne des Muses, en Béotie
P Calliope | muse de la poésie épique
P Clio | muse de l'histoire
P Érato | muse de la poésie d'amour
P Euterpe | muse de la musique et de la flûte
P Melpomène | muse de la tragédie
P Polymnie | muse des hymnes et de la pantomime
P Terpsichore | muse de la danse
P Thalie | muse de la comédie
P Uranie | muse de l'astronomie
P Thamyris | chanteur rendu aveugle pour avoir défié les Muses
N Piérides | neuf sœurs changées en pies après un défi aux Muses
N Charites | trois déesses de la grâce : Aglaé, Euphrosyne, Thalie
N Moires | trois déesses du destin
P Clotho | celle qui file la vie
P Lachésis | celle qui mesure le fil de la vie
P Atropos | celle qui coupe le fil de la vie
N Nymphes | jeunes déesses de la nature
N Néréides | nymphes de la mer, cinquante sœurs
N Océanides | nymphes filles d'Océan, trois mille sœurs
N Naïades | nymphes des sources et des rivières
N Dryades | nymphes des arbres, surtout des chênes
N Hamadryades | nymphes qui meurent avec leur arbre
N Oréades | nymphes des montagnes
N Méliades | nymphes des frênes, nées du sang d'Ouranos
P Érysichton | homme condamné à la faim pour avoir coupé un arbre sacré
P Écho | nymphe qui ne répète que les derniers mots
P Narcisse | jeune homme amoureux de son reflet
N Érinyes / Euménides | déesses de la vengeance à la chevelure de serpents
P Alecto | l'Implacable, une des trois Érinyes
P Tisiphone | la Vengeresse, une des trois Érinyes
N Harpies | femmes-oiseaux qui volent et salissent la nourriture
# r-persephone | Récit : l'enlèvement de Perséphone
= L'enlèvement de Perséphone
- Perséphone cueille des fleurs avec ses compagnes.
- La terre s'ouvre : Hadès l'enlève sur son char.
- Déméter cherche sa fille partout et arrête de faire pousser le blé.
- Les hommes ont faim et n'offrent plus rien aux dieux.
- Zeus envoie Hermès chercher la jeune fille aux Enfers.
- Mais elle a mangé des grains de grenade : elle est liée aux Enfers.
- Elle passe donc une partie de l'année en bas : c'est l'hiver.
# r-dionysos | Récit : la naissance de Dionysos
= La naissance de Dionysos
- Zeus aime Sémélé, princesse de Thèbes.
- Héra, déguisée en vieille femme, sème le doute dans son esprit.
- Sémélé demande à Zeus de se montrer dans toute sa gloire.
- L'éclat du dieu la brûle vive.
- Zeus sauve l'enfant et le coud dans sa cuisse.
- L'enfant naît une seconde fois.
- Adulte, il parcourt le monde et enseigne la vigne.
## heros | Les héros grecs
# persee | Persée et Bellérophon
P Persée | héros qui coupe la tête de Méduse
P Acrisios | roi d'Argos tué par un disque, comme l'oracle l'avait dit
P Polydectès | roi qui réclame la tête de Méduse pour écarter un fils gênant
P Dictys | pêcheur qui recueille Danaé et son bébé
P Méduse | seule Gorgone mortelle, au regard qui change en pierre
N Gorgones | trois sœurs aux cheveux de serpents : Sthéno, Euryale et Méduse
N Grées | trois vieilles qui partagent un œil et une dent
P Andromède | princesse enchaînée à un rocher pour un monstre marin
P Cassiopée | reine punie pour s'être vantée d'être trop belle
P Céphée | roi d'Éthiopie qui enchaîne sa fille
P Phinée le fiancé / Phinée | rival changé en pierre à la noce d'Andromède
P Pégase | cheval ailé né du sang de Méduse
P Chrysaor | géant à l'épée d'or, frère du cheval ailé
P Bellérophon | héros qui dompte Pégase et tue la Chimère
P Chimère | monstre lion, chèvre et serpent, qui crache du feu
L Hippocrène | source ouverte d'un coup de sabot sur l'Hélicon
# r-persee | Récit : Persée et Méduse
= Persée et Méduse
- Un oracle annonce au roi Acrisios que son petit-fils le tuera.
- Il enferme sa fille Danaé, mais Zeus vient en pluie d'or.
- La mère et le bébé sont jetés à la mer dans un coffre.
- Polydectès envoie le jeune héros chercher la tête de Méduse.
- Il vole l'œil des Grées pour connaître le chemin.
- Grâce au bouclier-miroir, il coupe la tête de Méduse.
- Sur le retour, il sauve Andromède et l'épouse.
- Il change Polydectès en pierre.
- Aux jeux de Larissa, son disque tue Acrisios par accident.
# heracles | Héraclès et ses travaux
P Héraclès | le plus fort des héros, fils de Zeus, à la peau de lion
P Iphiclès | frère jumeau mortel d'Héraclès
P Eurysthée | roi de Mycènes qui impose les douze travaux
P Mégara | première femme d'Héraclès
P Iolaos | neveu qui brûle les têtes de l'Hydre
P Lion de Némée | premier travail : une peau que rien ne perce
P Hydre de Lerne | deuxième travail : des têtes qui repoussent
P Biche de Cérynie | troisième travail : cornes d'or, à prendre vivante
P Sanglier d'Érymanthe | quatrième travail : bête prise dans la neige
P Augias | roi dont les étables ne sont jamais nettoyées
P Oiseaux de Stymphale | sixième travail : plumes d'airain, chassés au bruit
P Taureau de Crète | septième travail : le père du Minotaure
P Diomède de Thrace | roi qui nourrit ses juments de chair humaine
P reine Hippolyté / Hippolyté | reine des Amazones à la ceinture demandée
P Géryon | géant à trois corps, propriétaire de bœufs
N Hespérides | nymphes qui gardent les pommes d'or
P Ladon | dragon du jardin aux pommes d'or
L colonnes d'Hercule | rochers du détroit de Gibraltar
P Antée | géant qui reprend sa force en touchant la terre
P Omphale | reine de Lydie qui habille Héraclès en femme
P Déjanire | seconde épouse, qui offre la tunique empoisonnée
P Nessos | centaure passeur dont le sang est un poison
P Iole | princesse aimée d'Héraclès, cause de jalousie
L mont Œta | montagne du bûcher d'Héraclès
N Centaures | êtres mi-hommes, mi-chevaux
P Chiron | centaure sage, maître d'Achille et d'Asclépios
P Pholos | bon centaure tué par une flèche empoisonnée
C Combien de travaux Héraclès accomplit-il ? | douze | sept ; neuf ; dix
C Quel est le dernier travail d'Héraclès ? | ramener Cerbère | tuer l'Hydre ; nettoyer les écuries ; prendre la ceinture
# r-travaux | Récit : les douze travaux dans l'ordre
= Les douze travaux, dans l'ordre courant
- Étrangler le lion de Némée.
- Tuer l'Hydre de Lerne.
- Capturer la biche de Cérynie.
- Prendre vivant le sanglier d'Érymanthe.
- Nettoyer les écuries d'Augias.
- Chasser les oiseaux du lac Stymphale.
- Dompter le taureau de Crète.
- Ramener les juments de Diomède.
- Obtenir la ceinture d'Hippolyté.
- Voler les bœufs de Géryon.
- Cueillir les pommes d'or des Hespérides.
- Remonter Cerbère des Enfers.
# r-heracles | Récit : la vie d'Héraclès
= La vie d'Héraclès
- Zeus prend l'apparence d'Amphitryon pour séduire Alcmène.
- Dans son berceau, le bébé étrangle deux serpents envoyés par Héra.
- Rendu fou par Héra, il tue ses propres enfants.
- La Pythie l'envoie servir le roi Eurysthée.
- Il accomplit les douze travaux.
- Il épouse Déjanire et tue le centaure Nessos.
- Jalouse, Déjanire lui donne la tunique empoisonnée.
- Il brûle sur un bûcher et devient un dieu.
# thesee | Thésée, Minos et Dédale
P Thésée | héros d'Athènes, vainqueur du Minotaure
P Égée | roi d'Athènes qui se jette dans la mer
P Æthra / Aethra | mère de Thésée, princesse de Trézène
L Trézène | ville où Thésée soulève un rocher pour prendre l'épée
P Sinis | brigand qui attache les voyageurs à deux pins
P Sciron | brigand qui pousse du haut de la falaise ceux qui lui lavent les pieds
P Procuste / Procruste | brigand qui étire ou coupe ses victimes
P Laie de Crommyon | bête féroce tuée par le héros d'Athènes en chemin
P Minos | roi de Crète qui exige des jeunes gens d'Athènes
P Pasiphaé | reine de Crète amoureuse d'un taureau
P Minotaure | homme à tête de taureau, enfermé en Crète
L Labyrinthe | bâtiment aux couloirs sans fin
P Dédale | architecte qui fabrique des ailes de cire
P Icare | fils qui vole trop près du soleil
P Ariane | princesse crétoise qui donne une pelote de fil
L Naxos | île où Ariane est abandonnée
N Amazones | peuple de femmes guerrières
P Antiope l'Amazone / Antiope | femme guerrière enlevée par Thésée
P Phèdre | femme de Thésée amoureuse de son beau-fils
P Hippolyte | fils de Thésée tué par ses chevaux
P Pirithoos | ami de Thésée, resté aux Enfers
N Lapithes | peuple attaqué par les Centaures à une noce
P Ménesthée | homme qui prend le trône d'Athènes en l'absence du héros
P Lycomède | roi de Scyros qui pousse Thésée d'une falaise
# r-thesee | Récit : Thésée et le Minotaure
= Thésée et le Minotaure
- Thésée soulève le rocher et trouve l'épée de son père.
- Sur la route d'Athènes, il tue tous les brigands.
- Médée veut l'empoisonner, mais Égée reconnaît l'épée.
- Il part pour la Crète avec les jeunes gens à sacrifier.
- Ariane lui donne une pelote de fil.
- Il tue le Minotaure et ressort en suivant le fil.
- Il abandonne Ariane sur l'île de Naxos.
- Il oublie de hisser la voile blanche.
- Égée croit son fils mort et se jette dans la mer.
# jason | Jason et les Argonautes
P Jason | chef des marins partis chercher la Toison d'or
N Toison d'or | peau d'un bélier volant, gardée par un dragon
P Phrixos | garçon sauvé du sacrifice par un bélier volant
P Hellé | sœur tombée dans la mer qui porte son nom
L Hellespont | nom ancien du détroit des Dardanelles
P Pélias | oncle usurpateur qui envoie Jason au loin
L Colchide | royaume de la Toison d'or, au bord de la mer Noire
P Aiétès | roi de Colchide, père de Médée
N Argonautes | cinquante héros embarqués ensemble
N Argo | navire construit avec l'aide d'Athéna
N Symplégades | rochers qui s'entrechoquent et broient les bateaux
P Phinée le devin / Phinée | aveugle tourmenté par les Harpies
P Hylas | beau garçon attiré dans l'eau par les nymphes
P Calaïs et Zétès | fils ailés du vent du nord
P Médée | magicienne qui aide Jason, puis tue leurs enfants
P Absyrtos | frère de Médée, découpé pendant la fuite
P Circé | magicienne qui change les hommes en porcs, tante de Médée
P Talos | géant de bronze qui garde la Crète
P Glaucé / Créuse de Corinthe | princesse brûlée par une robe empoisonnée
P Atalante | chasseresse battue à la course par des pommes d'or
P Méléagre | héros dont la vie dépend d'un morceau de bois
P Sanglier de Calydon | bête envoyée par Artémis et chassée par tous les héros
# r-jason | Récit : la Toison d'or
= La Toison d'or
- Pélias a volé le trône : il envoie Jason chercher la Toison.
- Les héros embarquent sur l'Argo.
- Ils délivrent le devin Phinée des Harpies.
- Une colombe leur montre comment passer les rochers mouvants.
- En Colchide, Médée tombe amoureuse de Jason.
- Jason attelle des taureaux de feu et bat les guerriers nés de la terre.
- Médée endort le dragon : ils prennent la Toison.
- Elle tue son frère pour ralentir la poursuite.
- À Corinthe, Jason la quitte pour une autre.
- Médée tue leurs enfants et s'enfuit sur un char de dragons.
## troie | Troie et le retour d'Ulysse
# avant-troie | Avant la guerre
L Troie / Ilion | ville d'Asie Mineure assiégée dix ans
O Iliade | poème de la colère d'Achille
O Odyssée | poème du retour d'Ulysse
N hexamètre | vers à six mesures de la poésie épique
P Pélée | roi mortel, père d'Achille
P Thétis | déesse de la mer, mère d'Achille
N jugement de Pâris | choix entre trois déesses pour une pomme d'or
C Que promet Aphrodite à Pâris ? | la plus belle femme du monde | la victoire à la guerre ; le pouvoir sur l'Asie ; la vie éternelle | Athéna offrait la gloire, Héra le pouvoir.
P Hélène | reine de Sparte, la plus belle des femmes
P Ménélas | roi de Sparte, mari trompé
P Tyndare | roi de Sparte, père de famille d'Hélène
P Œnone | première femme de Pâris, qui refuse de le soigner
L Aulis | port où la flotte grecque attend le vent
P Calchas | devin de l'armée grecque
P Iphigénie | fille d'Agamemnon sacrifiée pour avoir du vent
L Tauride | pays où Artémis emporte Iphigénie
P Laomédon | roi de Troie qui ne paie pas les dieux
P Heinrich Schliemann | Allemand qui fouille le site de Troie | 1870
L Hissarlik | colline turque où l'on a retrouvé Troie
# grecs | Le camp des Grecs
N Achéens / Danaens | nom des Grecs chez Homère
P Agamemnon | roi de Mycènes, chef de l'armée grecque
P Achille | meilleur guerrier grec, vulnérable au talon
P Patrocle | ami d'Achille, tué sous son armure
P Ulysse / Odysseus | roi d'Ithaque, le plus rusé
P Ajax fils de Télamon / Ajax / grand Ajax | géant au grand bouclier, qui se tue de honte
P Ajax fils d'Oïlée / petit Ajax | Grec qui profane le temple d'Athéna
P Diomède | roi d'Argos qui blesse deux dieux
P Nestor | vieux roi de Pylos, aux longs conseils
P Phénix, maître d'Achille / Phénix | vieil homme qui a élevé Achille
P Philoctète | archer abandonné à cause d'une blessure puante
P Idoménée | roi de Crète venu à Troie
P Palamède | Grec qui démasque la folie feinte d'Ulysse
P Teucer | archer, demi-frère du grand Ajax
P Néoptolème / Pyrrhus | fils d'Achille, qui tue Priam
P Briséis | captive prise à Achille par le chef des Grecs
P Chryséis | captive réclamée par son père, prêtre d'Apollon
N Myrmidons | soldats d'Achille, « les fourmis »
P Sinon | espion grec qui fait accepter le cheval
# troyens | Le camp des Troyens
P Priam | vieux roi de Troie
P Hécube | reine de Troie, changée en chienne
P Hector | meilleur défenseur de Troie
P Andromaque | femme d'Hector
P Astyanax | bébé d'Hector jeté des remparts
P Pâris | prince qui enlève Hélène et tue Achille
P Cassandre | prophétesse que personne ne croit
P Polyxène | princesse sacrifiée sur la tombe d'Achille
P Déiphobe | prince troyen, dernier mari d'Hélène
P Hélénos | devin troyen, frère jumeau de Cassandre
P Énée | prince troyen, fils d'Aphrodite, sauvé des flammes
P Laocoon | prêtre étouffé par des serpents avec ses fils
P Penthésilée | reine des Amazones tuée par Achille
P Memnon | roi d'Éthiopie, fils de l'Aurore, tué à Troie
P Rhésos | roi thrace dont on vole les chevaux la nuit
N Palladion | statue d'Athéna qui protège Troie
P Scamandre | fleuve de Troie qui combat Achille
N portes Scées | entrée de Troie où meurt Achille
# r-iliade | Récit : l'Iliade
= L'Iliade
- Agamemnon refuse de rendre Chryséis : Apollon envoie la peste.
- Il la rend, mais prend Briséis à Achille.
- Furieux, Achille quitte le combat.
- Sans lui, les Grecs reculent jusqu'à leurs bateaux.
- Patrocle met l'armure d'Achille et repousse les Troyens.
- Hector tue Patrocle.
- Héphaïstos forge de nouvelles armes pour Achille.
- Achille tue Hector et traîne son corps derrière son char.
- Priam vient de nuit supplier Achille de lui rendre son fils.
- Les Troyens font les funérailles d'Hector.
# r-chute | Récit : la fin de Troie
= La fin de Troie
- Une flèche de Pâris touche Achille au talon.
- Ajax et Ulysse se disputent les armes du mort.
- Ajax perd, devient fou et se tue.
- Philoctète revient et tue Pâris.
- Les Grecs construisent un grand cheval de bois.
- Laocoon met en garde les Troyens, mais des serpents l'étouffent.
- Les Troyens font entrer le cheval dans la ville.
- La nuit, les soldats en sortent et ouvrent les portes.
- Troie brûle ; Énée s'enfuit avec son père sur le dos.
# odyssee | Les personnages de l'Odyssée
L Ithaque | île d'Ulysse
P Pénélope | femme fidèle qui défait la nuit son tissage
P Télémaque | fils d'Ulysse parti chercher son père
P Laërte | vieux père d'Ulysse
P Mentor | ami d'Ulysse dont Athéna prend l'apparence
P Antinoos | chef des prétendants, premier tué
P Euryclée | nourrice qui reconnaît une cicatrice
P Eumée | porcher fidèle
P Argos le chien / Argos | animal qui meurt en revoyant son maître
N Lotophages | mangeurs d'un fruit qui fait oublier le pays
P Polyphème | Cyclope rendu aveugle par « Personne »
P Éole | maître des vents, qui offre un sac
N Lestrygons | géants mangeurs d'hommes qui coulent onze navires
P Tirésias | devin aveugle consulté chez les morts
N Sirènes | chanteuses mi-femmes, mi-oiseaux
P Charybde | gouffre qui avale la mer
P Scylla | monstre à six têtes sur son rocher
P Calypso | nymphe qui garde Ulysse sept ans
P Nausicaa | princesse qui trouve Ulysse sur la plage
N Phéaciens | peuple de marins qui ramène Ulysse
P Alcinoos | roi des Phéaciens
N bœufs du Soleil | troupeau sacré mangé par les marins affamés
C Combien de temps dure l'absence d'Ulysse ? | vingt ans | sept ans ; dix ans ; trente ans | Dix ans de guerre et dix ans de voyage.
# r-odyssee | Récit : les étapes du voyage d'Ulysse
= Le voyage d'Ulysse
- Le combat contre les Cicones.
- Les Lotophages, qui font tout oublier.
- Le Cyclope Polyphème, dans sa grotte.
- Éole et le sac des vents.
- Les géants Lestrygons.
- Circé, qui change les marins en porcs.
- La visite au royaume des morts.
- Le chant des Sirènes.
- Le passage entre Charybde et Scylla.
- Les bœufs du Soleil.
- Sept ans chez Calypso.
- Les Phéaciens, qui le ramènent chez lui.
# r-retour | Récit : le retour à Ithaque
= Le retour à Ithaque
- Ulysse arrive déguisé en mendiant.
- Son vieux chien le reconnaît et meurt.
- Il se fait reconnaître de son fils.
- Sa nourrice voit sa cicatrice en lui lavant les pieds.
- Pénélope propose l'épreuve de l'arc.
- Lui seul arrive à tendre l'arc.
- Il tue tous les prétendants.
- Pénélope le met à l'épreuve avec le secret du lit.
## tragedie | La tragédie grecque
# theatre-grec | Le théâtre à Athènes
N Grandes Dionysies | fête de printemps où l'on joue les tragédies | | En l'honneur de Dionysos.
N Lénéennes | fête d'hiver du théâtre à Athènes
! une fête en l'honneur de Déméter. Elle honore en fait Dionysos.
N chœur | groupe qui chante et commente l'action
N trilogie | trois tragédies jouées ensemble
N drame satyrique | pièce drôle jouée après trois tragédies
N hybris | orgueil démesuré, puni par les dieux
N hamartia | erreur du héros tragique | | Aristote parle d'une erreur, pas d'un péché.
N catharsis | soulagement du spectateur par la peur et la pitié
N deus ex machina | dieu qui descend sur scène pour tout arranger
P Aristote | philosophe de la Poétique, premier critique de théâtre | 384-322 av. J.-C.
P Eschyle | auteur de l'Orestie et des Perses | v. 525-456 av. J.-C.
P Sophocle | auteur d'Œdipe roi et d'Antigone | v. 495-406 av. J.-C.
P Euripide | auteur de Médée et des Bacchantes | v. 480-406 av. J.-C.
P Aristophane | auteur comique des Grenouilles | v. 445-v. 385 av. J.-C.
O L'Orestie | seule trilogie grecque conservée en entier | 458 av. J.-C. | Agamemnon, Les Choéphores, Les Euménides.
O Les Bacchantes | pièce où Penthée est déchiré
# cadmos | La maison de Thèbes
P Cadmos | fondateur de Thèbes, qui cherche sa sœur Europe
P Agénor | roi de Phénicie, père d'Europe
P Harmonie | épouse de Cadmos, fille d'Arès et d'Aphrodite
N Spartes / Spartoï | guerriers nés des dents d'un dragon
P Agavé | mère qui déchire son propre fils
P Ino | sœur de Sémélé, devenue déesse marine
P Autonoé | mère d'Actéon
! Antonée.
P Laïos | roi de Thèbes tué par son fils à un carrefour
P Jocaste | reine de Thèbes, mère et femme du même homme
P Œdipe | héros aux « pieds enflés », vainqueur du Sphinx
P Sphinx de Thèbes / Sphinx | monstre qui pose une énigme
C Quel être a quatre, puis deux, puis trois pieds ? | l'homme | le lion ; le cheval ; le Sphinx | Bébé, adulte, puis vieillard avec un bâton.
P Créon | roi de Thèbes qui interdit d'enterrer Polynice
P Antigone | fille qui enterre son frère malgré la loi
P Ismène | sœur prudente d'Antigone
P Étéocle | frère qui garde le trône de Thèbes
P Polynice | frère qui attaque Thèbes
P Hémon | fiancé d'Antigone, qui se tue
N Sept contre Thèbes | chefs qui attaquent la ville aux sept portes
N Épigones | fils des Sept, qui prennent enfin Thèbes
O Œdipe à Colone | pièce de la mort du vieux roi aveugle
P Amphion | musicien dont la lyre bâtit les murs de Thèbes
# r-oedipe | Récit : Œdipe
= Œdipe
- Un oracle dit au roi Laïos que son fils le tuera.
- Le bébé est abandonné, les pieds percés.
- Le roi de Corinthe l'adopte.
- Devenu grand, il fuit Corinthe à cause d'un oracle.
- À un carrefour, il tue un vieil homme : son vrai père.
- Il résout l'énigme du Sphinx.
- Il épouse la reine Jocaste, sa mère, sans le savoir.
- La peste frappe Thèbes : il cherche le coupable.
- Il découvre la vérité : Jocaste se pend et il se crève les yeux.
- Il part en exil, guidé par Antigone.
# atrides | Les Atrides, famille maudite
P Tantale | roi qui sert son fils à manger aux dieux
P Pélops | fils ressuscité par les dieux, avec une épaule d'ivoire
P Hippodamie | princesse gagnée dans une course de chars
P Œnomaos | roi qui défie à la course les prétendants de sa fille
P Myrtilos | cocher traître qui maudit la famille
P Chrysippe | fils illégitime tué par ses demi-frères
P Atrée | roi qui sert à son frère ses propres enfants
P Thyeste | frère qui mange ses enfants sans le savoir
P Aéropé | femme infidèle d'Atrée
P Pélopia | mère d'Égisthe
P Égisthe | amant de Clytemnestre
P Clytemnestre | reine qui tue son mari dans son bain
P Électre | fille qui pousse son frère à venger leur père
P Oreste | fils qui tue sa mère
P Pylade | ami fidèle d'Oreste
P Hermione | fille d'Hélène, épouse d'Oreste
O Les Euménides | pièce où Oreste est jugé et acquitté
# r-atrides | Récit : la malédiction des Atrides
= La malédiction des Atrides
- Tantale sert son fils Pélops aux dieux.
- Pélops ressuscité gagne Hippodamie en trichant, puis tue le cocher.
- Atrée fait manger à Thyeste ses propres enfants.
- Agamemnon, fils d'Atrée, sacrifie sa fille Iphigénie.
- À son retour de Troie, Clytemnestre et Égisthe le tuent.
- Oreste venge son père et tue sa mère.
- Les Érinyes le poursuivent.
- Athéna crée un tribunal, qui l'acquitte.
`;
