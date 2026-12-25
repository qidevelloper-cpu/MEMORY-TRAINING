/* Cours d'orthographe, écrits avec nos mots et nos exemples. Écriture expliquée en tête de francais-outils.js. */
const ORTHOGRAPHE = [
  lecon(
    "accents",
    "Les accents",
    `
- *é* se dit bouche presque fermée : *été*, *blé*. *è* et *ê* se disent bouche ouverte : *mère*, *fête*.
- Jamais d'accent sur un e suivi d'une *consonne double* : *effet*, *terre*, *elle*, *guerre*.
- Jamais d'accent sur un e suivi d'un *x* : *examen*, *exercice*.
- Pas d'accent si une consonne termine la syllabe : *es-poir*, *per-dre*, *res-ter*.
- L'accent circonflexe rappelle souvent un *s* disparu : *forêt* et forestier, *hôpital* et hospitalier.
- Il sépare aussi des mots : *du* et *dû*, *sur* et *sûr*, *mur* et *mûr*.
> Cherche un mot de la famille avec un s : *fenêtre* et défenestrer, *bête* et bestial.`,
    `
Quel mot est bien écrit ? || exercice | éxercice | èxercice ## Jamais d'accent devant un x.
Quel mot est bien écrit ? || effacer | éffacer | èffacer ## Jamais d'accent devant une consonne double.
Quel mot est bien écrit ? || événement | evenement | évennement
Pourquoi « hôpital » a-t-il un accent circonflexe ? || Il remplace un s disparu | Il allonge le mot | Il marque un pluriel
Écris le mot : un ensemble d'arbres, de la famille de « forestier » >> forêt
Écris le mot : le contraire de « vert » pour un fruit bon à manger >> mûr
Écris le mot : certain, qui ne doute pas (masculin) >> sûr
Quel mot est bien écrit ? || collège | collége | collêge
Quel mot est bien écrit ? || dessert | déssert | dèssert ## Consonne double : pas d'accent.
« J'ai … partir plus tôt. » >> dû ## Participe passé de devoir : dû, mais due, dus, dues.`,
  ),
  lecon(
    "cedille",
    "La cédille et le tréma",
    `
- *c* se dit « s » devant e, i, y : *cela*, *cinq*. La cédille est inutile là.
- *ç* garde le son « s » devant *a, o, u* : *façade*, *leçon*, *reçu*.
- Le *tréma* se met sur la seconde voyelle : il dit de la prononcer à part. *naïf*, *Noël*, *maïs*.
- Au féminin, *aigu* devient *aiguë* et *ambigu* devient *ambiguë* : sans tréma, le u ne s'entendrait pas.
- Pas de tréma si un accent suffit : *poésie*, *goéland*.
> Cédille devant A, O, U : pense à « *ça* », « *leçon* », « *déçu* ».`,
    `
Quel mot est bien écrit ? || nous commençons | nous commencons | nous commensons
Quel mot est bien écrit ? || merci | merçi | mersi
Quel mot est bien écrit ? || leçon | lecon | lesson
Écris le participe passé de « recevoir » >> reçu
Écris le mot : l'épi jaune que l'on grille >> maïs
Féminin de « aigu » >> aiguë ~ aigüe
Quel mot est bien écrit ? || poésie | poësie | pohésie
Écris le féminin de « naïf » >> naïve
Où met-on une cédille ? || Devant a, o, u | Devant e, i, y | Devant toutes les voyelles
Quel mot est bien écrit ? || concevoir | conçevoir | consevoir`,
  ),
  lecon(
    "mbp",
    "M devant m, b, p",
    `
- Devant *m, b, p*, on écrit *m* et pas n : *emmener*, *ombre*, *compter*, *impossible*.
- Exceptions : *bonbon*, *bonbonnière*, *embonpoint*, *néanmoins*.
- Les verbes en -enir gardent leur n : *nous vînmes*, *nous tînmes*.
> Dans « bonbon », deux fois « bon » : chaque morceau garde son n.`,
    `
Quel mot est bien écrit ? || embonpoint | embompoint | enbonpoint
Quel mot est bien écrit ? || néanmoins | néammoins | néenmoins
Quel mot est bien écrit ? || emmener | enmener | emener
Écris le mot : un sucre d'enfant, « bon » deux fois >> bonbon
Contraire de « possible » >> impossible
Contraire de « mangeable » >> immangeable
Quel mot est bien écrit ? || champion | chanpion | champoin
Quel mot est bien écrit ? || triomphe | trionphe | triomfe
Quel mot est bien écrit ? || nous vînmes | nous vîmmes | nous vimmes`,
  ),
  lecon(
    "sons_s",
    "Le son « s » : s, ss, c, ç, sc, t",
    `
- Entre deux voyelles, *s* se dit « z » : *rose*. Pour garder « s », on double : *rosse*, *poisson*.
- Après une consonne, un seul s suffit : *penser*, *bourse*, *absent*.
- *sc* : *science*, *scie*, *piscine*, *adolescent*, *discipline*, *conscience*, *susciter*.
- *t* se dit « s » dans *-tion*, *-tie* et *-tieux* : *attention*, *démocratie*, *minutieux*.
- Mots composés avec un préfixe : le s reste simple. *parasol*, *vraisemblable*, *antiseptique*.
> Deux voyelles autour, deux s dedans : *dessert* se mange, *désert* est vide.`,
    `
Quel mot est bien écrit ? || adolescent | adolessent | adolecent
Quel mot est bien écrit ? || susciter | suciter | sussiter
Quel mot est bien écrit ? || conscience | consience | conçience
Quel mot est bien écrit ? || parasol | parassol | paraçol
Quel mot est bien écrit ? || aristocratie | aristocrassie | aristocracie
Écris le mot : le bassin où l'on nage >> piscine
Écris le mot : étendue de sable sans eau >> désert
Écris le mot : le plat sucré de la fin du repas >> dessert
Quel mot est bien écrit ? || acquiescer | acquiesser | acquiécer
Quel mot est bien écrit ? || versatile | verssatile | verçatile ## Après une consonne, un seul s.`,
  ),
  lecon(
    "sons_g",
    "Les sons « g » et « j »",
    `
- *g* se dit « j » devant e, i, y : *girafe*, *gymnase*.
- Pour garder « j » devant a, o : *ge*. *pigeon*, *mangeable*, *nous nageons*, *orangeade*.
- Pour garder « g » dur devant e, i : *gu*. *guerre*, *guitare*, *longueur*.
- Les verbes en *-guer* gardent le u partout : *nous naviguons*, *en naviguant*.
- Mais le nom ou l'adjectif le perd souvent : *navigant*, *fatigant*, *intrigant*.
> Verbe : le u reste (*en fatiguant tout le monde*). Adjectif : il part (*un travail fatigant*).`,
    `
Quel mot est bien écrit ? || nous naviguons | nous navigons | nous navigeons
« Ce trajet est … » || fatigant | fatiguant | fatigeant ## Adjectif : sans u.
« Il parle fort, … tout le monde. » || fatiguant | fatigant | fatigeant ## Participe présent : le u reste.
Écris le mot : l'oiseau gris des places de ville >> pigeon
Écris « nager » au présent, avec nous >> nous nageons ~ nageons
Quel mot est bien écrit ? || bourgeois | bourgois | bourjois
Quel mot est bien écrit ? || gageure | gajure | gajeure ## On le prononce « gajure », mais on écrit gageure.
Quel mot est bien écrit ? || vigueur | vigeur | viguère
Quel mot est bien écrit ? || exigence | exigeance | exijence
Quel mot est bien écrit ? || vengeance | vengance | venjeance`,
  ),
  lecon(
    "sons_k",
    "Le son « k » : c, qu, k, ch, cc",
    `
- *c* devant a, o, u : *cadeau*. *qu* devant e, i : *paquet*, *liquide*.
- Les verbes en *-quer* gardent qu : *nous expliquons*, *il fabriqua*.
- Mais les noms changent : *fabrication*, *explication*, *éducation*, *communication*.
- *ch* dans des mots venus du grec : *orchestre*, *chronomètre*, *psychologie*, *écho*, *chorale*.
- *k* dans des mots étrangers : *kilo*, *kiosque*, *ticket*.
- *cqu* dans *acquérir*, *acquitter*, *acquiescer*.
> *provocant* (adjectif) mais *provoquant* (verbe). *vacant* mais *vaquant*.`,
    `
Quel mot est bien écrit ? || orchestre | orquestre | orkestre
Quel mot est bien écrit ? || acquérir | aquérir | acquerrir
Quel mot est bien écrit ? || chronomètre | cronomètre | chronnomètre
« Elle porte une tenue … » || provocante | provoquante | provoccante ## Adjectif : c.
« Il a crié, … la panique. » || provoquant | provocant | provoqant ## Participe présent : qu.
Nom formé sur « fabriquer » >> fabrication
Nom formé sur « éduquer » >> éducation
Quel mot est bien écrit ? || ecchymose | échymose | écchymose
Quel mot est bien écrit ? || kiosque | quiosque | kioske
« Le poste est …, personne ne l'occupe. » || vacant | vaquant | vaccant`,
  ),
  lecon(
    "doubles1",
    "Consonnes doubles au début",
    `
- *ac-* double presque toujours le c : *accord*, *accuser*. Sauf *acajou*, *académie*, *acompte*, *acoustique*, *acacia*.
- *af-, ef-, of-* doublent le f : *affaire*, *effort*, *offrir*. Sauf *afin*, *Afrique*, *africain*.
- *ap-* double souvent : *apporter*, *appeler*, *apprendre*. Un seul p : *apercevoir*, *apaiser*, *aplatir*, *apitoyer*, *aplanir*, *apeurer*.
- *at-* double souvent : *attendre*, *attirer*. Un seul t : *atelier*, *atout*, *atroce*, *atome*.
- *ag-* garde un seul g : *agrandir*, *agresser*. Sauf *aggraver*, *agglomération*, *agglutiner*.
> On *aperçoit* avec un seul œil (un p). On *apporte* à deux mains (deux p).`,
    `
Quel mot est bien écrit ? || apercevoir | appercevoir | aperçevoir
Quel mot est bien écrit ? || aggraver | agraver | aggravver
Quel mot est bien écrit ? || agrandir | aggrandir | agrendir
Quel mot est bien écrit ? || apaiser | appaiser | appaisser
Quel mot est bien écrit ? || acompte | accompte | acomte
Quel mot est bien écrit ? || agresser | aggresser | agréser
Quel mot est bien écrit ? || accueillir | acceuillir | acueillir
Quel mot est bien écrit ? || agglomération | aglomération | agglommération
Quel mot est bien écrit ? || aplatir | applatir | applattir
Quel mot est bien écrit ? || atterrir | atterir | aterrir
Quel mot est bien écrit ? || apparaître | aparaître | apparraître`,
  ),
  lecon(
    "doubles2",
    "Préfixes et consonnes doubles",
    `
- Le préfixe *in-* devient *il-*, *im-*, *ir-* : *illégal*, *immobile*, *irréel*. On garde les deux lettres.
- Si le mot commence par n, il y a deux n : *innommable*, *innombrable*. Sinon un seul : *inutile*, *inoffensif*.
- *courir* et *mourir* : un seul r à l'infinitif, deux au futur (*je courrai*, *je mourrai*).
- *nourrir* et *pourrir* : toujours deux r.
- *interrompre*, *interroger*, *irriter*, *arrière*, *arrêter* : deux r. *intéresser* : un seul.
> On manque d'air en *courant* : un seul r. On se *nourrit* plusieurs fois par jour : deux r.`,
    `
Contraire de « légal » >> illégal
Contraire de « réel » >> irréel
Contraire de « responsable » >> irresponsable
Quel mot est bien écrit ? || innombrable | inombrable | innonbrable
Quel mot est bien écrit ? || inoubliable | innoubliable | inoubliabble
Quel mot est bien écrit ? || nourriture | nouriture | nourritture
Quel mot est bien écrit ? || interrompre | interompre | intérompre
Quel mot est bien écrit ? || intéressant | intérressant | interressant
Quel mot est bien écrit ? || inoffensif | innoffensif | inofensif
Écris « courir » au futur, avec je >> je courrai ~ courrai
Contraire de « moral » >> immoral`,
  ),
  lecon(
    "doubles3",
    "Consonnes doubles à la fin et familles rebelles",
    `
- Les verbes en *-onner* prennent deux n : *donner*, *étonner*. Sauf *téléphoner*, *ramoner*, *s'époumoner*, *détrôner*, *trôner*, *prôner*.
- Les noms en *-otte* et *-ote*, *-ette* et *-ète* s'apprennent : *carotte*, *compote*, *cachette*, *planète*.
- Certaines familles se contredisent :
Deux consonnes | Une consonne
honneur | honorable, honorer
charrette, charrue | chariot
bonhomme | bonhomie
combattant | combatif
sonner, sonnerie | sonore, consonance
donner, donneur | donation, donateur
siffler | persifler
> Orthographe classique ci-dessus. Les rectifications de 1990 acceptent *charriot*, *bonhommie*, *combattif*.`,
    `
Quel mot est bien écrit ? || honorable | honnorable | honorrable
Quel mot est bien écrit ? || honneur | honeur | onneur
Quel mot est bien écrit ? || téléphoner | téléphonner | téléfoner
Quel mot est bien écrit ? || donateur | donnateur | donatteur
Quel mot est bien écrit ? || sonnerie | sonerie | sonnerrie
Quel mot est bien écrit ? || charrette | charette | charrete
Quel mot est bien écrit ? || compote | compotte | conpote
Quel mot est bien écrit ? || planète | planette | plannète
Quel mot est bien écrit ? || sonore | sonnore | sonnorre
Quel mot est bien écrit ? || professionnel | professionel | proffessionnel
Quel mot est bien écrit ? || rationalité | rationnalité | rassionalité ## Mais rationnel, avec deux n.`,
  ),
  lecon(
    "muettes",
    "Les lettres muettes à la fin",
    `
- Cherche le *féminin* ou un mot de la *famille* : la lettre s'entend. *grand* (grande), *tapis* (tapisser), *sang* (sanguin).
- Quelques pièges sans aide : *abri* (malgré abriter), *bijou* (malgré bijoutier), *caoutchouc*, *numéro*.
- Mots singuliers en *-s* : *souris*, *brebis*, *puits*, *remords*, *velours*, *corps*, *temps*, *poids*, *fonds*.
- Mots singuliers en *-x* : *choix*, *croix*, *noix*, *perdrix*, *prix*, *voix*.
- *cauchemar* n'a pas de d, malgré *cauchemardesque*.
> *poids* prend un d : le poids *pendait* autrefois à la balance.`,
    `
Quel mot est bien écrit ? || cauchemar | cauchemard | cauchemare
Quel mot est bien écrit ? || un abri | un abrit | un abris
Quel mot est bien écrit ? || un puits | un puit | un puis
Quel mot est bien écrit ? || un remords | un remord | un remort
Quel mot est bien écrit ? || caoutchouc | caoutchou | caoutchoux
Écris le mot : ce qu'indique la balance >> poids
Écris le mot : le liquide rouge des veines >> sang
Quel mot est bien écrit ? || le velours | le velour | le veloure
Écris le mot : résultat d'une décision, de la famille de « choisir » >> choix
Quel mot est bien écrit ? || un brouillard | un brouillar | un brouillart
Quel mot est bien écrit ? || plomb | plom | plon ## Famille : plombier.`,
  ),
  lecon(
    "emuet",
    "Le e que l'on n'entend pas",
    `
- Les noms formés sur un verbe en *-ier, -yer, -uer, -ouer* gardent un e muet : *remerciement*, *paiement*, *éternuement*, *dévouement*.
- Au futur et au conditionnel aussi : *je crierai*, *il jouera*, *nous oublierons*.
- Exceptions : *châtiment*, *argument*, et l'adverbe *vraiment*.
- *gaiement*, *gaieté* gardent le e dans l'orthographe classique.
- À l'intérieur : *soierie*, *rouerie*, *dénuement*.
> Trouve le verbe : *remercier*, donc *remerci-e-ment*.`,
    `
Nom formé sur « remercier », en -ment >> remerciement
Nom formé sur « éternuer », en -ment >> éternuement
Nom formé sur « se dévouer », en -ment >> dévouement
Quel mot est bien écrit ? || argument | arguement | argumment
Quel mot est bien écrit ? || châtiment | châtiement | chatiment
Quel mot est bien écrit ? || vraiment | vraiement | vraimment
Écris « jouer » au futur, avec il >> il jouera ~ jouera
Écris « crier » au futur, avec je >> je crierai ~ crierai
Quel mot est bien écrit ? || dénuement | dénument | dénumment
Écris « remercier » au futur, avec nous >> nous remercierons ~ remercierons`,
  ),
  lecon(
    "lettre_h",
    "Le h et l'élision",
    `
- *h muet* : on fait l'élision et la liaison. *l'homme*, *l'hôpital*, *les_heures*.
- *h aspiré* : ni élision ni liaison. *le héros*, *le hasard*, *la haine*, *le haricot*, *le handicap*.
- Piège : *le héros*, mais *l'héroïne*, *l'héroïsme*.
- h caché : *rythme*, *rhume*, *thème*, *athlète*, *sympathie*, *adhérer*, *inhérent*, *exhaler*, *exhiber*.
- Pas de h : *exorbitant*, *exubérant*, *étymologie*. *hypoténuse* : un seul h, au début.
- L'élision concerne aussi *lorsque, puisque, quoique* devant il, elle, on, un, une : *lorsqu'il*, *puisqu'on*.
> *rythme* : un seul h, après le t. Épelle-le en rythme : R-Y, T-H, M-E.`,
    `
Quel mot est bien écrit ? || rythme | rhytme | rythm ## R, y, t, h, m, e.
Quel mot est bien écrit ? || exorbitant | exhorbitant | exorbittant
Quel mot est bien écrit ? || athlète | atlète | athlette
Choisis la bonne forme || le haricot | l'haricot | l'aricot
Choisis la bonne forme || le héros | l'héros | le hérot
Choisis la bonne forme || l'héroïne | la héroïne | l'héroine
Quel mot est bien écrit ? || adhérent | adérent | hadérent
Quel mot est bien écrit ? || rhume | rume | rhûme
Quel mot est bien écrit ? || hypothèse | hypotèse | ypothèse
Quel mot est bien écrit ? || catastrophe | cathastrophe | catastrofe
Quel mot est bien écrit ? || dithyrambique | dythirambique | ditirambique`,
  ),
  lecon(
    "fin_e",
    "Noms féminins en -é, -ée, -té, -tié",
    `
- Nom féminin en « é » : presque toujours *-ée*. *journée*, *arrivée*, *pensée*. Sauf *clé*, *acné*, *psyché*.
- Nom féminin en « té » ou « tié » : *-té*, *-tié* sans e. *liberté*, *beauté*, *amitié*, *moitié*.
- Mais on écrit *-tée* pour un contenu ou un participe : *assiettée*, *pelletée*, *dictée*, *jetée*, *montée*, *portée*.
- Noms masculins en *-ée* : *musée*, *lycée*, *trophée*, *pygmée*, *scarabée*, *apogée*, *caducée*, *mausolée*.
> Une qualité (*bonté*, *santé*) finit en -té. Un contenu (*une assiettée*) finit en -tée.`,
    `
Quel mot est bien écrit ? || la liberté | la libertée | la liberter
Quel mot est bien écrit ? || la dictée | la dicté | la dictér
Quel mot est bien écrit ? || un musée | un musé | un muzée
Quel mot est bien écrit ? || l'amitié | l'amitiée | l'amitier
Quel mot est bien écrit ? || un trophée | un trophé | un trofée
Écris le nom : qualité de celui qui est beau >> beauté
Écris le nom : l'action d'arriver >> arrivée
Quel mot est bien écrit ? || la montée | la monté | la montté
Quel mot est bien écrit ? || la santé | la santée | la santer
Quel mot est bien écrit ? || un scarabée | un scarabé | un scarrabée
Quel mot est bien écrit ? || la portée | la porté | la portté`,
  ),
  lecon(
    "fin_i",
    "Noms en -ie, -u, -ure, -oir, -oire",
    `
- Nom féminin en « i » : *-ie*. *vie*, *pluie*, *maladie*. Sauf *fourmi*, *souris*, *brebis*, *perdrix*, *nuit*.
- Nom féminin en « u » : *-ue*. *rue*, *avenue*. Sauf *bru*, *glu*, *tribu*, *vertu*.
- Nom féminin en « oi » : *-oie*. *joie*, *soie*. Sauf *foi*, *loi*, *fois*, *croix*, *noix*, *paroi*, *voix*.
- « oir » : masculin *-oir* (*espoir*, *couloir*), féminin *-oire* (*victoire*, *histoire*).
- Masculins en *-oire* : *laboratoire*, *territoire*, *interrogatoire*, *accessoire*, *réfectoire*.
- Masculins en *-ie* : *génie*, *incendie*, *parapluie*.
> *foi* (croyance), *fois* (une fois), *foie* (organe) : trois mots, trois fins.`,
    `
Quel mot est bien écrit ? || la fourmi | la fourmie | la fourmis
Quel mot est bien écrit ? || la tribu | la tribue | la tribut
Quel mot est bien écrit ? || un laboratoire | un laboratoir | un laborratoire
Quel mot est bien écrit ? || un incendie | un incendi | un insendie
Quel mot est bien écrit ? || la vertu | la vertue | la verttu
Écris le nom : la confiance en Dieu, la croyance >> foi
Écris le nom : l'organe qui fabrique la bile >> foie
Écris le nom : la règle votée par le Parlement >> loi
Quel mot est bien écrit ? || la paroi | la paroie | la parois
Quel mot est bien écrit ? || un couloir | un couloire | un coulloir
Écris le nom : le contraire de la défaite >> victoire`,
  ),
  lecon(
    "ail",
    "-ail, -aille, -euil, -ueil",
    `
- Masculin : *-ail, -eil, -euil*. *travail*, *réveil*, *fauteuil*.
- Féminin : *-aille, -eille, -euille*. *bataille*, *abeille*, *feuille*.
- Masculins formés sur *feuille* : *chèvrefeuille*, *millefeuille*, *portefeuille*. Mais *cerfeuil*.
- Après *c* ou *g*, le son « euil » s'écrit *ueil* : *accueil*, *recueil*, *orgueil*, *cercueil*, *écueil*.
- Verbe ou nom : *il travaille*, *un travail* ; *il réveille*, *un réveil*.
> Après c et g, le u passe devant pour garder le son dur : *cueillir*, *orgueil*.`,
    `
Quel mot est bien écrit ? || accueil | acceuil | accueuil
Quel mot est bien écrit ? || orgueil | orgeuil | orgueuil
Quel mot est bien écrit ? || portefeuille | portefeuil | portefeille
Quel mot est bien écrit ? || recueil | receuil | recueille
« Ce matin, le … a sonné trop tôt. » || réveil | réveille | rêveil
« Il … trop le soir. » (travailler) >> travaille
Quel mot est bien écrit ? || cercueil | cerceuil | cerceuille
Quel mot est bien écrit ? || écureuil | écureil | écureuille
Quel mot est bien écrit ? || la merveille | la merveil | la mervéille
Quel mot est bien écrit ? || un écueil | un éceuil | un écueille
Quel mot est bien écrit ? || un fauteuil | un fauteuille | un fauteil`,
  ),
  lecon(
    "tion",
    "-tion, -sion, -ssion, -xion",
    `
- *-tion* est la plus fréquente. Toujours après *au, o, c, p* : *précaution*, *émotion*, *action*, *option*.
- *-sion* après *l* et souvent après *r* et *n* : *expulsion*, *version*, *pension*.
- *-ssion* : verbes en -mettre et -primer, -céder, -cuter. *permission*, *impression*, *procession*, *discussion*.
- *-xion* : seulement quelques mots. *connexion*, *réflexion*, *flexion*, *annexion*, *complexion*.
- *-cion* : presque un seul mot, *suspicion*. Attention à *coercition*, avec un t.
> *réfléchir* donne *réflexion*, *fléchir* donne *flexion* : le « ch » devient x.`,
    `
Quel mot est bien écrit ? || connexion | connection | connextion
Quel mot est bien écrit ? || réflexion | réflection | reflexion
Quel mot est bien écrit ? || suspicion | suspission | suspition
Quel mot est bien écrit ? || discussion | discution | discusion
Quel mot est bien écrit ? || expulsion | expultion | expulssion
Nom formé sur « permettre » >> permission
Nom formé sur « agir » >> action
Quel mot est bien écrit ? || prétention | prétension | prétenssion
Quel mot est bien écrit ? || extension | extention | extenssion
Quel mot est bien écrit ? || émotion | émossion | émotiont
Quel mot est bien écrit ? || dimension | dimention | dimenssion`,
  ),
  lecon(
    "tiel",
    "-ciel, -tiel, -cieux, -tieux, -cien, -tien",
    `
- *-tiel* après *en* : *essentiel*, *confidentiel*. Aussi *partiel*, *potentiel*.
- *-ciel* après *i* et *an* : *officiel*, *superficiel*, *tendanciel*. Sauf *substantiel* et *interstitiel*.
- *-cieux* : regarde la famille. *audace*, *audacieux* ; *silence*, *silencieux* ; *grâce*, *gracieux*.
- *-tieux* : *ambitieux* (ambition), *prétentieux* (prétention), *minutieux*, *superstitieux*, *infectieux*.
- *-cien* pour un métier en -ique : *musicien*, *pharmacien*, *technicien*.
- *-tien* pour un habitant ou un nom en -t : *égyptien*, *martien*. *-xieux* : *anxieux*.
> *-tion* dans la famille ? Alors *-tieux* : *ambition*, *ambitieux*.`,
    `
Adjectif formé sur « ambition » (masculin) >> ambitieux
Adjectif formé sur « silence » (masculin) >> silencieux
Adjectif formé sur « audace » (masculin) >> audacieux
Quel mot est bien écrit ? || essentiel | essenciel | éssentiel
Quel mot est bien écrit ? || superficiel | superfitiel | superficièl
Quel mot est bien écrit ? || substantiel | substanciel | substentiel
Quel mot est bien écrit ? || prétentieux | prétencieux | prétensieux
Quel mot est bien écrit ? || confidentiel | confidenciel | confidantiel
Quel mot est bien écrit ? || consciencieux | conscientieux | consiencieux
Quel mot est bien écrit ? || anxieux | anctieux | anxsieux
Quel mot est bien écrit ? || pharmacien | pharmatien | farmacien`,
  ),
  lecon(
    "grec",
    "Racines grecques et latines",
    `
Les reconnaître, c'est écrire juste et deviner le sens.
Racine | Sens | Exemple
psych- | esprit | psychologie
chron- | temps | chronologie
phil- | qui aime | philosophie
-graphe | écrire | orthographe
-phobe | qui craint | claustrophobe
hypo- | sous, trop peu | hypotension
hyper- | trop, au-dessus | hypertension
-thérapie | soin | kinésithérapie
rhino- | nez | rhinite
hémo-, hémat- | sang | hémorragie
- « f » grec = *ph*, « t » grec = souvent *th*, « i » grec = *y*.
- *hémorragie* : deux r et pas de h au milieu. *diarrhée* : deux r et un h.
> *hypo* est court et bas, *hyper* est grand et haut.`,
    `
Quel mot est bien écrit ? || hémorragie | hémoragie | hémorrhagie
Quel mot est bien écrit ? || diarrhée | diarhée | diarrée
Que veut dire « hypo- » ? || Sous, trop peu | Trop, au-dessus | Autour
Que veut dire « chrono- » ? || Le temps | La couleur | Le corps
Quel mot est bien écrit ? || psychiatre | psychiâtre | psichiatre
Quel mot est bien écrit ? || ophtalmologue | ophtamologue | ophthalmologue
Quel mot est bien écrit ? || kinésithérapeute | kinésitérapeute | kynésithérapeute
Quel mot est bien écrit ? || philosophie | philosofie | phylosophie
Écris le mot : la peur des lieux fermés rend … >> claustrophobe
Quel mot est bien écrit ? || symptôme | symptome | synptôme
Quel mot est bien écrit ? || asphyxie | asphixie | asphyxsie`,
  ),
  lecon(
    "pluriel",
    "Le pluriel des noms",
    `
- Règle : *s*. Rien si le mot finit déjà par *s, x, z* : *un nez, des nez*.
- *-au, -eau, -eu* : *x*. Sauf *landaus, sarraus, bleus, pneus, émeus*.
- *-ou* : *s*. Sauf sept mots : *bijoux, cailloux, choux, genoux, hiboux, joujoux, poux*.
- *-al* : *-aux*. Sauf *bals, carnavals, cérémonials, chacals, festivals, récitals, régals*.
- *-ail* : *s*. Sauf *baux, coraux, émaux, soupiraux, travaux, vantaux, vitraux*.
- *œil, yeux* ; *ciel, cieux* ; *aïeul, aïeux* (ancêtres).
> Viens mon *chou*, mon *bijou*, mon *joujou*, sur mes *genoux*, et jette des *cailloux* à ce *hibou* plein de *poux*.`,
    `
Pluriel de « bijou » >> bijoux
Pluriel de « clou » >> clous
Pluriel de « pneu » >> pneus
Pluriel de « festival » >> festivals
Pluriel de « journal » >> journaux
Pluriel de « vitrail » >> vitraux
Pluriel de « détail » >> détails
Pluriel de « bail » >> baux
Pluriel de « carnaval » >> carnavals
Pluriel de « gaz » >> gaz
Pluriel de « chacal » >> chacals
Pluriel de « noyau » >> noyaux`,
  ),
  lecon(
    "composes",
    "Le pluriel des noms composés",
    `
- *Nom + nom* ou *nom + adjectif* : les deux varient. *choux-fleurs*, *coffres-forts*.
- *Nom + de + nom* : le premier varie. *arcs-en-ciel*, *chefs-d'œuvre*.
- *Verbe + nom* : le verbe ne varie jamais, le nom selon le sens. *des tire-bouchons*, *des abat-jour*.
- *Adverbe ou préposition + nom* : seul le nom varie. *avant-gardes*, *haut-parleurs*, *arrière-boutiques*.
- *Garde* : personne, il varie (*gardes-malades*) ; chose, il ne varie pas (*garde-robes*).
- Deux verbes ou une phrase : rien ne varie. *des laissez-passer*, *des on-dit*, *des va-et-vient*.
> Verbe, adverbe, préposition : jamais de s. Nom, adjectif : souvent un s.`,
    `
Pluriel de « chou-fleur » >> choux-fleurs
Pluriel de « arc-en-ciel » >> arcs-en-ciel
Pluriel de « chef-d'œuvre » >> chefs-d'œuvre
Pluriel de « tire-bouchon » >> tire-bouchons
Pluriel de « haut-parleur » >> haut-parleurs
Pluriel de « laissez-passer » >> laissez-passer
Pluriel de « coffre-fort » >> coffres-forts
Pluriel de « grand-père » >> grands-pères
Pluriel de « timbre-poste » >> timbres-poste
Pluriel de « rouge-gorge » >> rouges-gorges
Pluriel de « avant-garde » >> avant-gardes`,
  ),
  lecon(
    "pluriels2",
    "Mots étrangers, noms propres, mots sans singulier",
    `
- Mot étranger entré dans l'usage : *s* français. *des matchs*, *des scénarios*, *des médias*, *des spaghettis*.
- *Habitants* : pluriel et majuscule. *les Ivoiriens*. Une *famille* : pas de s. *les Kouassi*.
- *Marques et œuvres* : souvent sans s. *deux Renault*, *trois Picasso*.
- Toujours au pluriel : *obsèques, funérailles, fiançailles, mœurs, ténèbres, décombres, honoraires, archives, arrhes, environs, aguets, pourparlers*.
- Le sens change avec le nombre : *une lunette* d'astronome, *des lunettes* de vue ; *un échec*, *les échecs*.
> *arrhes* et *obsèques* sont féminins ; *décombres* et *honoraires* sont masculins.`,
    `
Pluriel courant de « match » || matchs | match | match's
« Nous dînons chez les … » (la famille Konan) || Konan | Konans | konans
« Les … aiment le football. » || Ivoiriens | ivoiriens | Ivoirien
Quel nom n'a pas de singulier ? || obsèques | journaux | travaux
« Il a versé des … élevées. » || arrhes | arrhe | arres
« des honoraires … » || élevés | élevées | élevé ## Honoraires est masculin.
« des obsèques … » || émouvantes | émouvants | émouvante ## Obsèques est féminin.
Quel nom n'a pas de singulier ? || ténèbres | nuits | ombres
« Il joue aux … » || échecs | échec | échècs
« les bonnes … » || mœurs | mœur | meurs`,
  ),
  lecon(
    "genre",
    "Masculin ou féminin ? Les noms qui font hésiter",
    `
Masculins | Féminins
pétale | oasis
astérisque | orbite
tentacule | écritoire
haltère | anagramme
obélisque | épitaphe
armistice | échappatoire
effluve | espèce
hémisphère | interview
antidote | atmosphère
équinoxe | ébène
- *amour, délice, orgue* : masculins au singulier, souvent féminins au pluriel (*de folles amours*).
- Le genre change le sens : *un voile* cache, *une voile* pousse le bateau ; *un mémoire* se soutient, *la mémoire* retient.
- Aussi masculins : *antipode, éclair, élytre, en-tête, esclandre, planisphère, tubercule*. Aussi féminins : *équivoque, octave, stalactite, volte-face*.
> On dit « *une espèce de* », même devant un nom masculin : *une espèce de camion*.`,
    `
Choisis || un pétale | une pétale
Choisis || une oasis | un oasis
Choisis || un astérisque | une astérisque
Choisis || un haltère | une haltère
Choisis || une anagramme | un anagramme
Choisis || un tentacule | une tentacule
Choisis || une espèce de chapeau | un espèce de chapeau
Choisis || un hémisphère | une hémisphère
Choisis || une échappatoire | un échappatoire
« Il soutient … mémoire de fin d'études. » || son | sa | cette
Choisis || un armistice | une armistice
Choisis || une orbite | un orbite
Choisis || un antipode | une antipode
Choisis || une équivoque | un équivoque`,
  ),
  lecon(
    "a_ou_la",
    "a / à, ou / où, la / là / l'a",
    `
- *a* : verbe avoir. On peut dire *avait*. *Il a faim* : il avait faim.
- *à* : préposition. *Il va à Bouaké.*
- *ou* : on peut dire *ou bien*. *où* : lieu ou moment. *le jour où tu viendras*.
- *la* : article ou pronom. *là* : lieu. *l'a, l'as* : avoir, on peut dire *l'avait*.
- *ça* = cela. *çà* seulement dans *çà et là*.
> Remplace par *avait*. Si la phrase tient, pas d'accent.`,
    `
« Elle … mal … la tête. » || a, à | à, a | a, a
« Dis-moi … tu vas. » >> où
« Thé … café ? » >> ou
« Ce livre, elle … déjà lu. » || l'a | la | là
« Reste …, je reviens. » >> là
« Il … peur du noir. » >> a
« Le jour … tu es né. » >> où
« Il apprend … nager. » >> à
« … va mieux. » || Ça | Sa | Çà
« Je … connais, cette chanson. » >> la
« Tu … vu, ce film ? » || l'as | l'a | la`,
  ),
  lecon(
    "ce_se",
    "ce / se, c'est / s'est, ces / ses / sait",
    `
- *ce* montre : *ce livre*, *ce qui*. *se* accompagne un verbe : *il se lave*.
- *c'est* = cela est. *s'est* : verbe pronominal, on peut dire *me suis*. *Il s'est levé* : je me suis levé.
- *ces* montre plusieurs choses (singulier *ce, cette*). *ses* : les siens (singulier *son, sa*).
- *sait, sais* : verbe savoir. On peut dire *savait*.
> Mets la phrase avec *je*. « Me suis » : *s'est*. Sinon : *c'est*.`,
    `
« Elle … trompée de porte. » >> s'est
« … une bonne idée. » >> C'est
« Il … lave les mains. » >> se
« … garçon est poli. » >> Ce
« Il a perdu … clés » (les siennes). >> ses
« Regarde … nuages, là-bas ! » >> ces
« Personne ne … pourquoi. » || sait | s'est | c'est
« Fais … que tu veux. » >> ce
« Ils … sont perdus. » >> se
« Le bruit … arrêté. » >> s'est
« … à toi de jouer. » >> C'est`,
  ),
  lecon(
    "on_son",
    "on / ont, son / sont, leur / leurs",
    `
- *on* : on peut dire *il*. *ont* : on peut dire *avaient*.
- *on n'* : le n' de la négation s'entend mal. Cherche *pas, rien, jamais, plus*. *On n'a rien vu.*
- *son* : le sien. *sont* : on peut dire *étaient*.
- *leur* devant un verbe = à eux. Jamais de s : *je leur parle*.
- *leur, leurs* devant un nom : s'accorde. *leur maison, leurs enfants*.
> *leur* + verbe : dis « lui ». *Je lui parle*, donc *je leur parle*, sans s.`,
    `
« Ils … froid. » >> ont
« … frappe à la porte. » >> On
« … a jamais dit cela. » || On n' | On | Ont
« Mes amis … arrivés. » >> sont
« Il cherche … stylo. » >> son
« Je … écris chaque semaine. » >> leur
« Les parents aiment … enfants. » >> leurs
« Dis- … la vérité. » >> leur
« Elles … oublié … sac » (un sac chacune). || ont, leur | on, leurs | ont, leure
« … n'est jamais trop prudent. » >> On`,
  ),
  lecon(
    "quel",
    "quel / qu'elle, quand / quant / qu'en",
    `
- *quel, quelle, quels, quelles* : avec un nom. *Quelle heure ?* *Quels sont tes projets ?*
- *qu'elle* : on peut dire *qu'il*. *Je crois qu'elle dort.*
- *quand* = lorsque. *quant* est toujours suivi de *à, au, aux* : *quant à moi*.
- *qu'en* = que + en. *Qu'en penses-tu ?*
> *quant à* : le t se lie au à. Pas de « tant qu'à moi » pour dire « quant à moi ».`,
    `
« … heure est-il ? » >> Quelle
« Je sais … viendra » (elle). >> qu'elle
« … à moi, je reste. » >> Quant
« … pars-tu ? » >> Quand
« … dis-tu ? » (de cela) >> Qu'en
« … bonne surprise ! » >> Quelle
« … sont tes auteurs préférés ? » >> Quels
« Il faut … se repose » (elle). >> qu'elle
« … il pleut, je lis. » >> Quand
« Dis-moi … livres tu veux. » >> quels`,
  ),
  lecon(
    "quoique",
    "quoique, plutôt, davantage et autres faux jumeaux",
    `
- *quoique* = bien que. *quoi que* = quelle que soit la chose que. *Quoi que tu fasses, je t'aide.*
- *plutôt* = de préférence. *plus tôt* = le contraire de plus tard.
- *davantage* = plus. *d'avantages* = de bénéfices.
- *bientôt* = dans peu de temps. *bien tôt* = très tôt.
- *parce que* = car. *par ce que* = par la chose que.
- *peut-être* = sans doute. *peut être* = pourrait être.
- *voire* = et même. *voir* = regarder.
> Remplace par *bien que* : si ça marche, un seul mot, *quoique*.`,
    `
« … tu dises, il n'écoute pas. » || Quoi que | Quoique | Quoi-que
« … fatigué, il travaille. » || Quoique | Quoi que | Quoi qu'
« Je préfère marcher … que courir. » || plutôt | plus tôt | plutot
« Demain, lève-toi … » || plus tôt | plutôt | plus-tôt
« Il faut travailler … » || davantage | d'avantage | davantages
« Ce métier offre beaucoup … » || d'avantages | davantage | d'avantage
« Il viendra … demain. » || peut-être | peut être | peut-etre
« Cela … vrai. » || peut être | peut-être | peu être
« C'est difficile, … impossible. » || voire | voir | voirent
« Je reste … il pleut. » || parce qu' | par ce qu' | parsqu'`,
  ),
  lecon(
    "ni_si",
    "ni / n'y, si / s'y, sans / s'en, dans / d'en, près / prêt",
    `
- *ni* : négation. *ni froid ni chaud*. *n'y* = ne + y. *Il n'y va pas.*
- *si* : condition ou tellement. *s'y* = se + y. *Il s'y rend.*
- *sans* : contraire de avec. *s'en* = se + en. *Il s'en va.* *c'en* = cela en. *C'en est trop.*
- *dans* : à l'intérieur. *d'en* = de + en. *Je viens d'en manger.*
- *près de* = proche. *prêt à* = préparé (féminin *prête*).
- *peu* : pas beaucoup. *peut, peux* : verbe pouvoir (on peut dire *pouvait*).
> Mets au féminin : *elle est prête à partir*, donc *il est prêt à partir*.`,
    `
« Il … a personne. » >> n'y
« Je n'aime … le bruit … la foule. » || ni, ni | n'y, n'y | ni, n'y
« Elle … va sans un mot. » >> s'en
« Il est parti … manger. » >> sans
« Il est … à partir. » || prêt | près | prés
« Nous sommes … du but. » || près | prêts | prêt
« Il mange très … » || peu | peut | peux
« On … entrer ? » || peut | peu | peux
« Il fait … chaud ! » >> si
« Elle … habitue. » >> s'y
« … est assez ! » || C'en | S'en | Sans`,
  ),
  lecon(
    "homo_mots",
    "Homophones de vocabulaire",
    `
Sons pareils, sens différents.
Son | Écritures
vèr | *ver* de terre, *verre* à boire, *vert* couleur, *vers* direction ou poésie
fon | *fond* (le bas), *fonds* (argent, terrain), *font* (faire)
kour | *cour* d'école, *cours* de français, *court* (pas long), *court* de tennis
chère | *cher* (prix), *chair* (viande), *chaire* (professeur)
kont | *conte* (histoire), *compte* (calcul), *comte* (noble)
sin | *sain* (santé), *saint* (sacré), *sein* (poitrine)
pô | *pot*, *peau*
- *cession* (céder) et *session* (séance). *censé* (supposé) et *sensé* (raisonnable). *martyr* (personne) et *martyre* (souffrance).
> *censé* vient de penser que ; *sensé* a du *sens*.`,
    `
« Nul n'est … ignorer la loi. » >> censé
« C'est un homme …, il réfléchit. » >> sensé
« Il touche le … du puits. » >> fond
« La banque prête des … » >> fonds
« Il était une fois : c'est un … » >> conte
« Ouvrir un … en banque » >> compte
« La … de rattrapage de juin » >> session
« Un esprit … dans un corps … » (même mot) >> sain ~ sain sain
« Il marche … la mer. » >> vers
« Faire bonne … » (bien manger) || chère | chair | chaire ## L'expression est « faire bonne chère ».
« Le … de tennis est mouillé. » >> court`,
  ),
  lecon(
    "paronymes",
    "Paronymes : des mots presque pareils",
    `
Mot | Sens
acception | sens d'un mot
acceptation | action d'accepter
conjecture | supposition
conjoncture | situation du moment
éminent | remarquable
imminent | tout proche
éruption | sortie de lave, de boutons
irruption | entrée soudaine
infraction | non-respect d'une loi
effraction | bris de serrure
prescription | ordre écrit
proscription | interdiction
collision | choc
collusion | entente secrète
> *imminent*, avec un i : dans l'*instant*. *éminent*, avec un é : *élevé* au-dessus des autres.`,
    `
« L'orage est … » || imminent | éminent | immanent
« Un … professeur » || éminent | imminent | évident
« Il a fait … dans la classe. » || irruption | éruption | interruption
« L'… du volcan » || éruption | irruption | effusion
« Un vol avec … » || effraction | infraction | réfraction
« La … entre deux camions » || collision | collusion | cohésion
« Dans toutes les … du mot » || acceptions | acceptations | exceptions
« Se perdre en … » || conjectures | conjonctures | conjonctions
« Suivre la … du médecin » || prescription | proscription | souscription
« … quelqu'un en erreur » || Induire | Enduire | Déduire
« Il a … la vue. » || recouvré | recouvert | découvert`,
  ),
  lecon(
    "nombres",
    "Trait d'union et nombres",
    `
- Trait d'union sous cent, sauf autour de *et* : *dix-sept*, *vingt et un*, *quatre-vingt-dix*.
- Depuis 1990, on peut le mettre partout : *cent-vingt-et-un*.
- *vingt* et *cent* prennent un s s'ils sont multipliés et *terminent* le nombre : *quatre-vingts*, *deux cents*. Mais *quatre-vingt-trois*, *deux cent dix*.
- *mille* ne varie jamais. *millier, million, milliard* sont des noms : *deux millions*.
- Trait d'union aussi : verbe et pronom inversés (*viens-tu*, *donne-le-moi*), *celui-ci*, *moi-même*, *là-bas*.
- *Le t de liaison* : *a-t-il*, *va-t-elle*. Mais *va-t'en* avec une apostrophe.
- *Par-dessus, au-dessous, là-haut, ci-contre, par-derrière* : trait d'union. *en dehors, en dessous, tout à fait, au dehors* : non.
> *mille* : jamais de s, même s'il y en a cent.`,
    `
Écris 80 en lettres >> quatre-vingts
Écris 83 en lettres >> quatre-vingt-trois
Écris 200 en lettres >> deux cents ~ deux-cents
Écris 210 en lettres >> deux cent dix ~ deux-cent-dix
Écris 3000 en lettres >> trois mille ~ trois-mille
Écris 21 en lettres >> vingt et un ~ vingt-et-un
Écris 97 en lettres >> quatre-vingt-dix-sept
Choisis || Que fera-t-il ? | Que fera t'il ? | Que fera-t'il ?
Choisis || Va-t'en ! | Va-t-en ! | Va t-en !
Choisis || Donne-le-moi. | Donne le moi. | Donne-le moi.
« Cinq … de francs » || millions | million | mille
Choisis || par-derrière | par derière | parderrière
Choisis || au-dessus | au dessus | audessus`,
  ),
  lecon(
    "majuscules",
    "Les majuscules",
    `
- Majuscule au début de phrase et aux *noms propres* : *Awa*, *Yamoussoukro*, *la Côte d'Ivoire*.
- *Habitant* : majuscule. *Langue* et *adjectif* : minuscule. *Un Français parle français et mange du pain français.*
- *Jours et mois* : minuscule. *lundi 3 mars*.
- *Points cardinaux* : minuscule pour une direction (*vers le nord*), majuscule pour une région (*le Nord*).
- *Fêtes et périodes* : *Noël*, *le Moyen Âge*, *la Révolution*.
- *Fonctions* : minuscule en général. *le président de la République*, *le ministre*.
- Les capitales gardent leurs accents : *École*, *À bientôt*.
> L'habitant est une personne, il a droit à sa majuscule. La langue, non.`,
    `
Choisis || Les Ivoiriens parlent français. | Les ivoiriens parlent Français. | Les Ivoiriens parlent Français.
Choisis || un étudiant ivoirien | un étudiant Ivoirien | un Étudiant ivoirien
Choisis || lundi 3 mars | Lundi 3 Mars | lundi 3 Mars
Choisis || Il apprend l'anglais. | Il apprend l'Anglais. | il apprend l'Anglais.
Choisis || le Moyen Âge | le moyen âge | Le moyen Âge
Choisis || Il marche vers le nord. | Il marche vers le Nord. | Il marche Vers le nord.
Choisis || le président de la République | le Président de la république | le président de la république
Choisis || la fête de Noël | la Fête de noël | la fête de noël
Choisis || l'océan Atlantique | l'Océan atlantique | l'océan atlantique
Choisis || Un Chinois m'a vendu ce vase. | Un chinois m'a vendu ce vase. | Un chinois m'a vendu ce Vase.`,
  ),
  lecon(
    "invariables",
    "Les mots invariables",
    `
Ils ne changent jamais : une fois appris, ils sont justes pour toujours.
- Avec *s* : *ailleurs, alors, après, auprès, certes, d'abord, dehors, désormais, dessous, dessus, envers, exprès, hélas, hormis, jadis, jamais, longtemps, mieux, moins, néanmoins, parfois, pendant, plusieurs, puis, sans, sous, toujours, toutefois, très, volontiers*.
- Sans s : *malgré, parmi, autour, ici, ainsi, aussi, bientôt, aujourd'hui*.
- Deux mots : *tout à coup, tout de suite, tout à fait, au fur et à mesure, a priori, en effet*.
> *malgré* et *parmi* : jamais de s. *hormis* : toujours un s.`,
    `
Quel mot est bien écrit ? || malgré | malgrés | malgrè
Quel mot est bien écrit ? || parmi | parmis | parmit
Quel mot est bien écrit ? || hormis | hormi | ormis
Quel mot est bien écrit ? || aujourd'hui | aujourdhui | aujourd'hui'
Quel mot est bien écrit ? || volontiers | volontier | volontié
Quel mot est bien écrit ? || tout à fait | tout-à-fait | tout à fais
Quel mot est bien écrit ? || au fur et à mesure | au fure et à mesure | au fur-et-à-mesure
Écris le mot : contraire de « jamais » >> toujours
Écris le mot : contraire de « dedans » >> dehors
Quel mot est bien écrit ? || désormais | désormait | dézormais
Quel mot est bien écrit ? || longtemps | lontemps | longtant
Quel mot est bien écrit ? || d'abord | dabord | d'abort`,
  ),
  lecon(
    "pieges",
    "Soixante mots que tout le monde rate",
    `
- *accueil, dilemme, connexion, parmi, malgré, occurrence, développer, langage, magazine, enveloppe*.
- *balade* (promenade) et *ballade* (chanson). *différent* et *différend* (dispute). *golf* et *golfe*.
- *apprentissage, échappatoire, exigence, infarctus, aéroport, obnubiler, dégingandé, rémunérer*.
- *carrousel, carrefour, concurrence, courrier, embarras, irascible, nourrice, résonance*.
- *abîme, acquit de conscience, bénin (bénigne), étymologie, exergue, faux sens, filigrane, fuchsia, hypocrisie*.
- *quatre, licence, mutualité, orthographe, parallèle, rédhibitoire, rez-de-chaussée, sculpture, yaourt*.
> *infarctus* : pas « infractus ». *rémunérer* : comme dans *monnaie*, le m vient avant le n. *aéroport* : *aéro*, l'air.`,
    `
Quel mot est bien écrit ? || dilemme | dilemne | dileme
Quel mot est bien écrit ? || langage | language | langaje
Quel mot est bien écrit ? || occurrence | occurence | ocurrence
Quel mot est bien écrit ? || infarctus | infractus | infarctuce
Quel mot est bien écrit ? || rémunérer | rénumérer | rémunerrer
Quel mot est bien écrit ? || développer | développper | déveloper
Quel mot est bien écrit ? || aéroport | aréoport | aéropport
Quel mot est bien écrit ? || parallèle | paralelle | parralèle
Quel mot est bien écrit ? || obnubiler | omnibuler | obnibuler
« Ils ont un … avec leur voisin. » >> différend
« Une … au bord de la mer » >> balade
Quel mot est bien écrit ? || filigrane | filigramme | filligrane
Quel mot est bien écrit ? || rez-de-chaussée | rez-de-chaussé | rai-de-chaussée`,
  ),
  lecon(
    "sens",
    "Pléonasmes et mots détournés",
    `
- Un *pléonasme* répète l'idée pour rien : *monter en haut*, *prévoir d'avance*, *au jour d'aujourd'hui*, *s'avérer vrai*, *collaborer ensemble*, *reculer en arrière*.
- *pallier* un manque, sans « à ». *Se rappeler* quelque chose, mais *se souvenir de* quelque chose.
- *Vous n'êtes pas sans savoir* = vous savez. « Pas sans ignorer » dit le contraire.
- *éluder* = éviter ; *élucider* = expliquer. *notable* = important ; *notoire* = connu de tous.
- *Savoir gré* : *je vous saurais gré*, du verbe savoir.
- *soi-disant* ne s'applique qu'à une personne ; pour une chose, *prétendu*.
> *Se rappeler* : direct. *Se souvenir* : de.`,
    `
Où est le pléonasme ? || prévoir à l'avance | prévoir un repas | prévoir la pluie
Choisis || Je me rappelle ce jour. | Je me rappelle de ce jour. | Je me souviens ce jour.
Choisis || Il faut pallier ce manque. | Il faut pallier à ce manque. | Il faut palier ce manque.
Choisis || Je vous saurais gré de répondre. | Je vous serais gré de répondre. | Je vous serai gré de répondre.
Choisis || Vous n'êtes pas sans savoir que… | Vous n'êtes pas sans ignorer que… | Vous êtes sans savoir que…
« … une question », c'est l'éviter. >> Éluder
« … un mystère », c'est l'expliquer. >> Élucider
Où est le pléonasme ? || collaborer ensemble | travailler ensemble | chanter ensemble
Choisis || Je me souviens de ce livre. | Je me souviens ce livre. | Je me rappelle de ce livre.
Choisis || la prétendue preuve | la soi-disant preuve | la soit-disant preuve`,
  ),
  lecon(
    "scrabble",
    "Les petits mots du Scrabble",
    `
Voici la plupart des mots de deux lettres admis au jeu. Ils font aussi un bon exercice de mémoire : range-les par lettre dans un palais.
Départ | Mots
A | aa, ah, aï, an, as, au, ay
B, C | ba, bê, bi, bu, ça, ce, ci
D, E | da, de, do, du, eh, en, es, et, eu, ex
F, G, H | fa, fi, go, ha, hé, hi, ho
I, J, K | if, il, in, je, ka
L, M | la, le, li, lu, ma, me, mi, mu
N, O | na, ne, né, ni, no, nu, oh, on, or, os, ou
P, R, S | pi, pu, ra, ré, ri, ru, sa, se, si, su
T, U, V | ta, te, tu, un, us, ut, va, vé, vs, vu
W, X | wu, xi
- *aa* : lave rugueuse. *aï* : paresseux à trois doigts. *ay* : vin de Champagne. *if* : arbre. *ka* et *xi* (lettre grecque) placent les lettres chères.
- Sept lettres posées d'un coup : *50 points* de plus.
> La liste officielle change avec les éditions : vérifie « vs » et les autres mots rares dans l'Officiel du jeu.`,
    `
Qu'est-ce qu'un « aï » ? || Un paresseux | Une épice | Un arbre
Qu'est-ce qu'un « if » ? || Un arbre | Un poisson | Une lave
Qu'est-ce que « aa » ? || Une lave rugueuse | Un cri | Un poisson
Quel petit mot place le X ? || xi | ax | xo
Quel petit mot place le K ? || ka | ko | uk
Quel petit mot place le W ? || wu | aw | ow
Combien de points en plus pour sept lettres posées ? || 50 | 35 | 100
Que veut dire « ut » ? || La note do | Un outil | Un os
Quel mot de deux lettres est un participe passé de « lire » ? >> lu
Quel mot de deux lettres est un participe passé de « avoir » ? >> eu`,
  ),
  lecon(
    "rectifiee",
    "L'orthographe rectifiée de 1990",
    `
Les deux écritures sont acceptées. Choisis-en une et garde-la dans tout ton texte.
Classique | Rectifiée
événement | évènement
maîtresse | maitresse
coût, goût, août | cout, gout, aout
des après-midi | des après-midis
vingt et un | vingt-et-un
aiguë | aigüe
oignon | ognon
nénuphar | nénufar
week-end | weekend
il ruisselle | il ruissèle
- Le circonflexe reste quand il distingue : *dû, mûr, sûr, jeûne*, et au passé simple : *nous vîmes*, *qu'il fût*.
- Cette appli enseigne l'orthographe classique, celle qui ne surprend personne.
> Une seule règle d'or : ne mélange pas les deux.`,
    `
Les rectifications de 1990 sont || acceptées, pas imposées | obligatoires | interdites
Forme rectifiée de « événement » >> évènement
Forme rectifiée de « week-end » >> weekend
Forme classique de « nénufar » >> nénuphar
Forme classique de « ognon » >> oignon
Quel circonflexe reste obligatoire ? || celui de « dû » | celui de « coût » | celui de « maître »
Pourquoi garde-t-on « mûr » ? || Pour le distinguer du mur | Par habitude | Pour la rime
Pluriel rectifié de « après-midi » >> après-midis
Le plus important est de || ne pas mélanger les deux | changer à chaque ligne | supprimer tous les accents`,
  ),
];
