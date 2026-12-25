/* Cours de grammaire, écrits avec nos mots et nos exemples. Écriture expliquée en tête de francais-outils.js. */
const GRAMMAIRE = [
  lecon(
    "natures",
    "Les natures de mots",
    `
La *nature*, c'est ce qu'est le mot. La *fonction*, c'est son rôle dans la phrase. La nature se lit dans le dictionnaire.
Variables | Invariables
nom : *table* | adverbe : *vite*
déterminant : *ma* | préposition : *dans*
adjectif : *grand* | conjonction : *mais, que*
pronom : *elle* | interjection : *oh !*
verbe : *courir* |  
- Un même mot peut changer de nature : *Il parle fort* (adverbe), *un homme fort* (adjectif), *un fort* (nom).
- Coordination : *mais, ou, et, donc, or, ni, car*.
- Prépositions : *à, de, dans, par, pour, en, vers, avec, sans, sous, sur, chez, entre*.
> « Mais où est donc Ornicar ? » : les sept conjonctions de coordination.`,
    `
« Il court *vite* » : vite est || un adverbe | un adjectif | un nom
« Elle arrive *avec* sa sœur » : avec est || une préposition | une conjonction | un adverbe
« Il pleut, *donc* je reste » : donc est || une conjonction de coordination | une préposition | un pronom
« *Mon* livre » : mon est || un déterminant | un pronom | un adjectif qualificatif
« Le *mien* est neuf » : le mien est || un pronom | un déterminant | un nom propre
« Un homme *fort* » : fort est || un adjectif | un adverbe | un nom
« Il parle *fort* » : fort est || un adverbe | un adjectif | un nom
Quel mot est variable ? || grand | toujours | dans
La fonction d'un mot, c'est || son rôle dans la phrase | son sens | son orthographe
Combien y a-t-il de conjonctions de coordination ? || Sept | Cinq | Dix`,
  ),
  lecon(
    "determinants",
    "Les déterminants",
    `
- Ils se placent devant le nom et s'accordent avec lui.
Sorte | Exemples
article défini | le, la, les, l', au, du, des
article indéfini | un, une, des
article partitif | du, de la, de l'
possessif | mon, ton, son, notre, leur
démonstratif | ce, cet, cette, ces
indéfini | chaque, plusieurs, aucun, tout
- *cet* devant voyelle ou h muet, au masculin : *cet arbre*, *cet homme*.
- *chaque* et *aucun* : toujours singulier. *chaque jour*, *aucune faute*. Sauf *aucuns frais* (nom sans singulier).
- Après une négation, *du* et *des* deviennent *de* : *je n'ai pas de pain*.
- Devant un adjectif au pluriel, on préfère *de* : *de beaux livres*.
> *mon* devant voyelle, même au féminin : *mon amie*, *son école*.`,
    `
Complète : « … arbre est vieux. » (celui-ci) >> Cet
Complète : « … amie s'appelle Awa. » (à moi) >> Mon
Choisis || Je n'ai pas de lait. | Je n'ai pas du lait. | Je n'ai pas des lait.
Choisis || chaque élève | chaques élèves | chaque élèves
Choisis || aucune erreur | aucunes erreurs | aucunes erreur
Choisis || de beaux tissus | des beaux tissu | de beau tissus
« Il boit *du* thé » : du est || un article partitif | un article défini | une préposition seule
« Cette » est un déterminant || démonstratif | possessif | indéfini
Complète : « … homme attend. » (celui-là) >> Cet
« Ils ont vendu … maison. » (une maison à eux tous) >> leur`,
  ),
  lecon(
    "epithete",
    "Épithète, attribut, apposition",
    `
- *Épithète* : l'adjectif touche le nom. *une belle journée*.
- *Attribut du sujet* : un verbe d'état les sépare. *La journée est belle.*
- Verbes d'état : *être, paraître, sembler, devenir, demeurer, rester, avoir l'air, passer pour*.
- *Attribut du COD* : *Je trouve cette journée belle.*
- *Apposé* : entre virgules. *Fatiguée, Awa s'est assise.*
- L'adjectif s'accorde toujours avec le nom, même loin de lui. Masculin et féminin ensemble : masculin pluriel.
> Cherche *qui est* ? *Fatiguée*, qui est fatiguée ? Awa.`,
    `
« Awa semble *heureuse* » : heureuse est || attribut du sujet | épithète | COD
« Une *grande* maison » : grande est || épithète | attribut | apposée
« *Épuisés*, les joueurs rentrent » : épuisés est || apposé | épithète | attribut du COD
« Je trouve ce film *long* » : long est || attribut du COD | épithète | adverbe
Quel verbe est un verbe d'état ? || devenir | manger | prendre
Accorde : « des pagnes et des robes … » (neuf) >> neufs
Accorde : « une mère et sa fille … » (joyeux) >> joyeuses
Accorde : « Ces fleurs restent … » (beau) >> belles
Accorde : « Les filles, … , rient. » (content) >> contentes
Accorde : « un frère et une sœur … » (uni) >> unis`,
  ),
  lecon(
    "feminin",
    "Le féminin des noms et des adjectifs",
    `
- Règle : + *e*. Avec changement :
Masculin | Féminin | Exemple
-er | -ère | léger, légère
-eux | -euse | heureux, heureuse
-f | -ve | neuf, neuve
-el, -en, -on | -elle, -enne, -onne | bon, bonne
-et | -ette | muet, muette
-teur | -trice ou -teuse | acteur, actrice ; menteur, menteuse
- Six en *-ète* : *complet, concret, désuet, discret, inquiet, secret*. *replet* aussi.
- À part : *blanc, blanche ; sec, sèche ; frais, fraîche ; doux, douce ; faux, fausse ; roux, rousse ; favori, favorite ; long, longue ; public, publique ; grec, grecque ; malin, maligne ; bénin, bénigne*.
- *beau, nouveau, vieux, fou, mou* : *bel, nouvel, vieil, fol, mol* devant une voyelle.
> *maître, prêtre, tigre, traître* donnent *-esse*.`,
    `
Féminin de « inquiet » >> inquiète
Féminin de « muet » >> muette
Féminin de « favori » >> favorite
Féminin de « grec » >> grecque
Féminin de « public » >> publique
Féminin de « malin » >> maligne
Féminin de « frais » >> fraîche ~ fraiche
Féminin de « roux » >> rousse
Féminin de « directeur » >> directrice
Féminin de « secret » >> secrète
« Un … homme » (vieux) >> vieil
Féminin de « long » >> longue`,
  ),
  lecon(
    "pluriel_adj",
    "Le pluriel des adjectifs",
    `
- Règle : *s*. Rien après *s* ou *x* : *gris*, *heureux*.
- *-eau* : *x*. *beaux*, *nouveaux*. *-eu* : *hébreux* mais *bleus*.
- *-al* : *-aux*. *loyaux, nationaux, égaux*.
- Mais *s* pour : *bancals, fatals, natals, navals, finals* (ou *finaux*), *glacials* (ou *glaciaux*), *banals*.
- Féminin en *-ale* : toujours *-ales*. *des réunions régionales*.
- *mou, fou* : *mous, fous*.
> « *Fatals* combats *navals* » : retiens cette phrase, elle porte deux exceptions.`,
    `
Pluriel de « naval » >> navals
Pluriel de « national » >> nationaux
Pluriel de « fatal » >> fatals
Pluriel de « nouveau » >> nouveaux
Pluriel de « bleu » >> bleus
Pluriel de « loyal » >> loyaux
Pluriel de « égal » >> égaux
Accorde : « des lois … » (national) >> nationales
Accorde : « des accidents … » (fatal) >> fatals
Accorde : « des remarques … » (banal) >> banales
Pluriel de « fou » >> fous`,
  ),
  lecon(
    "couleurs",
    "Les adjectifs de couleur",
    `
- Vrai adjectif de couleur : il s'accorde. *des robes bleues, des murs verts*.
- Nom employé comme couleur (fruit, fleur, pierre) : invariable. *des robes orange, des yeux marron, des pagnes turquoise*.
- Exceptions qui s'accordent : *rose, mauve, écarlate, fauve, pourpre, incarnat*.
- Couleur composée : tout est invariable. *des yeux bleu clair, des vestes vert foncé, des jupes bleu-vert*.
- *châtain* s'accorde ; *kaki* ne varie pas.
> Ajoute « comme » : *des yeux (comme) marron*. Si ça marche, pas d'accord. Une *rose*, une *mauve* : exceptions.`,
    `
Accorde : « des chaussures … » (marron) >> marron
Accorde : « des chemises … » (bleu) >> bleues
Accorde : « des chemises … » (bleu clair) >> bleu clair
Accorde : « des rubans … » (rose) >> roses
Accorde : « des oranges … » (vert) >> vertes
Accorde : « des gilets … » (orange) >> orange
Accorde : « des fleurs … » (mauve) >> mauves
Accorde : « des vestes … » (vert foncé) >> vert foncé
Accorde : « des pantalons … » (kaki) >> kaki
Accorde : « des rideaux … » (turquoise) >> turquoise
Accorde : « des murs … » (blanc) >> blancs`,
  ),
  lecon(
    "nu_demi",
    "nu, demi, mi, ci-joint et adjectifs composés",
    `
- *nu, demi, mi, semi* devant le nom : invariables, avec trait d'union. *nu-pieds, une demi-heure, à mi-pente*.
- *demi* après le nom : accord en genre seulement. *deux heures et demie*, *midi et demi*. *pieds nus*.
- *ci-joint, ci-inclus* : invariables en tête de phrase ou devant un nom sans déterminant ; accordés après le nom. *Ci-joint les copies. Les copies ci-jointes.*
- Deux adjectifs : les deux varient. *des fillettes sourdes-muettes*.
- Adjectif pris comme adverbe : invariable. *des enfants nouveau-nés, des gens court-vêtus*. *Ils chantent faux. Ces sacs coûtent cher.*
- *possible* : invariable après *le plus, le moins*. *le moins de fautes possible*.
> *cher* après *coûter* ou *payer* : jamais d'accord.`,
    `
« une … -heure » (demi) >> demi
« trois heures et … » (demi) >> demie
« Il marche … -pieds. » (nu) >> nu
« Il marche pieds … » (nu) >> nus
« midi et … » (demi) >> demi
« Vous trouverez les pièces … » (ci-joint) >> ci-jointes
« … les pièces demandées. » (ci-joint) >> Ci-joint
« Ces voitures coûtent … » (cher) >> cher
« Ces voitures sont … » (cher) >> chères
« Fais le moins d'erreurs … » (possible) >> possible
« des filles … -nées » (nouveau) >> nouveau`,
  ),
  lecon(
    "pronoms",
    "Les pronoms",
    `
Sorte | Exemples
personnels | je, me, moi, lui, leur, eux
possessifs | le mien, la sienne, les nôtres
démonstratifs | ce, ceci, cela, celui, celle, ceux
relatifs | qui, que, quoi, dont, où, lequel
interrogatifs | qui ? que ? lequel ?
indéfinis | on, chacun, personne, rien, quelqu'un
- *notre, votre* (déterminants) sans accent ; *le nôtre, le vôtre* (pronoms) avec accent.
- *celui, celle, ceux* appellent une suite : *celui-ci*, *celui de Paul*, *celui qui parle*.
- *chacun* est toujours singulier : *chacun a son livre*.
- Ordre à l'impératif : *donne-le-moi*, *dites-le-lui*. Avec non : *ne me le donne pas*.
> Accent sur *nôtre* quand il y a *le, la, les* devant.`,
    `
« C'est … maison. » (à nous) >> notre
« Cette maison est la … » (à nous) >> nôtre
« Votre avis et le … » (à nous) >> nôtre
« Ce livre est … de Paul. » >> celui
« Ces chaussures sont … de ma sœur. » >> celles
Choisis || Chacun a pris son sac. | Chacun ont pris leur sac. | Chacuns a pris son sac.
Choisis || Donne-le-moi. | Donne-moi le. | Donne-moi-le.
Choisis || Dis-le-lui. | Dis-lui le. | Dis lui-le.
« Dont » est un pronom || relatif | possessif | personnel
« Personne n'est venu » : personne est || un pronom indéfini | un nom | un déterminant`,
  ),
  lecon(
    "relatifs",
    "qui, que, dont, où, lequel",
    `
- *qui* : sujet. *L'homme qui parle.*
- *que* : COD. *Le livre que je lis.*
- *dont* : remplace un complément avec *de*. *Le livre dont je parle* (parler de).
- *où* : lieu ou temps. *La ville où je vis.*
- *lequel* et ses formes après une préposition : *la chaise sur laquelle je suis assis*. *à + lequel* = *auquel*, *de + lequel* = *duquel*.
- *ce dont* : *Voilà ce dont j'ai besoin.*
- Pas de doublon : *C'est de lui que je parle*, ou *c'est lui dont je parle*. Jamais « de lui dont ».
- *quoi* après une préposition et *ce* : *ce à quoi je pense, ce sur quoi je compte*. Lieu : *d'où, par où, là où*.
> Cherche le verbe et sa préposition : *avoir besoin de*, donc *dont*.`,
    `
« Le film … je parle est ancien. » >> dont
« L'outil … j'ai besoin » >> dont
« L'ami … m'a aidé » >> qui
« La lettre … j'ai écrite » >> que
« Le village … je suis né » >> où
« La raison pour … il part » >> laquelle
« Le projet … je pense » (penser à) >> auquel
« Les amis avec … je joue » >> lesquels ~ qui
Choisis || C'est de toi que je parle. | C'est de toi dont je parle. | C'est toi que je parle.
Choisis || la façon dont il parle | la façon qu'il parle | la façon que il parle
« C'est tout ce … je me souviens. » >> dont
« Voilà ce à … je pense. » >> quoi
« Le pays d'… il vient » >> où`,
  ),
  lecon(
    "y_en",
    "Les pronoms « en » et « y »",
    `
- *en* remplace *de* + une chose, ou une quantité : *J'en parle. J'en veux trois.*
- *y* remplace *à* + une chose, ou un lieu : *J'y pense. J'y vais.*
- Pour une personne : *de lui, à elle*. *Je pense à elle. Je me souviens de lui.*
- À l'impératif, on ajoute un *s* pour la liaison : *vas-y, parles-en, manges-en*. Mais *va en chercher*.
- Pas de doublon : *J'en ai besoin*, jamais « j'en ai besoin de ça ».
> *Va*, sans s ; *vas-y*, avec s : c'est l'oreille qui commande.`,
    `
« Des mangues ? J'… veux deux. » >> en
« Abidjan ? J'… vais demain. » >> y
Choisis || Vas-y ! | Va-y ! | Va-z-y !
Choisis || Parles-en à ton père. | Parle-en à ton père. | Parle-z-en à ton père.
Choisis || Va chercher du pain. | Vas chercher du pain. | Vas-chercher du pain.
« Tu penses à ton examen ? Oui, j'… pense. » >> y
« Tu te souviens de ce jour ? Oui, je m'… souviens. » >> en
« Je pense à ma mère » devient || Je pense à elle. | J'y pense. | J'en pense.
Choisis || J'en ai besoin. | J'en ai besoin de ça. | J'y ai besoin.`,
  ),
  lecon(
    "sujet",
    "Le sujet et l'accord du verbe",
    `
- Trouve le sujet avec *Qui est-ce qui ?* devant le verbe. Le verbe s'accorde avec lui, *où qu'il soit*.
- Sujet *inversé* : *Dans la cour jouent les enfants.*
- Sujet *éloigné* : *Les livres de ma sœur sont neufs.*
- Pronom *écran* entre sujet et verbe : *Je les vois. Il nous parle.* On n'accorde pas avec *les* ou *nous*.
- Sujets de personnes différentes : 1re avant 2e avant 3e. *Toi et moi partons. Toi et lui partez.*
- *on* : toujours singulier.
> Relis chaque verbe et pose la question. C'est la faute la plus fréquente, et la plus facile à éviter.`,
    `
« Les élèves de la classe … » (chanter, présent) >> chantent
« Il les … » (regarder, présent) >> regarde
« Que … ces oiseaux ? » (chercher, présent) >> cherchent
« Toi et moi … » (partir, présent) >> partons
« Je vous … » (écouter, présent) >> écoute
« Au fond du sac … des papiers. » (traîner, présent) >> traînent ~ trainent
« Ta sœur et toi … » (venir, présent) >> venez
« On … bien ici. » (manger, présent) >> mange
« Ce que disent les voisins ne me … pas. » (gêner, présent) >> gêne
« La boîte de crayons … ouverte. » (être, présent) >> est
« Ils nous … » (attendre, présent) >> attendent`,
  ),
  lecon(
    "accords_verbe",
    "Accords difficiles du verbe",
    `
- *la plupart, beaucoup, trop, combien* : pluriel. *La plupart sont venus.*
- *une foule de, un groupe de* : singulier ou pluriel, selon l'idée. *la foule* seule : singulier.
- *plus d'un* : singulier. *moins de deux* : pluriel.
- Sujet *qui* : le verbe prend la personne de l'antécédent. *C'est moi qui ai raison. C'est nous qui partons.*
- *ou, ni* : pluriel si les deux agissent, singulier si un seul le peut. *Paul ou Jean sera élu.*
- *tout, rien, personne* qui résume une liste : singulier. *Papiers, livres, tout brûla.*
- *c'est nous, c'est vous*, mais *ce sont eux*.
- *un des... qui* : pluriel. *un des hommes qui ont parlé*.
> *C'est moi qui ai*, jamais « c'est moi qui a ».`,
    `
« C'est moi qui … raison. » (avoir, présent) >> ai
« C'est vous qui … » (décider, présent) >> décidez
« La plupart des gens … tôt. » (dormir, présent) >> dorment
« Beaucoup de gens … hier. » || sont partis | est parti | ont parti
« Plus d'un … tenté. » (être, présent) >> est
« C'est toi qui … gagné. » (avoir, présent) >> as
« Amis, parents, tout le monde … » (rire, présent) >> rit
« … eux qui l'ont dit. » || Ce sont | C'est sont | Se sont
« Moins de deux heures … suffi. » (avoir, présent) >> ont
« La foule … » (applaudir, présent) >> applaudit
« C'est nous qui … » (chanter, présent) >> chantons`,
  ),
  lecon(
    "cod",
    "COD, COI, COS",
    `
- *COD* : verbe + *qui ?* ou *quoi ?* *Je lis un livre.* Je lis quoi ?
- *COI* : verbe + *à qui, à quoi, de qui, de quoi ?* *Je parle à Awa.*
- *COS* : second complément après un COD. *Je donne un livre à Awa.*
- Pronoms : COD *le, la, les, l'* ; COI *lui, leur, en, y*. *Je le vois. Je lui parle.*
- *me, te, nous, vous, se* : COD ou COI. Pose la question.
- Verbe *transitif* : il admet un complément d'objet. *Intransitif* : non (*dormir, naître*).
- Après *être*, ce n'est pas un COD, c'est un *attribut*.
> Remplace par *le* ou *lui* : *je le regarde* (COD), *je lui téléphone* (COI).`,
    `
« Je mange *une mangue* » : fonction ? || COD | COI | attribut
« Il parle *de son travail* » : fonction ? || COI | COD | complément du nom
« Awa est *infirmière* » : fonction ? || attribut du sujet | COD | COI
« Il offre un pagne *à sa mère* » : fonction ? || COS | COD | sujet
« Je *leur* écris » : leur est || COI | COD | sujet
« Je *les* aide » : les est || COD | COI | article
« Il *nous* obéit » : nous est || COI | COD | sujet
« Il *nous* regarde » : nous est || COD | COI | sujet
Quel verbe est intransitif ? || naître | lire | donner
« Je téléphone à Paul » devient « Je … téléphone » >> lui`,
  ),
  lecon(
    "complements",
    "Les autres compléments",
    `
- *Complément circonstanciel* : lieu, temps, manière, cause, but, moyen, conséquence, opposition. Souvent mobile et supprimable.
- *Cause* : *parce que, grâce à, à cause de*. *But* : *pour, afin de*. *Conséquence* : *si bien que, donc*.
- *Complément d'agent* : qui fait l'action au passif. *La lettre est écrite par Awa.*
- *Complément du nom* : *la porte de la maison, une tasse à café*.
- *Complément de l'adjectif* : *fier de son fils*.
- *Apposition* : *Abidjan, grande ville, ne dort pas.*
> *Grâce à* pour un bien, *à cause de* pour un mal.`,
    `
« Il part *demain* » : complément de || temps | lieu | but
« Il travaille *pour réussir* » : complément de || but | cause | temps
« Il est absent *parce qu'il est malade* » : complément de || cause | but | conséquence
« La souris est mangée *par le chat* » : fonction ? || complément d'agent | COD | sujet
« Le toit *de la maison* » : fonction ? || complément du nom | COI | attribut
« Fier *de son fils* » : fonction ? || complément de l'adjectif | complément du nom | COD
« Il écrit *avec soin* » : complément de || manière | lieu | cause
« … ton aide, j'ai réussi. » || Grâce à | À cause de | Malgré
« Il pleut tant *que la route est coupée* » : idée de || conséquence | cause | but
« Il sort *malgré la pluie* » : idée de || opposition | cause | but`,
  ),
  lecon(
    "pp_etre",
    "Participe passé avec être",
    `
- Avec *être*, le participe s'accorde avec le *sujet*. *Elles sont parties.*
- Au passif aussi : *Les lettres ont été écrites.* L'auxiliaire est *être*.
- Seul, il s'accorde comme un adjectif : *une porte fermée*.
- *été* ne s'accorde jamais. *Elles ont été malades.*
- Sujet *on* : accord avec le sens possible. *On est partis tôt.*
- *vous* pour une seule personne : singulier. *Madame, vous êtes attendue.*
- *étant donné, vu, excepté, passé, y compris* devant le nom : invariables. *Vu les circonstances.*
> Terminaison cachée : mets au féminin. *mise*, donc *mis* ; *écrite*, donc *écrit*.`,
    `
« Elle est … hier. » (arriver) >> arrivée
« Les colis ont été … » (livrer) >> livrés
« Mes sœurs sont … » (partir) >> parties
« Les fenêtres … » (fermer) >> fermées
« Elles ont … malades. » (être) >> été
« Madame, vous êtes … » (attendre) >> attendue
« … les circonstances, je reste. » (voir) >> Vu
« Mon père et ma mère sont … » (venir) >> venus
« La viande est … » (cuire) >> cuite
« Tous sont là, … les malades. » (excepter) >> excepté
Le participe masculin de « mettre » s'écrit >> mis`,
  ),
  lecon(
    "pp_avoir",
    "Participe passé avec avoir",
    `
- Avec *avoir*, il ne s'accorde *jamais avec le sujet*. *Elles ont mangé.*
- Il s'accorde avec le *COD placé avant* : *Les mangues que j'ai mangées.*
- COD après, ou pas de COD : invariable. *J'ai mangé des mangues.*
- Le COD placé avant est souvent *que, l', la, les, me, te, nous, vous*, ou *quel, combien de*.
- *lui, leur* sont COI : pas d'accord. *Je leur ai parlé.*
- Attention : *Combien de livres as-tu lus ?*
> Trois pas : trouve le participe, demande *qui ?* ou *quoi ?*, regarde si la réponse est *déjà écrite*. Oui : accorde.`,
    `
« Les lettres que j'ai … » (écrire) >> écrites
« J'ai … des lettres. » (écrire) >> écrit
« La robe qu'elle a … » (mettre) >> mise
« Elles ont … tard. » (dormir) >> dormi
« Ces photos, je les ai … » (prendre) >> prises
« Quelle faute as-tu … ? » (faire) >> faite
« Je leur ai … » (parler) >> parlé
« Combien de livres as-tu … ? » (lire) >> lus
« Ta mère, je l'ai … ce matin. » (voir) >> vue
« Les efforts qu'il a … » (fournir) >> fournis
« Awa a … la porte. » (ouvrir) >> ouvert
« La porte qu'Awa a … » (ouvrir) >> ouverte`,
  ),
  lecon(
    "pp_pronominal",
    "Participe passé des verbes pronominaux",
    `
- *Toujours pronominaux* (*s'enfuir, se souvenir, s'évanouir, s'absenter*) : accord avec le sujet. *Elles se sont enfuies.*
- *Se* est COD : accord. *Elle s'est lavée* (elle a lavé elle-même).
- *Se* est COI : pas d'accord. *Elles se sont parlé* (parler à). *Ils se sont succédé.*
- COD après : pas d'accord. *Elle s'est lavé les mains.* COD avant : accord. *Les mains qu'elle s'est lavées.*
- Jamais d'accord : *se plaire, se nuire, se rire, se succéder, se ressembler, se sourire, se suffire, se mentir, se parler, se rendre compte*.
> Remplace *être* par *avoir* : *elle a lavé quoi ?* Les mains, placé après : pas d'accord.`,
    `
« Elle s'est … les mains. » (laver) >> lavé
« Elle s'est … ce matin. » (laver) >> lavée
« Elles se sont … au téléphone. » (parler) >> parlé
« Ils se sont … dans la rue. » (rencontrer) >> rencontrés
« Les rois se sont … » (succéder) >> succédé
« Elle s'est … de l'heure. » (se souvenir) >> souvenue
« Elle s'est … compte de l'erreur. » (rendre) >> rendu
« Les filles se sont … » (s'évanouir) >> évanouies
« Ils se sont … des lettres. » (écrire) >> écrit
« Les lettres qu'ils se sont … » (écrire) >> écrites
« Ils se sont … » (plaire) >> plu`,
  ),
  lecon(
    "pp_cas",
    "Participe passé : les cas difficiles",
    `
- *fait* + infinitif : jamais d'accord. *La robe qu'elle a fait faire.*
- *laissé* + infinitif : l'usage permet de le laisser invariable. *Je les ai laissé partir* ou *laissés partir*.
- *vu, entendu* + infinitif : accord si le COD *fait l'action*. *La femme que j'ai vue tomber. La chanson que j'ai entendu chanter.*
- *en* comme COD : pas d'accord. *Des mangues, j'en ai mangé.*
- Verbes impersonnels : jamais d'accord. *La chaleur qu'il a fait. Les efforts qu'il a fallu.*
- *coûté, valu, pesé, couru, vécu* : pas d'accord pour une mesure. *Les mille francs que cela a coûté.* Accord au sens figuré : *les peines que cela m'a coûtées*.
> Demande : est-ce la femme qui tombe ? Oui : *vue*. Est-ce la chanson qui chante ? Non : *entendu*.`,
    `
« La maison qu'il a … construire » (faire) >> fait
« La femme que j'ai … tomber » (voir) >> vue
« La chanson que j'ai … chanter » (entendre) >> entendu
« Des lettres, j'en ai … » (recevoir) >> reçu
« Les efforts qu'il a … » (falloir) >> fallu
« Les deux mille francs que ce livre a … » (coûter) >> coûté ~ couté
« Les pleurs que cela m'a … » (coûter) >> coûtés ~ coutés
« Les enfants que j'ai … jouer » (regarder) >> regardés
« La tempête qu'il y a … » (avoir) >> eu
« Elle s'est … couper les cheveux. » (faire) >> fait
« Les cent mètres qu'il a … » (courir) >> couru`,
  ),
  lecon(
    "tout",
    "Tout, toute, tous, toutes",
    `
- *Déterminant* : s'accorde. *tout le jour, toute la nuit, tous les jours*.
- *Pronom* : *tous sont là, toutes rient, tout va bien*.
- *Adverbe* (= tout à fait) : invariable. *Ils sont tout contents.*
- Mais devant un adjectif *féminin* qui commence par une *consonne* ou un *h aspiré*, il s'accorde : *elles sont toutes contentes, toute honteuse*. Devant voyelle : *elle est tout étonnée*.
- *Nom* : *le tout, des touts*.
- *en tout cas, à tout moment, de tout temps, tout à coup* : singulier. *à toutes jambes, tous feux éteints* : pluriel.
> Remplace par *entièrement* : adverbe, donc invariable (sauf devant féminin à consonne).`,
    `
« … les élèves sont là. » >> Tous
« … la nuit » >> toute
« Ils sont … étonnés. » >> tout
« Elle est … petite. » >> toute
« Elle est … étonnée. » >> tout ~ toute
« … va bien. » >> Tout
« … mes sœurs chantent. » >> Toutes
« Elles sont … honteuses. » >> toutes
« Il s'enfuit à … jambes. » >> toutes
« en … cas » >> tout
« Ils ont … mangé » (chaque plat) >> tout`,
  ),
  lecon(
    "meme_quelque",
    "même, quelque, quel que, tel",
    `
- *même* adjectif : s'accorde. *les mêmes robes, eux-mêmes*. *même* adverbe (= aussi) : invariable. *Même les grands pleurent.*
- *nous-même* : une seule personne ; *nous-mêmes* : plusieurs.
- *quelque* + nom : *quelques amis* (plusieurs), *quelque temps* (un certain).
- *quelque* = environ : invariable. *quelque cent personnes*.
- *quel que* + *être* au subjonctif : deux mots, accord avec le sujet. *Quelles que soient tes raisons.*
- *tel* s'accorde avec ce qui suit, *tel que* avec ce qui précède. *des fruits tels que la mangue*.
- *quelquefois* = parfois. *quelques fois* = plusieurs fois.
> Devant *soit, soient, fût* : deux mots, *quel que*.`,
    `
« Ils ont les … idées. » >> mêmes
« … les enfants le savent. » (aussi) >> Même
« Ils l'ont fait eux- … » >> mêmes
« … soient tes raisons » >> Quelles que
« … soit ton choix » >> Quel que
« Il a … amis fidèles. » >> quelques
« Il y avait … deux cents personnes. » (environ) >> quelque
« Je l'ai vu il y a … temps. » >> quelque
« des villes … que Bouaké » (tel) >> telles
« Il vient … » (parfois) || quelquefois | quelques fois | quelque fois
« … soient les risques » >> Quels que`,
  ),
  lecon(
    "adverbes",
    "Les adverbes en -ment",
    `
- Règle : *féminin + ment*. *lente, lentement ; douce, doucement*.
- Adjectif en voyelle : *masculin + ment*. *poliment, vraiment, absolument*.
- *-ant* donne *-amment* : *constant, constamment*. *-ent* donne *-emment* : *prudent, prudemment*. On dit « amant » dans les deux cas.
- Avec *é* : *précisément, énormément, profondément, aveuglément, intensément*.
- Avec circonflexe : *assidûment, crûment, dûment, goulûment*. 
- À part : *bref, brièvement ; gentil, gentiment ; traître, traîtreusement ; lent, lentement ; présent, présentement*.
> Regarde l'adjectif : *évid-ent*, *évid-emment* ; *brill-ant*, *brill-amment*.`,
    `
Adverbe formé sur « prudent » >> prudemment
Adverbe formé sur « constant » >> constamment
Adverbe formé sur « évident » >> évidemment
Adverbe formé sur « poli » >> poliment
Adverbe formé sur « doux » >> doucement
Adverbe formé sur « gentil » >> gentiment
Adverbe formé sur « bref » >> brièvement
Adverbe formé sur « récent » >> récemment
Adverbe formé sur « courant » >> couramment
Adverbe formé sur « énorme » >> énormément
Adverbe formé sur « lent » >> lentement
Adverbe formé sur « assidu » >> assidûment ~ assidument`,
  ),
  lecon(
    "adj_verbal",
    "Participe présent ou adjectif verbal",
    `
- *Participe présent* : une action, invariable. *des enfants obéissant à leur mère*.
- *Adjectif verbal* : une qualité, il s'accorde. *des enfants obéissants*.
- L'orthographe change parfois :
Participe | Adjectif
fatiguant | fatigant
provoquant | provocant
convainquant | convaincant
négligeant | négligent
différant | différent
précédant | précédent
excellant | excellent
équivalant | équivalent
- *Gérondif* : *en* + participe présent. *Il chante en marchant.*
- Encore quelques paires : *communiquant, communicant ; divergeant, divergent ; convergeant, convergent ; influant, influent ; adhérant, adhérent*.
> Mets au féminin : *des histoires amusantes*, c'est un adjectif. Avec un complément ou *ne... pas*, c'est un participe.`,
    `
« des filles … » (souriant, qualité) >> souriantes
« des filles … à leur mère » (sourire, action) >> souriant
« un argument … » || convaincant | convainquant | convaincquant
« En … ses amis, il a gagné. » || convainquant | convaincant | convainquent
« le mois … » || précédent | précédant | précèdent
« la nuit … le départ » (avant) || précédant | précédent | précédente
« un élève … » (qui ne fait pas attention) || négligent | négligeant | négligeent
« des efforts … » (fatiguer) >> fatigants
« des poids … » (égaux) || équivalents | équivalants | équivalant
« Les eaux … des rochers » (descendre, action) >> descendant
« Il siffle en … » (travailler) >> travaillant
« une chambre … avec la salle » (qui communique, action) || communiquant | communicant | communicante
« des avis … » || divergents | divergeants | divergeant`,
  ),
  lecon(
    "negation",
    "La négation",
    `
- Deux mots : *ne... pas, plus, jamais, rien, personne, aucun, guère, que*. À l'écrit, le *ne* est obligatoire.
- *On n'a rien vu* : après *on*, le n' ne s'entend pas, mais il s'écrit.
- *ne... que* = seulement. *Il ne boit que de l'eau.*
- Infinitif : les deux mots devant. *Ne pas fumer.* *pour ne pas tomber*, jamais « pour pas que ».
- *ni... ni* avec *ne* : *Il n'est ni grand ni petit.* On n'ajoute pas *pas*.
- *ne explétif* : il ne nie rien. *Je crains qu'il ne pleuve. Avant qu'il ne parte.* On peut l'enlever.
- *sans* exclut *pas* : *sans rien dire*.
> Essaie avec *je* : *je n'ai rien*, donc *on n'a rien*.`,
    `
Choisis || On n'entend rien. | On entend rien. | On n'entends rien.
Choisis || Il ne mange que du riz. | Il mange que du riz. | Il ne mange seulement que du riz.
Choisis || pour qu'il ne tombe pas | pour pas qu'il tombe | pour ne pas qu'il tombe
Choisis || Il n'est ni grand ni petit. | Il n'est pas ni grand ni petit. | Il est ni grand ni petit.
« Je crains qu'il … pleuve » : le petit mot facultatif est >> ne
« Avant qu'il ne parte » : a-t-il un sens négatif ? || Non | Oui | Seulement à l'oral
« Il ne vient plus » veut dire || Il venait avant. | Il viendra davantage. | Il n'est jamais venu.
Choisis || Ne pas toucher. | Ne toucher pas. | Pas toucher.
« Je … ai aucune idée. » >> n'
Choisis || Personne ne m'attend. | Personne m'attend. | Personne ne m'attend pas.`,
  ),
  lecon(
    "propositions",
    "Phrases et propositions",
    `
- *Phrase simple* : un verbe conjugué. *Complexe* : plusieurs, donc plusieurs propositions.
- *Juxtaposées* : une virgule. *Coordonnées* : *et, mais, car...* *Subordonnée* : elle dépend d'une principale.
Subordonnée | Mot de départ | Exemple
relative | qui, que, dont, où | l'ami *qui m'aide*
complétive | que | je sais *qu'il vient*
circonstancielle | quand, si, parce que | je sors *quand il pleut*
interrogative indirecte | si, quand, où | je demande *s'il vient*
- *Relative* : elle complète un *nom*. *Complétive* : elle complète un *verbe*.
- *Infinitive* : *j'entends les oiseaux chanter*. *Participiale* : *la pluie cessant, il partit*.
> *que* après un nom : relative. *que* après un verbe : complétive.`,
    `
« Je pense *qu'il dort* » : la subordonnée est || complétive | relative | circonstancielle
« Le livre *que je lis* » : la subordonnée est || relative | complétive | interrogative
« Je sors *quand il fait beau* » : la subordonnée est || circonstancielle | relative | complétive
« Je demande *s'il vient* » : la subordonnée est || interrogative indirecte | relative | circonstancielle de but
« Il pleut, je reste » : les propositions sont || juxtaposées | coordonnées | subordonnées
« Il pleut et je reste » : les propositions sont || coordonnées | juxtaposées | subordonnées
Combien de propositions : « Je crois que tu sais où il est » ? || Trois | Deux | Quatre
« J'entends *les oiseaux chanter* » : la proposition est || infinitive | relative | participiale
Une relative complète || un nom | un verbe | un adverbe
Une phrase simple contient || un seul verbe conjugué | aucun complément | deux propositions`,
  ),
  lecon(
    "ponctuation",
    "La ponctuation",
    `
- *Virgule* : elle sépare une liste, isole un complément en tête, un mot mis à part. *Ce matin, il pleut.*
- Jamais de virgule entre le *sujet et le verbe*, ni entre le *verbe et son COD*.
- Devant *mais, car, donc, or* : souvent une virgule. Devant *et, ou, ni* : en général non.
- *Point-virgule* : deux idées liées. *Deux points* : explication, liste, paroles.
- *Guillemets* français : *« »* avec des espaces à l'intérieur.
- En français, espace *avant* *: ; ! ?*, pas avant la virgule ni le point.
- La virgule change le sens : *Les élèves, fatigués, dorment* (tous). *Les élèves fatigués dorment* (certains).
- *Points de suspension* : trois, jamais après *etc.*
> « Et si on mangeait, les enfants ? » La virgule sauve des vies.`,
    `
Choisis || Le chien de Paul dort. | Le chien de Paul, dort. | Le chien, de Paul dort.
Choisis || Ce matin, il pleut. | Ce matin il, pleut. | Ce matin il pleut,
Quel signe annonce une explication ? || Les deux points | Le point | Les parenthèses seules
En français, on met une espace avant || le point d'interrogation | la virgule | le point
« Les joueurs, blessés, sortent » veut dire || Tous sont blessés | Certains sont blessés | Aucun n'est blessé
Choisis || des livres, des cahiers, etc. | des livres, des cahiers, etc… | des livres des cahiers, etc..
Choisis || Il est petit, mais fort. | Il est, petit mais fort. | Il est petit mais, fort.
Combien de points de suspension ? || Trois | Deux | Quatre
Quel signe sépare deux idées liées, sans point ? || Le point-virgule | Le tiret | L'apostrophe
Les paroles d'un personnage se mettent entre || guillemets | crochets | barres`,
  ),
  lecon(
    "tournures",
    "Tournures : dis, ne dis pas",
    `
Ne dis pas | Dis
aller au coiffeur | aller chez le coiffeur
la voiture à Paul | la voiture de Paul
malgré que | bien que, malgré + nom
si j'aurais su | si j'avais su
de façon à ce que | de façon que
comme même | quand même
en vélo | à vélo, à moto
il s'en est rappelé | il se l'est rappelé
au final | finalement, à la fin
suite à | à la suite de
je vais au docteur | je vais chez le docteur
- *À* pour un moyen que l'on enfourche (*à pied, à vélo, à cheval*), *en* si l'on est dedans (*en voiture, en train*).
- *partir pour*, pas « partir à ». *aimer mieux*, *préférer X à Y*.
> *Les si n'aiment pas les -rais.*`,
    `
Choisis || Je vais chez le coiffeur. | Je vais au coiffeur. | Je vais à coiffeur.
Choisis || la moto de mon frère | la moto à mon frère | la moto mon frère
Choisis || Si j'avais su, je serais venu. | Si j'aurais su, je serais venu. | Si j'avais su, je serai venu.
Choisis || Bien qu'il pleuve, je sors. | Malgré qu'il pleut, je sors. | Bien qu'il pleut, je sors.
Choisis || Il est venu quand même. | Il est venu comme même. | Il est venu quant même.
Choisis || Je viens à vélo. | Je viens en vélo. | Je viens avec vélo.
Choisis || Je pars pour Paris. | Je pars à Paris. | Je pars sur Paris. ## Usage soigné. « Partir à » s'entend beaucoup, mais les grammaires le déconseillent.
Choisis || Je préfère le thé au café. | Je préfère le thé que le café. | Je préfère mieux le thé.
Choisis || Il vaut mieux partir. | Il faut mieux partir. | Il veut mieux partir.
Choisis || après qu'il est parti | après qu'il soit parti | après qu'il soye parti
Choisis || Ils ont eu dix euros chacun. | Ils ont eu dix euros chaque. | Ils ont eu dix euros chacuns.`,
  ),
  lecon(
    "indirect",
    "Discours direct et indirect",
    `
- *Direct* : les paroles exactes, entre guillemets. *Il dit : « Je pars. »*
- *Indirect* : une subordonnée, sans guillemets. *Il dit qu'il part.*
- Verbe d'introduction au *passé* : les temps reculent.
Direct | Indirect au passé
présent | imparfait
passé composé | plus-que-parfait
futur | conditionnel présent
impératif | de + infinitif
aujourd'hui | ce jour-là
demain | le lendemain
hier | la veille
ici | là
- Question : *est-ce que* devient *si* ; *qu'est-ce que* devient *ce que*. Pas de point d'interrogation, pas d'inversion.
> *Il a dit : « Je viendrai. »* donc *Il a dit qu'il viendrait.*`,
    `
Il a dit : « Je pars. » donc : Il a dit qu'il … >> partait
Il a dit : « Je viendrai. » donc : Il a dit qu'il … >> viendrait
Il a dit : « J'ai fini. » donc : Il a dit qu'il … fini. >> avait
Il a dit : « Sors ! » donc : Il m'a dit … sortir. >> de
« Demain » devient || le lendemain | la veille | ce jour-là
« Hier » devient || la veille | le lendemain | avant-hier
Choisis || Je me demande ce qu'il fait. | Je me demande qu'est-ce qu'il fait. | Je me demande que fait-il ?
Choisis || Il demande si tu viens. | Il demande est-ce que tu viens. | Il demande si tu viens ?
Choisis || Dis-moi où tu vas. | Dis-moi où vas-tu. | Dis-moi où est-ce que tu vas ?
« Aujourd'hui » devient || ce jour-là | le lendemain | la veille`,
  ),
  lecon(
    "duree",
    "Dire le temps : depuis, pendant, il y a, en, pour",
    `
Mot | Sens | Exemple
depuis | commencé avant, dure encore | *J'habite ici depuis dix ans.*
il y a | un moment du passé, terminé | *Il est parti il y a dix ans.*
pendant | durée entière, finie | *J'ai attendu pendant une heure.*
en | temps nécessaire pour finir | *Il a fini en une heure.*
pour | durée prévue | *Il part pour un mois.*
dans | moment à venir | *Je pars dans une heure.*
- *depuis* avec le *présent* si l'action continue ; avec le passé composé si elle est négative ou un résultat : *Je ne l'ai pas vu depuis lundi.*
- *dès* : à partir de, sans attendre. *Dès lundi, je commence.*
- *jusqu'à* : la fin. *jusqu'au soir*.
> Ça continue ? *depuis* + présent. C'est fini ? *il y a* ou *pendant* + passé.`,
    `
« J'étudie le français … deux ans, et je continue. » || depuis | il y a | pendant
« Il est mort … dix ans. » || il y a | depuis que | dans
« J'ai lu ce livre … deux jours : fini ! » || en | depuis | dans
« Hier, j'ai marché … trois heures. » || pendant | depuis | dans
« Je reviens … cinq minutes, attends-moi. » || dans | depuis | il y a
« Elle part en stage … six mois » (durée prévue) || pour | depuis | il y a
Choisis || Je vis ici depuis 2010. | J'ai vécu ici depuis 2010 encore. | Je vis ici il y a 2010.
« … lundi, je me lève à cinq heures. » (à partir de) || Dès | Pendant | Il y a
« J'habite ici depuis dix ans » : l'action || continue | est finie | va commencer`,
  ),
  lecon(
    "liens",
    "Relier les idées : cause, conséquence, but, opposition",
    `
Lien | Mots
cause | parce que, car, puisque, comme, en effet, grâce à, à cause de
conséquence | donc, alors, c'est pourquoi, si bien que, par conséquent
but | pour que, afin que, afin de, de peur que
opposition | mais, cependant, pourtant, en revanche, alors que
concession | bien que, quoique, malgré, même si
condition | si, à condition que, à moins que, pourvu que
- *car* ne commence pas une phrase. *Comme* se met en tête. *Puisque* : la cause est déjà connue.
- *même si* + *indicatif*, *bien que* + *subjonctif*.
- *pour que* si les sujets sont différents, *pour* + infinitif si c'est le même.
- Un texte clair : *d'abord, ensuite, enfin*.
> *malgré* + nom, *bien que* + verbe.`,
    `
« … il pleuvait, je suis resté. » (en tête de phrase) || Comme | Car | Donc
« Il est tard, … je rentre. » || donc | car | bien que
« Je travaille … réussir. » || pour | pour que | parce que
« Je te le dis … tu saches. » || pour que | pour | afin de
« … il soit riche, il se plaint. » || Bien que | Même si | Malgré
« … il est riche, il se plaint. » || Même si | Bien que | Quoique
« … la pluie, nous sortons. » || Malgré | Bien que | Même si
« Il aime le thé ; … , il déteste le café. » || en revanche | par conséquent | en effet
Quel mot dit une conséquence ? || c'est pourquoi | parce que | afin que
Quel mot dit une cause ? || puisque | si bien que | cependant
« Viens, … tu sois à l'heure. » (condition) || pourvu que | parce que | si bien que`,
  ),
];
