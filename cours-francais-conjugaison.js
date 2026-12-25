/* Cours de conjugaison. Aux questions écrites s'ajoutent des formes tirées au hasard : { t: temps, v: verbes, n: nombre }. */
const CONJUGAISON = [
  lecon(
    "groupes",
    "Groupes, radical, terminaison",
    `
- *1er groupe* : infinitif en *-er*, sauf *aller*.
- *2e groupe* : *-ir* avec *-issant*. *finir, finissant*.
- *3e groupe* : tous les autres. *partir (partant), voir, rendre, aller*.
- *Radical* : le début, qui porte le sens. *Terminaison* : la fin, qui dit la personne et le temps.
- Six modes : *indicatif, subjonctif, impératif, conditionnel* (souvent rangé dans l'indicatif), *infinitif, participe*.
Personne | Marque fréquente
tu | -s (sauf *veux, peux, vaux* : -x)
nous | -ons, -mes
vous | -ez, -tes
ils | -nt
> *tu* : toujours *s* ou *x*. C'est la règle la plus sûre de la conjugaison. Seul l'impératif y échappe (*mange, va*).`,
    `
« Finir » est du || 2e groupe | 1er groupe | 3e groupe
« Partir » est du || 3e groupe | 2e groupe | 1er groupe
« Aller » est du || 3e groupe | 1er groupe | 2e groupe
« Grandir » est du || 2e groupe | 3e groupe | 1er groupe
Quel participe prouve le 2e groupe ? || -issant | -ant seul | -é
Avec « tu », le verbe finit presque toujours par || s | t | e
Avec « ils », le verbe finit par || -nt | -ns | -ez
Trouve l'infinitif de « nous cousons » >> coudre
Trouve l'infinitif de « ils peignent » (un tableau) >> peindre
Trouve l'infinitif de « il vainc » >> vaincre`,
  ),
  lecon(
    "present1",
    "Présent : 1er et 2e groupes",
    `
Personne | chanter | finir
je | chant*e* | fin*is*
tu | chant*es* | fin*is*
il | chant*e* | fin*it*
nous | chant*ons* | fin*issons*
vous | chant*ez* | fin*issez*
ils | chant*ent* | fin*issent*
- *-cer* : ç devant o. *nous plaçons*. *-ger* : ge devant o. *nous mangeons*.
- *-ier, -uer, -ouer* : le e reste. *je crie, il joue, je continue*.
- Le présent dit aussi une vérité générale, une habitude, un futur proche.
> Verbe en *-er* : jamais de s à *je*. *je crie, j'étudie, je joue*.`,
    `
« J'… la leçon. » (étudier) >> étudie
« Tu … la radio. » (écouter) >> écoutes
« Nous … tôt. » (commencer) >> commençons
« Elle … ses amis. » (remercier) >> remercie
« Le soleil se lève à l'est » : ce présent dit || une vérité générale | une habitude | un ordre
« Je pars dans une heure » : ce présent dit || un futur proche | un passé | une vérité générale`,
    {
      t: ["pr"],
      v: [
        "chanter",
        "manger",
        "commencer",
        "finir",
        "choisir",
        "réussir",
        "étudier",
        "oublier",
        "créer",
        "nager",
        "placer",
        "obéir",
      ],
      n: 6,
    },
  ),
  lecon(
    "present3",
    "Présent : 3e groupe",
    `
Famille | Terminaisons | Exemple
la plupart | s, s, t | je pars, il part
-dre | ds, ds, d | je rends, il rend
-tre (mettre, battre) | ts, ts, t | je mets, il met
pouvoir, vouloir, valoir | x, x, t | je peux, il peut
cueillir, ouvrir, offrir, souffrir | e, es, e | j'ouvre, il ouvre
- *-tir* comme *partir, sentir, mentir* : le t disparaît à *je, tu*. *je sens, tu mens*.
- *vêtir* garde son t : *je vêts*. 
- *nous* et *vous* : *-ons, -ez*. Sauf *vous dites, vous faites, vous êtes*.
> *vaincre* : *il vainc*, sans t. *rompre* : *il rompt*, avec t.`,
    `
Choisis || vous dites | vous disez | vous disiez
Choisis || vous faites | vous faisez | vous faîtes
« Il … la vérité. » (vaincre, présent) >> vainc
« Tu … la porte. » (ouvrir, présent) >> ouvres`,
    {
      t: ["pr"],
      v: [
        "partir",
        "sentir",
        "rendre",
        "attendre",
        "mettre",
        "battre",
        "pouvoir",
        "vouloir",
        "valoir",
        "ouvrir",
        "offrir",
        "cueillir",
        "dormir",
        "servir",
        "lire",
        "écrire",
        "suivre",
        "vivre",
        "perdre",
        "interrompre",
      ],
      n: 8,
    },
  ),
  lecon(
    "indre",
    "Verbes en -indre, -soudre, -aître",
    `
- *-indre* et *-soudre* perdent le *d* : *je crains, il craint ; je résous, il résout*.
- Au pluriel, *-indre* prend *gn* : *nous craignons, ils peignent, vous joignez*.
- *résoudre* : *nous résolvons*. *coudre* et *moudre* gardent le d : *il coud, il moud*. *nous cousons, nous moulons*.
- *-aître, -oître* : accent circonflexe sur le i *devant t*. *il connaît, je connais*. L'orthographe de 1990 permet *il connait*.
- *croître* garde l'accent partout où on le confondrait avec *croire* : *je croîs, il croît*.
> *peindre* perd son d et gagne gn : *il peint, ils peignent*.`,
    `
Choisis || il résout | il résoud | il résous
Choisis || il peint | il peind | il peins
Choisis || il coud | il cout | il couds
« Il … la peur. » (craindre, présent) >> craint`,
    {
      t: ["pr", "im", "sp"],
      v: ["craindre", "peindre", "joindre", "résoudre", "coudre", "moudre", "connaître", "naître"],
      n: 8,
    },
  ),
  lecon(
    "yer",
    "Verbes en -yer, -eler, -eter, e…er, é…er",
    `
- *-oyer, -uyer* : y devient i devant e muet. *je nettoie, il essuie*. *-ayer* : les deux. *je paie, je paye*.
- *envoyer* : futur *j'enverrai*.
- *-eler, -eter* : on double pour *appeler, jeter* et leurs familles. *j'appelle, je jette*. Les autres prennent è : *j'achète, il gèle, il pèle*.
- *e* + consonne + *er* : è devant e muet. *lever, je lève*.
- *é* + consonne + *er* : è devant une finale muette. *céder, je cède*. Au futur classique : *je céderai* (1990 : *cèderai*).
> *appeler* : quand on entend « è », deux l. *nous appelons* : un seul.`,
    `
Choisis || nous appelons | nous appellons | nous apelons
Choisis || j'achète | j'achette | j'achete
Choisis || il essuie | il essuye | il essuit
« J'… un message demain. » (envoyer, futur) >> enverrai`,
    {
      t: ["pr", "fu", "sp"],
      v: [
        "essuyer",
        "payer",
        "envoyer",
        "appeler",
        "rappeler",
        "jeter",
        "acheter",
        "lever",
        "geler",
        "céder",
        "espérer",
        "ennuyer",
      ],
      n: 8,
    },
  ),
  lecon(
    "auxiliaires",
    "être, avoir, aller, faire, dire",
    `
Personne | être | avoir | aller | faire
je | suis | ai | vais | fais
tu | es | as | vas | fais
il | est | a | va | fait
nous | sommes | avons | allons | faisons
vous | êtes | avez | allez | faites
ils | sont | ont | vont | font
- *nous faisons* se dit « fesons » mais s'écrit *ai*. *faisant* aussi.
- *dire* : *vous dites*, *vous redites*. Mais *vous contredisez, vous interdisez, vous médisez, vous prédisez*.
- Subjonctif : *que je sois, que j'aie, que j'aille, que je fasse*.
> *qu'il ait* et *qu'il soit* : les deux seuls subjonctifs en *t* au singulier.`,
    `
Choisis || vous contredisez | vous contredites | vous contredisiez
« Il faut que j'… du courage. » (avoir) >> aie
« Il faut qu'il … raison. » (avoir) >> ait`,
    { t: ["pr", "im", "fu", "sp", "ip", "ps"], v: ["être", "avoir", "aller", "faire", "dire"], n: 9 },
  ),
  lecon(
    "pouvoir",
    "pouvoir, vouloir, devoir, savoir, voir, recevoir",
    `
Personne | pouvoir | savoir | devoir | voir
je | peux | sais | dois | vois
il | peut | sait | doit | voit
nous | pouvons | savons | devons | voyons
ils | peuvent | savent | doivent | voient
- Futur : *je pourrai, je voudrai, je devrai, je saurai, je verrai, je recevrai*. Deux r à *pourrai* et *verrai*.
- *prévoir* : *je prévoirai* ; *pourvoir* : *je pourvoirai*.
- *recevoir, apercevoir* : ç devant o et u. *je reçois, aperçu*.
- Impératif de *savoir* : *sache* ; de *vouloir*, forme polie : *veuillez*.
> *Puis-je ?* et jamais « peux-je ».`,
    `
Forme polie : « … entrer. » (vouloir, impératif, vous) >> Veuillez
Choisis || je pourrai | je pourai | je pouvrai
Choisis || je prévoirai | je préverrai | je prévoierai`,
    {
      t: ["pr", "fu", "im", "sp"],
      v: ["pouvoir", "vouloir", "devoir", "savoir", "voir", "recevoir", "apercevoir", "prévoir", "valoir"],
      n: 9,
    },
  ),
  lecon(
    "venir",
    "venir, tenir, prendre, mettre et leurs familles",
    `
- *venir, tenir* : *je viens, nous venons, ils viennent*. Deux n quand on entend « è ». Futur : *je viendrai*. Passé simple : *je vins, nous tînmes*.
- *prendre* : *je prends, nous prenons, ils prennent*. Passé simple : *je pris*. Participe : *pris*.
- *mettre* : *je mets, il met, nous mettons*. Passé simple : *je mis*. Participe : *mis*.
- Familles : *devenir, obtenir, retenir, comprendre, apprendre, permettre, promettre*. Elles se conjuguent pareil.
- *venir* et sa famille prennent *être*, sauf *prévenir, convenir (plaire), subvenir*. *tenir* prend *avoir*.
> Apprends quatre verbes, tu en sais cinquante.`,
    `
Choisis || ils prennent | ils prènent | ils prenent
« Il … de partir. » (venir, présent) >> vient
« Nous … parole. » (tenir, futur) >> tiendrons`,
    {
      t: ["pr", "ps", "fu", "sp", "pc"],
      v: ["venir", "devenir", "tenir", "obtenir", "prendre", "comprendre", "mettre", "permettre"],
      n: 9,
    },
  ),
  lecon(
    "imparfait",
    "L'imparfait",
    `
- Radical : *nous* du présent, sans -ons. *nous finissons, je finissais*. Seule exception : *être, j'étais*.
- Terminaisons : *ais, ais, ait, ions, iez, aient*. Pour tous les verbes.
- Attention au *i* de *nous, vous* : *nous criions, vous payiez, nous travaillions, vous gagniez*.
- *-cer, -ger* : *je lançais, nous lancions ; je mangeais, nous mangions*.
- Emplois : description, habitude, action en cours, politesse (*je voulais vous demander*), hypothèse après *si*.
> *hier, nous criions* : le i du verbe et le i du temps. Compte-les.`,
    `
« Hier, nous … » (crier) >> criions
« Avant, vous … bien. » (travailler) >> travailliez
« Chaque soir, il lisait » : cet imparfait dit || une habitude | une action soudaine | un futur
« Si j'… riche… » (être) >> étais`,
    {
      t: ["im"],
      v: [
        "manger",
        "commencer",
        "étudier",
        "oublier",
        "payer",
        "travailler",
        "gagner",
        "finir",
        "voir",
        "croire",
        "rire",
        "faire",
        "dire",
        "prendre",
        "craindre",
        "placer",
        "nager",
      ],
      n: 8,
    },
  ),
  lecon(
    "ps1",
    "Passé simple en -a et en -i",
    `
Personne | chanter | finir, rendre
je | chant*ai* | fin*is*
tu | chant*as* | fin*is*
il | chant*a* | fin*it*
nous | chant*âmes* | fin*îmes*
vous | chant*âtes* | fin*îtes*
ils | chant*èrent* | fin*irent*
- En *-a* : tous les verbes en -er, *aller* compris.
- En *-i* : le 2e groupe et beaucoup du 3e. *je pris, je mis, je vis, je fis, je dis, je partis, j'écrivis, je naquis, je vainquis*.
- *je chantai* (passé simple, une fois), *je chantais* (imparfait, durée).
- Le circonflexe est obligatoire à *nous* et *vous*.
> Remplace *je* par *il* : *il chanta*, donc *je chantai* ; *il chantait*, donc *je chantais*.`,
    `
« Soudain, je … un cri. » (pousser) || poussai | poussais | poussé
« Chaque matin, je … du pain. » (acheter) || achetais | achetai | acheté`,
    {
      t: ["ps"],
      v: [
        "chanter",
        "manger",
        "commencer",
        "aller",
        "finir",
        "prendre",
        "mettre",
        "voir",
        "faire",
        "dire",
        "partir",
        "écrire",
        "naître",
        "vaincre",
        "rendre",
        "craindre",
        "conduire",
        "acquérir",
      ],
      n: 9,
    },
  ),
  lecon(
    "ps2",
    "Passé simple en -u et en -in",
    `
Personne | vouloir | venir
je | voul*us* | v*ins*
tu | voul*us* | v*ins*
il | voul*ut* | v*int*
nous | voul*ûmes* | v*înmes*
vous | voul*ûtes* | v*întes*
ils | voul*urent* | v*inrent*
- En *-u* : *être (je fus), avoir (j'eus), pouvoir, vouloir, savoir, devoir, recevoir, croire, boire, lire, vivre (je vécus), courir, mourir, connaître, plaire, résoudre, conclure*.
- En *-in* : seulement *venir, tenir* et leurs familles.
- *il fut* (passé simple) mais *qu'il fût* (subjonctif imparfait).
> *je courus, je mourus* : un seul r au passé simple.`,
    `
« Il … malade toute la nuit. » || fut | fût | fus
« Ils … peur. » (avoir, passé simple) >> eurent`,
    {
      t: ["ps"],
      v: [
        "être",
        "avoir",
        "pouvoir",
        "vouloir",
        "savoir",
        "devoir",
        "recevoir",
        "croire",
        "boire",
        "lire",
        "vivre",
        "courir",
        "mourir",
        "connaître",
        "venir",
        "tenir",
        "devenir",
        "obtenir",
        "conclure",
      ],
      n: 9,
    },
  ),
  lecon(
    "temps_passe",
    "Imparfait, passé simple ou passé composé",
    `
- *Imparfait* : le décor, la durée, l'habitude. *Il pleuvait.*
- *Passé simple* : les actions du récit écrit, une par une. *Il entra, s'assit et parla.*
- *Passé composé* : la langue de tous les jours, ou un résultat présent. *J'ai perdu ma clé.*
- Ensemble : *Je lisais quand le téléphone sonna.* Le décor, puis l'action.
- *Plus-que-parfait* : avant un autre passé. *Il avait plu, la route glissait.*
- Dans un texte, choisis *passé simple* ou *passé composé*, ne mélange pas.
> L'imparfait est le fond du tableau, le passé simple y fait bouger les personnages.`,
    `
« Je dormais quand l'orage … » || éclata | éclatait | éclaterait
« Autrefois, on … à pied. » || marchait | marcha | marchera
« Il … la porte, entra et s'assit. » || ouvrit | ouvrait | avait ouvert
« Comme il …, la route glissait. » (plus tôt) || avait plu | pleut | plut
Quel temps décrit le décor ? || L'imparfait | Le passé simple | Le futur
Quel temps convient à une conversation ? || Le passé composé | Le passé simple | Le passé antérieur
Quel temps dit une action avant une autre action passée ? || Le plus-que-parfait | L'imparfait | Le présent
« Hier, j'… mes clés. » (perdre, passé composé) >> ai perdu
« Il … beau ce jour-là. » (faire, imparfait) >> faisait
« Tout à coup, elle … » (rire, passé simple) >> rit`,
  ),
  lecon(
    "futur",
    "Le futur simple",
    `
- *Infinitif* + *ai, as, a, ons, ez, ont*. *je chanterai, il finira*. Les verbes en -re perdent le e : *je rendrai*.
- N'oublie pas le e muet : *je crierai, il jouera, nous étudierons*.
- Deux r : *je courrai, je mourrai, j'acquerrai, je pourrai, je verrai, j'enverrai*.
Verbe | Futur
être, avoir | serai, aurai
aller, faire | irai, ferai
savoir, devoir | saurai, devrai
venir, tenir | viendrai, tiendrai
vouloir, valoir | voudrai, vaudrai
cueillir | cueillerai
- *Futur proche* : aller + infinitif. *Je vais partir.*
> On *meurt* une fois mais au futur il y a deux r : *je mourrai*, après le dernier souffle.`,
    `
Choisis || nous courrons demain | nous courons demain | nous courrerons demain
« Demain, tu … ton oncle. » (voir) >> verras`,
    {
      t: ["fu"],
      v: [
        "courir",
        "mourir",
        "acquérir",
        "pouvoir",
        "voir",
        "envoyer",
        "être",
        "avoir",
        "aller",
        "faire",
        "savoir",
        "devoir",
        "venir",
        "vouloir",
        "cueillir",
        "étudier",
        "créer",
        "oublier",
        "essuyer",
        "appeler",
        "jeter",
        "rendre",
        "prévoir",
      ],
      n: 9,
    },
  ),
  lecon(
    "conditionnel",
    "Le conditionnel, et la faute -rai / -rais",
    `
- *Radical du futur* + *terminaisons de l'imparfait* : *je chanterais, il pourrait, nous viendrions*.
- Emplois : hypothèse, politesse, information non sûre (*il serait malade*), futur vu du passé (*il a dit qu'il viendrait*).
- *je viendrai* (futur, sûr), *je viendrais* (conditionnel, à condition).
- *Si* + présent, puis futur. *Si* + imparfait, puis conditionnel. *Si* + plus-que-parfait, puis conditionnel passé.
- *Conseil et reproche* : *tu devrais dormir, tu ferais mieux de partir, tu aurais dû venir*.
> Remplace *je* par *nous* : *nous viendrons* donc *je viendrai* ; *nous viendrions* donc *je viendrais*.`,
    `
« Si tu viens, je … content. » || serai | serais | serait
« Si tu venais, je … content. » || serais | serai | serait
« Je … un café, s'il vous plaît. » (vouloir, politesse) >> voudrais
« Il a dit qu'il … demain. » || viendrait | viendra | vienne
« Tu … dormir davantage. » (devoir, conseil) >> devrais
« Tu … dû me prévenir. » (avoir, reproche) >> aurais`,
    {
      t: ["co", "fu"],
      v: [
        "être",
        "avoir",
        "aller",
        "faire",
        "pouvoir",
        "vouloir",
        "devoir",
        "savoir",
        "venir",
        "voir",
        "courir",
        "aimer",
        "prendre",
        "dire",
        "mettre",
      ],
      n: 8,
    },
  ),
  lecon(
    "composes",
    "Les temps composés",
    `
Temps composé | Auxiliaire au | Exemple
passé composé | présent | j'ai fini
plus-que-parfait | imparfait | j'avais fini
passé antérieur | passé simple | j'eus fini
futur antérieur | futur | j'aurai fini
conditionnel passé | conditionnel | j'aurais fini
subjonctif passé | subjonctif | que j'aie fini
- *être* avec : *aller, venir, arriver, partir, entrer, sortir, naître, mourir, rester, tomber, retourner, devenir* et tous les pronominaux.
- *monter, descendre, sortir, passer, rentrer, retourner* : *avoir* s'il y a un COD. *J'ai sorti la voiture. Je suis sorti.*
- Le temps composé dit une action *finie avant* une autre : *Quand j'aurai fini, je sortirai.*
> Conjugue l'auxiliaire, ajoute le participe : tu connais déjà tous les temps composés.`,
    `
« Elle … descendu les valises. » || a | est | s'est
« Elle … descendue vite. » || est | a | ait
« Quand j'… fini, je sortirai. » (futur antérieur) >> aurai
« Si j'… su… » (plus-que-parfait) >> avais
« J'… aimé venir. » (conditionnel passé) >> aurais`,
    {
      t: ["pc", "pq", "fa"],
      v: [
        "aller",
        "venir",
        "partir",
        "naître",
        "mourir",
        "faire",
        "prendre",
        "voir",
        "mettre",
        "ouvrir",
        "être",
        "avoir",
        "vivre",
        "écrire",
        "craindre",
        "devoir",
        "tomber",
        "rester",
      ],
      n: 7,
    },
  ),
  lecon(
    "imperatif",
    "L'impératif",
    `
- Trois personnes, sans sujet : *chante, chantons, chantez*.
- Verbes en *-er*, plus *ouvrir, offrir, cueillir, savoir, avoir, aller* : pas de s à *tu*. *mange, ouvre, sache, va*.
- Le s revient devant *en* et *y* : *manges-en, vas-y*.
- Les autres : s. *finis, viens, prends, fais, dis*.
- À part : *être, sois, soyons, soyez ; avoir, aie, ayons, ayez ; savoir, sache ; vouloir, veuillez*.
- Pronoms après, avec trait d'union : *lève-toi, donne-le-moi, va-t'en*. À la forme négative, devant : *ne te lève pas*.
> Ordre en *-e* : pas de s. *Mange ! Écoute ! Ouvre !*`,
    `
Choisis || Mange ta soupe. | Manges ta soupe. | Mangé ta soupe.
Choisis || Aie confiance. | Aies confiance. | Ait confiance.
Choisis || Ne t'en va pas. | Ne va-t'en pas. | Ne t'en vas pas.
« … patient. » (être, tu) >> Sois`,
    {
      t: ["ip"],
      v: [
        "aller",
        "être",
        "avoir",
        "savoir",
        "ouvrir",
        "offrir",
        "cueillir",
        "manger",
        "finir",
        "venir",
        "prendre",
        "faire",
        "dire",
        "mettre",
        "appeler",
        "jeter",
        "envoyer",
        "écouter",
        "lire",
        "attendre",
      ],
      n: 8,
    },
  ),
  lecon(
    "subjonctif1",
    "Le subjonctif présent : les formes",
    `
- Radical : *ils* du présent. Terminaisons : *e, es, e, ions, iez, ent*. *ils prennent, que je prenne*.
- *nous, vous* : comme l'imparfait. *que nous prenions, que vous voyiez*.
- Irréguliers :
Verbe | que je | que nous
être | sois | soyons
avoir | aie | ayons
aller | aille | allions
faire | fasse | fassions
pouvoir | puisse | puissions
savoir | sache | sachions
vouloir | veuille | voulions
valoir | vaille | valions
- Pas de i après y dans *ayons, ayez, soyons, soyez*. Mais *que nous voyions, que nous criions*.
- *que je voie, que je croie, que je coure, que je meure* : avec un e.
> Indicatif ou subjonctif ? Remplace par *faire* : *il faut que je (fasse)*, donc *que je voie*.`,
    `
Choisis || que nous ayons | que nous ayions | que nous aillons
« Il faut que je … » (voir) >> voie
« Il faut qu'il … vite. » (courir) >> coure`,
    {
      t: ["sp"],
      v: [
        "être",
        "avoir",
        "aller",
        "faire",
        "pouvoir",
        "savoir",
        "vouloir",
        "valoir",
        "voir",
        "croire",
        "courir",
        "mourir",
        "prendre",
        "venir",
        "boire",
        "devoir",
        "recevoir",
        "finir",
        "crier",
        "fuir",
        "rire",
        "étudier",
      ],
      n: 9,
    },
  ),
  lecon(
    "subjonctif2",
    "Quand employer le subjonctif",
    `
- *Volonté, ordre, souhait* : *je veux que tu viennes*.
- *Sentiment, doute, crainte* : *je suis content qu'il soit là, je doute qu'il vienne*.
- *Obligation, jugement* : *il faut que, il est possible que, il est important que*.
- Conjonctions : *pour que, afin que, bien que, quoique, avant que, jusqu'à ce que, à condition que, sans que, à moins que*.
- *Indicatif* après : *après que, pendant que, parce que, dès que, depuis que, puisque, il est certain que, espérer que*.
- *Je pense qu'il vient* (indicatif), *je ne pense pas qu'il vienne* (subjonctif possible).
> *Avant que* : pas encore fait, donc subjonctif. *Après que* : déjà fait, donc indicatif.`,
    `
« Je veux que tu … » (venir) >> viennes
« Après qu'il …, je dors. » || est parti | soit parti | parte
« Bien qu'il … malade, il travaille. » (être) >> soit
« J'espère que tu … bien. » (aller, présent) >> vas
« Il faut que nous … » (partir) >> partions
« Pour que je … entrer » (pouvoir) >> puisse
Quelle conjonction veut l'indicatif ? || dès que | pour que | avant que
Quelle conjonction veut le subjonctif ? || quoique | parce que | depuis que
« Il est certain qu'il … » (réussir, futur) >> réussira
« Attends jusqu'à ce que je … » (finir) >> finisse
« Je doute qu'il … la réponse. » (savoir) >> sache`,
  ),
  lecon(
    "subj_imparfait",
    "Subjonctif imparfait et plus-que-parfait",
    `
- Radical et voyelle du *passé simple* : *il chanta, qu'il chantât ; il finit, qu'il finît ; il fut, qu'il fût ; il vint, qu'il vînt*.
- Terminaisons : *-sse, -sses, ^t, -ssions, -ssiez, -ssent*.
- La forme utile est *il* : elle porte toujours l'accent circonflexe.
- *Plus-que-parfait* : *qu'il eût fini, qu'il fût venu*.
- On le lit dans les livres et les textes officiels. Aujourd'hui, le subjonctif présent le remplace. *Il fallait qu'il parte.*
- *fût-ce, ne fût-ce que, dût-il* restent vivants.
> *il fut* se remplace par *il était* ; *qu'il fût* par *qu'il soit* : là, accent.`,
    `
« Il eût fallu qu'il … là. » || fût | fut | fus
« Il … roi pendant dix ans. » || fut | fût | fus
« Bien qu'il … froid, il sortit. » || fît | fit | fis
« Quand il … fini, il partit. » || eut | eût | eu
« On craignait qu'il ne … » || vînt | vint | vain`,
    {
      t: ["si"],
      v: [
        "être",
        "avoir",
        "aimer",
        "finir",
        "venir",
        "faire",
        "prendre",
        "pouvoir",
        "aller",
        "vouloir",
        "tenir",
        "savoir",
      ],
      n: 6,
    },
  ),
  lecon(
    "voix",
    "Voix passive et voix pronominale",
    `
- *Passif* : *être* + participe, le sujet subit. *Le chat mange la souris. La souris est mangée par le chat.*
- Le temps est celui de l'auxiliaire *être* : *sera mangée* (futur), *a été mangée* (passé composé).
- Seuls les verbes qui ont un *COD* se mettent au passif.
- *est venu* n'est pas un passif : c'est un passé composé.
- *Pronominal* : réfléchi (*il se lave*), réciproque (*ils se parlent*), passif (*ce livre se vend bien*).
- Aux temps composés, toujours *être* : *il s'est lavé*.
- *Passif impersonnel* : *Il a été décidé que...* *Se faire* + infinitif a un sens passif : *Il s'est fait voler son sac.*
> Ajoute *par quelqu'un* : si la phrase tient, c'est un passif.`,
    `
« La porte est ouverte par Awa » est || au passif | à l'actif | au pronominal
« Elle est partie » est || un passé composé actif | un présent passif | un futur
« Ils se parlent » est || réciproque | passif | impersonnel
« Ce livre se vend bien » : sens || passif | réciproque | réfléchi
« Le maire inaugure l'école » : au passif, « L'école … par le maire. » >> est inaugurée
« Le chien a mordu Paul » : au passif, « Paul … par le chien. » >> a été mordu
« On construira un pont » : au passif, « Un pont … » >> sera construit
« La pluie détruisait les récoltes » : au passif, « Les récoltes … par la pluie. » >> étaient détruites
Quel verbe ne peut pas se mettre au passif ? || dormir | écrire | manger
« Elle s'est … » (blesser, elle-même) >> blessée
« Il a été décidé de partir » : phrase || impersonnelle et passive | active | pronominale`,
  ),
  lecon(
    "concordance",
    "La concordance des temps et les « si »",
    `
Condition | Conséquence
Si tu *viens* | je *serai* content
Si tu *venais* | je *serais* content
Si tu *étais venu* | j'*aurais été* content
- Jamais de futur ni de conditionnel juste après *si* de condition.
- *si* de question accepte le futur : *Je me demande s'il viendra.*
- Principale au présent : la subordonnée garde son temps. *Je sais qu'il viendra.*
- Principale au passé : *en même temps*, imparfait ; *avant*, plus-que-parfait ; *après*, conditionnel. *Je savais qu'il viendrait.*
> Les *si* n'aiment pas les *-rais*.`,
    `
« Si j'… le temps, je viendrais. » (avoir) >> avais
« Si tu avais écouté, tu … compris. » (avoir) >> aurais
« Si tu pars, je te … » (suivre, futur) >> suivrai
« Je savais qu'il … » (mentir, en même temps) >> mentait
« Je savais qu'il … la veille. » (mentir, plus-que-parfait) >> avait menti
« Je croyais qu'il … le lendemain. » || viendrait | viendra | vienne
« Je me demande s'il … demain. » || viendra | vienne | venait
Choisis || Si j'avais su, je serais venu. | Si j'aurais su, je serais venu. | Si j'avais su, je serai venu.
« S'il … beau, nous sortirons. » (faire, présent) >> fait
« Si nous … gagné, nous aurions dansé. » (avoir) >> avions`,
  ),
  lecon(
    "er_e",
    "-er, -é, -ez, -ait : la faute n° 1",
    `
- Remplace par un verbe du 3e groupe, *vendre* :
On entend | Remplace par | Écris
*vendre* | infinitif | -er
*vendu* | participe passé | -é, -ée, -és, -ées
*vendez* | présent, vous | -ez
*vendait* | imparfait, il | -ait
- Après *à, de, pour, sans, par* : infinitif. *Il commence à manger.*
- Après un autre verbe conjugué (pas être ni avoir) : infinitif. *Il veut manger.*
- Après *avoir* ou *être* : participe. *Il a mangé.*
> *vendre, vendu, vendez, vendait* : dis la phrase avec chacun, un seul sonne juste.`,
    `
« Il faut … » (parler) >> parler
« Il a … » (parler) >> parlé
« Vous … trop vite. » (parler) >> parlez
« Il … tout seul. » (parler, hier) >> parlait
« Elle est venue m'… » (aider) >> aider
« Sans …, il sortit. » (parler) >> parler
« Les plats … hier » (préparer) >> préparés
« Je l'ai vu … » (tomber) >> tomber
« Vous allez … » (gagner) >> gagner
« Pour bien …, dors. » (travailler) >> travailler
« Avez-vous … ? » (terminer) >> terminé
« Laisse-les … » (jouer) >> jouer`,
  ),
  lecon(
    "difficiles",
    "Les verbes qui font trembler",
    `
Verbe | Présent | Futur | Participe
acquérir | j'acquiers, nous acquérons | j'acquerrai | acquis
bouillir | je bous, nous bouillons | je bouillirai | bouilli
coudre | je couds, nous cousons | je coudrai | cousu
moudre | je mouds, nous moulons | je moudrai | moulu
haïr | je hais, nous haïssons | je haïrai | haï
fuir | je fuis, nous fuyons | je fuirai | fui
vêtir | je vêts, nous vêtons | je vêtirai | vêtu
vaincre | je vaincs, il vainc | je vaincrai | vaincu
conclure | je conclus | je conclurai | conclu
- *asseoir* : *je m'assieds, nous nous asseyons* ou *je m'assois, nous nous assoyons*. Participe *assis*.
- *conclure* donne *conclu*, mais *inclure* donne *inclus*.
> *il a conclu, elle est incluse* : teste le féminin.`,
    `
« Le lait … » (bouillir, présent) >> bout
« Il m'… » (haïr, présent) || hait | haït | haie
« L'eau … dans dix minutes. » (bouillir, futur) >> bouillira
Participe passé masculin de « inclure » >> inclus
Participe passé masculin de « conclure » >> conclu`,
    {
      t: ["pr", "fu", "ps", "pc", "sp"],
      v: [
        "acquérir",
        "bouillir",
        "coudre",
        "moudre",
        "haïr",
        "fuir",
        "vêtir",
        "vaincre",
        "conclure",
        "résoudre",
        "cueillir",
        "mourir",
      ],
      n: 9,
    },
  ),
  lecon(
    "defectifs",
    "Verbes impersonnels et défectifs",
    `
- *Impersonnels* : seulement *il*. *falloir : il faut, il fallait, il faudra, qu'il faille ; pleuvoir : il pleut, il plut, il pleuvra*.
- Leur participe ne s'accorde pas : *les efforts qu'il a fallu*.
- *Défectifs* : des formes manquent. *gésir : ci-gît, il gisait ; clore : il clôt ; frire : je fris ; paître : il paît ; choir ; échoir : il échoit, échu*.
- *seoir* : *il sied* (il convient). *traire* n'a pas de passé simple.
- *s'agir* : *il s'agit de*, toujours *il*. Jamais « le livre s'agit de ».
> *Ci-gît* : ici repose. On le lit sur les tombes.`,
    `
« Il … partir. » (falloir, présent) >> faut
« Il … partir. » (falloir, futur) >> faudra
« Je ne crois pas qu'il … » (falloir, subjonctif) >> faille
« Demain, il … » (pleuvoir) >> pleuvra
« Hier, il a … » (pleuvoir) >> plu
Que veut dire « ci-gît » ? || Ici repose | Ici commence | Ceci est vrai
Choisis || Dans ce livre, il s'agit d'un roi. | Ce livre s'agit d'un roi. | Ce livre il s'agit un roi.
Quel verbe est impersonnel ? || falloir | vouloir | valoir
« Cette robe vous … bien. » (seoir, convenir) >> sied
« Il a … deux jours. » (falloir) >> fallu`,
  ),
];
