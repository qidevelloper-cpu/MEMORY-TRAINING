/* Réserves des épreuves de français, écrites pour l'appli : mots pièges, phrases à dicter, paires, phrases à trou. */
const MOTS_PIEGES = `
abîme aborigène abréviation accalmie accommoder accueil acolyte acompte acquiescer acquitter adhérent aéroport agglomération aggraver
agrafe agresser alléger allocation alourdir amarre ambiguïté amonceler anachronisme annihiler annuler apaiser apercevoir apogée apostrophe
apparemment appartement appât apprentissage aquarelle arachide archétype ascenseur assujettir asthme asymétrie athlète atmosphère attraper
atterrir auxiliaire bagarre baladeur barricade basilic bénévole biscuit boursouflure brouhaha bruyamment caoutchouc carrefour carrousel
catarrhe cauchemar cercueil charlatan chrysanthème circoncis clandestin clignotant coïncidence collègue colloque comparaison concurrence
condoléances confidentiel connexion connivence consonne corollaire correspondance corridor courrier crescendo cueillette cyclone
débarrasser décennie déchiffrer dégingandé délai démarrage dépotoir développement diarrhée dictionnaire différend dilemme dilettante diphtérie
discernement dissonance dissymétrie dithyrambe dysenterie ecchymose échappatoire échantillon éclair écueil effervescence efficacité électricité
embarrasser embonpoint emmitoufler emphase encombrement engrais enthousiasme envergure environnement épitaphe équivoque essoufflé étiquette
étymologie évanouissement exagérer exaucer excellent exceptionnel exécrable exigence exorbitant expérience extravagant exubérant fainéant
fascicule fauteuil filigrane flegme fréquemment fuchsia gaufre girafe grammaire guérison guet-apens haillon hallucination handicap haricot
hébergement hélicoptère hémorragie hétérogène hippique hippopotame homogène honoraire horizon hygiène hypocrisie hypothèse imbécile immangeable
immeuble immédiatement imminent impeccable inaugurer inconvénient indemnité infarctus ingrédient inlassable innocent inoccupé inouï insolence
instantané intelligemment intéressant interpeller interrompre intrinsèque irascible irréprochable isthme jumelle kermesse kilogramme kyste
labyrinthe laryngite léthargie licenciement luxuriant lyrique magazine malgré malveillance marathon mausolée méconnaissable médiocre mésaventure
misogyne mnémotechnique moelle molécule mutuel myrtille mystérieux nauséabond néanmoins nénuphar nettoyage nourrice nuancer obnubiler
obscurcir occasionnel occurrence œsophage offense ophtalmologue opportun orchidée orgueil orthographe oscillation ouragan pallier pamplemousse
panacée pantomime paraphrase parallèle parcimonie parmi paroxysme passionnément patienter pellicule perpendiculaire persévérance persifler pharmacie
phénomène philanthrope physionomie pittoresque plaidoyer pneumonie précocement prestidigitateur privilège prodigieux professionnel prophylaxie
psychiatre puits quincaillerie quotidien rafraîchir ralentir rassasier ravitaillement réconciliation récurrent rédhibitoire réminiscence remerciement
rémunération rescapé résonance responsabilité ressusciter réticence rhinocéros rhumatisme rythme sarcasme satellite scarabée sceptique schéma
scintiller sculpture seau sécession sceau solennel sommeil somptueux soubresaut soupçon spaghetti stéthoscope strident subterfuge succinct
suffisamment supercherie superflu suspicion syllabe symétrique symptôme synthèse talentueux tentacule terrasse thérapeute thermomètre torrentiel
traditionnel tranquillité transcription trébucher trophée tyrannie ustensile vaccination vaillamment vaisselle véhémence verrouiller versatile
vicissitude vieillard violoncelle volontiers voyelle wagon xylophone yaourt zézayer zoologie`
  .trim()
  .split(/\s+/);
/* Phrases pour la dictée : chacune cache un ou deux pièges. */
const DICTEES = `
Ces enfants se sont levés tôt.
Il a mangé sans faim.
Elle s'est lavé les mains.
Quels beaux tissus vous vendez !
On n'a rien vu dehors.
Je leur ai parlé hier.
Ils ont pris leurs affaires.
C'est moi qui ai fermé la porte.
Les fleurs que tu as cueillies sentent bon.
Quoi qu'il arrive, nous resterons amis.
Elle est tout étonnée de te voir.
Les infirmières ont été félicitées.
Nous courrons plus vite que lui.
Il faut que j'aille au marché.
Tous les élèves étaient présents.
Vous faites des progrès chaque jour.
Il a plu toute la nuit.
Quant à moi, je préfère marcher.
Les travaux ont commencé hier matin.
Peut-être viendra-t-il ce soir.
Ces robes orange sont neuves.
Je vous saurais gré de me répondre.
Elles se sont souri sans se parler.
Il s'en va dès qu'il pleut.
Nous mangeons des mangues bien mûres.
Le médecin l'a examinée longuement.
Les lettres qu'elle a écrites sont arrivées.
Tu appelles ta mère tous les dimanches.
Voilà ce dont j'ai besoin.
Il y a quatre-vingts chaises dans la salle.
Bien qu'il soit fatigué, il travaille encore.
Si j'avais su, je serais venu plus tôt.
Des nuages gris couvraient les collines.
L'accueil des malades demande de la patience.
Ils jettent leurs vieux papiers à la poubelle.
La plupart des gens dorment à cette heure.
Dans la cour jouent des enfants bruyants.
Les efforts qu'il a faits ont été payants.
Prends soin de toi et couvre-toi bien.
Le rythme de la musique est entraînant.
Elle croyait que tu viendrais avec nous.
Avez-vous terminé le travail demandé ?
Il ne faut ni crier ni courir ici.
Ces deux frères se ressemblent beaucoup.
Je me rappelle ce jour comme si c'était hier.
Les volets sont fermés, mais la porte est ouverte.
Mets ton cahier où tu l'as trouvé.
Quelles que soient vos raisons, prévenez-nous.
Nous espérons que vous réussirez votre examen.
Il parle peu, mais il réfléchit davantage que toi.
Les pompiers ont éteint le feu en moins d'une heure.
Cette histoire, je l'ai entendue mille fois.
Le petit garçon tient la main de sa grand-mère.
Vous auriez dû nous prévenir avant de partir.
Les cheveux bruns de Fatou brillaient au soleil.
Des milliers d'oiseaux s'envolèrent au même instant.
Il apprend vite, car il révise un peu chaque soir.
Les blessés ont été transportés à l'hôpital le plus proche.
Je ne pense pas qu'il puisse venir avant demain midi.
Elle a rangé les verres que nous avions laissés sur la table.
Le directeur a remercié tous ceux qui l'avaient aidé.
Ni la pluie ni le vent ne les ont empêchés d'avancer.
Tu devrais lire ce livre, il est aussi drôle qu'émouvant.
Les champs s'étendaient à perte de vue sous un ciel sans nuages.
Quand nous aurons fini de manger, nous irons nous promener.
Le vieil homme racontait des histoires que nul n'oubliait.
Les pagnes bleu clair qu'elle a achetés plaisent à ses sœurs.
Après avoir longtemps hésité, elles ont enfin accepté notre invitation.
Il est parti sans dire au revoir, ce qui nous a tous surpris.
La fatigue se lisait sur les visages des voyageurs arrivés à l'aube.
Chaque fois que je relis cette lettre, j'y découvre un détail nouveau.
Les remèdes que le pharmacien a préparés doivent être pris à heures fixes.`
  .trim()
  .split("\n");
/* Une consigne courte et sa réponse : pluriels, féminins, familles. */
const PAIRES = `
pluriel de bail = baux
pluriel de corail = coraux
pluriel de vitrail = vitraux
pluriel de émail = émaux
pluriel de portail = portails
pluriel de chandail = chandails
pluriel de festival = festivals
pluriel de régal = régals
pluriel de chacal = chacals
pluriel de bal = bals
pluriel de canal = canaux
pluriel de signal = signaux
pluriel de idéal (nom) = idéaux ~ idéals
pluriel de pneu = pneus
pluriel de bleu = bleus
pluriel de landau = landaus
pluriel de cheveu = cheveux
pluriel de tuyau = tuyaux
pluriel de caillou = cailloux
pluriel de genou = genoux
pluriel de hibou = hiboux
pluriel de verrou = verrous
pluriel de cou = cous
pluriel de œil = yeux
pluriel de ciel = cieux ~ ciels
pluriel de monsieur = messieurs
pluriel de madame = mesdames
pluriel de gentilhomme = gentilshommes
pluriel de bonhomme = bonshommes
pluriel de os = os
pluriel de noix = noix
pluriel de porte-parole = porte-parole ~ porte-paroles
pluriel de chou-fleur = choux-fleurs
pluriel de rond-point = ronds-points
pluriel de arc-en-ciel = arcs-en-ciel
pluriel de après-midi = après-midi ~ après-midis
pluriel de grand-mère = grands-mères ~ grand-mères
pluriel de naval = navals
pluriel de fatal = fatals
pluriel de loyal = loyaux
pluriel de amical = amicaux
féminin de aigu = aiguë ~ aigüe
féminin de grec = grecque
féminin de turc = turque
féminin de public = publique
féminin de franc (sincère) = franche
féminin de blanc = blanche
féminin de sec = sèche
féminin de frais = fraîche ~ fraiche
féminin de favori = favorite
féminin de malin = maligne
féminin de bénin = bénigne
féminin de faux = fausse
féminin de roux = rousse
féminin de doux = douce
féminin de jaloux = jalouse
féminin de vieux = vieille
féminin de mou = molle
féminin de fou = folle
féminin de long = longue
féminin de oblong = oblongue
féminin de complet = complète
féminin de discret = discrète
féminin de coquet = coquette
féminin de sot = sotte
féminin de idiot = idiote
féminin de gentil = gentille
féminin de nul = nulle
féminin de bref = brève
féminin de naïf = naïve
féminin de épais = épaisse
féminin de gros = grosse
féminin de gris = grise
féminin de las = lasse
féminin de tiers = tierce
féminin de héros = héroïne
féminin de duc = duchesse
féminin de compagnon = compagne
féminin de loup = louve
féminin de neveu = nièce
féminin de serviteur = servante
féminin de ambassadeur = ambassadrice
féminin de vengeur = vengeresse
féminin de traître = traîtresse ~ traitresse
adverbe de prudent = prudemment
adverbe de violent = violemment
adverbe de patient = patiemment
adverbe de bruyant = bruyamment
adverbe de puissant = puissamment
adverbe de méchant = méchamment
adverbe de suffisant = suffisamment
adverbe de profond = profondément
adverbe de précis = précisément
adverbe de gentil = gentiment
adverbe de bref = brièvement
adverbe de vrai = vraiment
adverbe de assidu = assidûment ~ assidument
adverbe de sec = sèchement
adverbe de franc = franchement
nom de adhérer (action) = adhésion
nom de détruire (action) = destruction
nom de permettre = permission
nom de réfléchir = réflexion
nom de connaître = connaissance
nom de guérir = guérison
nom de trahir = trahison
nom de choisir = choix
nom de éternuer = éternuement
nom de payer = paiement ~ payement
nom de remercier = remerciement
nom de vacciner = vaccination
nom de soigner = soin
nom de sortir = sortie
nom de accueillir = accueil
participe de mourir = mort
participe de naître = né
participe de vivre = vécu
participe de offrir = offert
participe de conclure = conclu
participe de inclure = inclus
participe de résoudre = résolu
participe de devoir = dû
participe de acquérir = acquis
participe de vêtir = vêtu
participe de vaincre = vaincu
participe de coudre = cousu
participe de haïr = haï
participe de plaire = plu
participe de éteindre = éteint
contraire de légal = illégal
contraire de réel = irréel
contraire de moral = immoral
contraire de utile = inutile
contraire de nommable = innommable
contraire de honnête = malhonnête
contraire de content = mécontent
contraire de symétrique = asymétrique ~ dissymétrique
contraire de mangeable = immangeable
contraire de patient = impatient`
  .trim()
  .split("\n");
/* Phrases à trou : le mot entre accolades est à retenir, puis à réécrire. */
const TROUS = `
Elle {s'est} trompée de rue.
{C'est} une bonne nouvelle.
Il {se} lève avant le jour.
{Ces} arbres là-bas ont cent ans.
Il range {ses} propres affaires.
Personne ne {sait} la réponse.
Ils {ont} faim et soif.
{On} frappe à la porte.
{On n'}entend rien d'ici.
Mes frères {sont} partis.
Il oublie toujours {son} sac.
Je {leur} donne un conseil.
Les oiseaux nourrissent {leurs} petits.
Il {a} mal au dos.
Elle pense {à} son examen.
Dis-moi {où} tu habites.
Veux-tu du riz {ou} du pain ?
Reste {là}, j'arrive.
Ce film, il {l'a} déjà vu.
Tu {l'as} oublié chez toi.
{Quelle} heure est-il ?
Je crois {qu'elle} dort.
{Quelles} belles journées !
{Quant} à lui, il refuse.
{Quand} il pleut, je lis.
{Qu'en} dis-tu ?
{Quoique} malade, il travaille.
{Quoi que} tu dises, je t'écoute.
Lève-toi {plus tôt} demain.
Il est {plutôt} content.
Il {n'y} a plus de pain.
Il n'est {ni} grand {ni} petit.
Elle {s'y} habitue vite.
Il fait {si} chaud aujourd'hui !
Ils {s'en} vont demain.
Il part {sans} son manteau.
Il range ses clés {dans} le tiroir.
Il est {prêt} à partir.
Elle est {prête} à partir.
Nous sommes {près} du but.
Il reste {peu} de temps.
Elle {peut} venir ce soir.
Je {peux} t'aider.
Il viendra {peut-être} demain.
Il faut dormir {davantage}.
Nul n'est {censé} ignorer la loi.
C'est un homme {sensé}.
La banque prête des {fonds}.
Il touche le {fond} du puits.
Le {cours} de biologie commence.
Le match était trop {court}.
Il marche {vers} le marché.
Il boit un {verre} d'eau.
Un esprit {sain} dans un corps {sain}.
Il a perdu la {foi}.
Il est venu trois {fois}.
Le {foie} fabrique la bile.
La {voix} du chanteur est grave.
Il s'est trompé de {voie}.
Le {maire} dirige la commune.
Il ouvre un {compte} en banque.
Grand-mère raconte un {conte}.
Le {poids} du sac est de dix kilos.
Il mange des petits {pois}.
Il n'y a {point} d'issue.
Il serre le {poing}.
Le {sceau} du roi est rouge.
Il remplit un {seau} d'eau.
Une {tache} d'huile salit la nappe.
Sa {tâche} est difficile.
Ce travail est {fatigant}.
Il parle en {fatiguant} tout le monde.
Le mois {précédent} était sec.
Ils ont eu un {différend}.
Leurs avis sont {différents}.
{Ci-joint} les copies demandées.
Les pièces {ci-jointes} sont signées.
Une heure et {demie} plus tard.
Une {demi}-heure plus tard.
Des yeux {marron} et des lèvres {roses}.
Des chemises {bleu clair}.
{Tous} les jours, il court.
{Toute} la ville dort.
Elle est {tout} heureuse.
Ils ont les {mêmes} habitudes.
{Quelles que} soient tes raisons.
{Quel que} soit ton choix.
Je l'ai vu il y a {quelque} temps.
Il a {quelques} amis fidèles.
Les fruits {tels que} la mangue.
Les lettres que j'ai {écrites}.
Elles se sont {parlé} longtemps.
Elle s'est {lavé} les mains.
Elle s'est {lavée} ce matin.
Des mangues, j'en ai {mangé}.
La robe qu'elle a {fait} faire.
Ils se sont {succédé} au pouvoir.
C'est moi qui {ai} gagné.
C'est vous qui {décidez}.
La plupart {dorment} encore.
Toi et moi {partons} demain.
Je les {vois} chaque jour.
Il faut que j'{aie} du courage.
Il faut qu'il {ait} raison.
Il faut qu'elle {soit} là.
Je veux qu'il {voie} cela.
Si j'{avais} su, je serais venu.
Si tu venais, je {serais} content.
Demain, je {viendrai} te voir.
Nous {courrons} demain.
Hier, nous {criions} de joie.
Il {vainc} toujours sa peur.
Il {résout} le problème.
Il {peint} le mur en blanc.
{Va-t'en} tout de suite !
{Vas-y}, n'aie pas peur.
{Donne-le-moi}, s'il te plaît.
Où {va-t-il} si vite ?`
  .trim()
  .split("\n");
