/* Figures de style, 1re partie : les fiches. Écrites avec nos mots, d'après les deux livres de Daniel
   (docs/couverture-figures.tsv). Citations : auteurs classiques seulement. Le reste est inventé pour l'appli.
   figs(leçon, niveau, titre, texte). Une figure :
     « # nom | genre | schéma | autres noms acceptés »
     « d » définition, sans le nom   « e » effet   « m » astuce   « n » note, quand les livres se contredisent
     « x » figures trop voisines, jamais proposées comme mauvaise réponse
     « - exemple @ auteur, œuvre »   */
const FIGURES = [],
  FIG_LESSONS = [];
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[^a-z]/g, "");
function figs(id, level, title, text) {
  const mine = [];
  for (const row of text.trim().split("\n")) {
    const k = row[0],
      s = row.slice(2).trim();
    if (k === "#") {
      const [n, sex, art, also = ""] = s.split(" | ");
      mine.push({
        id: slug(n),
        n,
        sex,
        art,
        also: also ? also.split(", ") : [],
        les: id,
        lv: level,
        ex: [],
        x: [],
      });
      continue;
    }
    const f = mine.at(-1);
    if (k === "x") f.x = s.split(" ");
    else if (k === "n")
      f.note = s; // « n » est déjà le nom de la figure
    else if (k === "-") {
      const [t, by = ""] = s.split(" @ ");
      f.ex.push({ t, by });
    } else f[k] = s;
  }
  FIGURES.push(...mine);
  FIG_LESSONS.push({ id, level, title, figs: mine });
}
figs(
  "images",
  1,
  "Comparer et faire image",
  `
# comparaison | f | A comme B
d Rapprocher deux choses avec un mot-outil : comme, tel, pareil à, ressembler à.
e Elle fait voir et elle explique.
m Tu vois *comme* ? C'est une comparaison.
- Le poète est semblable au prince des nuées. @ Baudelaire, L'Albatros
- Comme on voit sur la branche, au mois de mai, la rose @ Ronsard, Second Livre des Amours
- La nuit était noire comme du charbon.
- Son rire ressemble à une cascade.
- Il court tel un lièvre.
- Tes mains sont froides comme la glace.
- Elle est plus têtue qu'une mule.
# analogie | f | A est à B ce que C est à D
d Comparer deux rapports : une chose est à une autre ce qu'une troisième est à une quatrième.
e Elle explique une idée difficile par une idée simple.
m *Quatre* éléments, deux par deux.
x comparaison metaphore metaphorefilee parallelisme allegorie
- La lune, sur le clocher, comme un point sur un i @ d'après Musset, Ballade à la lune
- Une journée sans rire est comme une journée sans soleil.
- Le chef est au village ce que la tête est au corps.
- La lecture est à l'esprit ce que le sport est au corps.
- Un élève sans cahier est comme un pêcheur sans filet.
# métaphore | f | A = B
d Donner à une chose le nom d'une autre qui lui ressemble, sans mot-outil.
e Elle crée une image directe et forte.
m La comparaison a perdu son *comme*.
x metaphorefilee personnification allegorie catachrese cliche symbole hyperbole reification concetti
- Vous êtes mon lion superbe et généreux. @ Hugo, Hernani
- L'homme n'est qu'un roseau, le plus faible de la nature. @ Pascal, Pensées
- Votre âme est un paysage choisi. @ Verlaine, Clair de lune
- Ma jeunesse ne fut qu'un ténébreux orage. @ Baudelaire, L'Ennemi
- Cette classe est une ruche.
- Il a un cœur de pierre.
- Une pluie de critiques est tombée sur lui.
# métaphore filée | f | A = B, B, B
d Prolonger la même image par plusieurs mots du même domaine.
e Elle construit tout un tableau.
m On tire le *fil* de l'image, phrase après phrase.
x metaphore personnification allegorie hyperbole reification accumulation enumeration concetti cliche catachrese
- Ces cheveux d'or sont les liens, Madame, dont fut premier ma liberté surprise. Forts sont les nœuds. @ Du Bellay, L'Olive
- La vie est un voyage : on part sans carte, on change de route et chacun arrive à son port.
- Son discours est un fleuve : il coule, il déborde, il noie tout le monde.
- L'examen est un match : je m'entraîne, j'entre sur le terrain, je marque.
- Cette entreprise est un navire : le patron tient la barre, l'équipage rame, la tempête approche.
# personnification | f | chose → humain
d Prêter à une chose, un animal ou une idée des gestes ou des sentiments humains.
e Elle rend le monde vivant, proche ou inquiétant.
m La chose devient une *personne*.
x metaphore metaphorefilee allegorie prosopopee sermocination apostrophe hypallage
- L'aurore grelottante en robe rose et verte @ Baudelaire, Le Crépuscule du matin
- Le vent gémit derrière la porte.
- La ville s'éveille et bâille.
- Le soleil nous sourit ce matin.
- La peur frappe à la porte.
- Les vieux murs se souviennent de nous.
- La forêt retient son souffle.
# allégorie | f | idée → personnage
d Représenter une idée abstraite par un personnage ou une scène complète.
e Elle rend visible une idée qu'on ne voit pas.
m Une idée se déguise en personnage : la Mort et sa faux.
x metaphore metaphorefilee personnification symbole parabole mythe prosopopee
- Je veux peindre la France une mère affligée. @ D'Aubigné, Les Tragiques
- L'Angoisse atroce, despotique, sur mon crâne incliné plante son drapeau noir. @ Baudelaire, Spleen
- La Justice, les yeux bandés, tient une balance et un glaive.
- La Mort, vieille femme à la faux, passe de maison en maison.
- La Liberté marche en tête du peuple, un drapeau à la main.
`,
);
figs(
  "remplacer",
  1,
  "Remplacer un mot par un autre",
  `
# métonymie | f | un mot pour son voisin
d Remplacer un mot par un autre qui lui est lié : contenant, lieu, auteur, cause, instrument.
e Elle va vite et elle met un détail en avant.
m Boire un *verre* : on boit ce qu'il y a dedans.
x personnification synecdoque symbole antonomase hyponymie abstraction metalepse cliche catachrese ellipse
- Rodrigue, as-tu du cœur ? @ Corneille, Le Cid
- Boire un verre entre amis.
- L'Élysée n'a pas répondu.
- Lire un Molière avant de dormir.
- Toute la salle s'est levée pour applaudir.
- Il a croisé le fer avec son ennemi.
- Finis ton assiette !
# synecdoque | f | la partie ↔ le tout
d Dire la partie pour le tout, le tout pour la partie, ou la matière pour l'objet.
e Elle résume et elle frappe l'œil.
m Le mot est *dedans* : la voile est dans le bateau.
x metonymie symbole hyponymie cliche ellipse
- Je ne regarderai ni l'or du soir qui tombe, ni les voiles au loin descendant vers Harfleur. @ Hugo, Demain, dès l'aube
- Il cherche un toit pour l'hiver.
- Un troupeau de cent têtes.
- Elle vient de fêter ses vingt printemps.
- La Côte d'Ivoire a gagné deux à zéro.
- Il manque des bras pour la récolte.
# périphrase | f | un mot → plusieurs
d Dire en plusieurs mots ce qu'un seul mot suffirait à nommer.
e Elle décrit, évite une répétition ou adoucit.
m On fait un détour : *le roi des animaux*.
x pronomination circonlocution euphemisme cliche antonomase metaphore
- Le roi des animaux dort à l'ombre.
- J'aime le septième art.
- La ville lumière attire les touristes.
- L'astre du jour se lève.
- Le pays du soleil levant a battu le Brésil.
- Le petit écran l'a rendu célèbre.
# antonomase | f | nom propre ↔ nom commun
d Employer un nom propre comme nom commun, ou l'inverse.
e Elle résume un caractère en un seul nom célèbre.
m Un *harpagon*, un *don juan* : le nom devient un type.
x metonymie pronomination hyponymie periphrase metaphore cliche neologisme
- Ce patron est un harpagon : il compte chaque clou.
- Méfie-toi de lui, c'est un don juan.
- Sors la poubelle ! (du nom du préfet Poubelle)
- Notre voisin est un vrai tartuffe.
- Son oncle a joué les mécènes pour payer ses études.
- Il se prend pour un Einstein.
`,
);
figs(
  "opposer",
  1,
  "Opposer et dire le contraire",
  `
# antithèse | f | A ≠ B
d Placer dans une même phrase deux idées ou deux mots de sens opposé.
e Elle souligne un conflit, un choix, un contraste.
m *Anti*-thèse : thèse contre thèse.
x oxymore paradoxe chiasme parallelisme antilogie reversion
- Je vis, je meurs ; je me brûle et me noie. @ Louise Labé, Sonnets
- Et, monté sur le faîte, il aspire à descendre. @ Corneille, Cinna
- Les uns rient, les autres pleurent.
- Ici c'est l'ombre, là-bas la lumière.
- Le riche donne un peu, le pauvre donne tout.
- Hier la guerre, aujourd'hui la paix.
# oxymore | m | A+anti-A | oxymoron
d Coller l'un à l'autre deux mots qui se contredisent.
e Il surprend et exprime une chose impossible à dire simplement.
m Deux mots ennemis dans le *même lit*.
x antithese paradoxe antilogie
- Cette obscure clarté qui tombe des étoiles @ Corneille, Le Cid
- Le soleil noir de la Mélancolie @ Nerval, El Desdichado
- Une boucherie héroïque @ Voltaire, Candide
- Hâtez-vous lentement. @ Boileau, L'Art poétique
- Un silence assourdissant
- Une douce violence
- Un mort vivant
# paradoxe | m | faux ? vrai !
d Affirmer une idée qui heurte l'opinion commune et qui fait réfléchir.
e Il choque d'abord, puis il fait penser.
m *Para-doxa* : contre l'opinion.
x antithese oxymore antilogie
- On le forcera d'être libre. @ Rousseau, Du contrat social
- Plus je travaille lentement, plus je finis vite.
- Pour gagner du temps, il faut savoir en perdre.
- C'est en perdant tout qu'il est devenu riche.
- Le meilleur moyen de garder un secret est de le raconter à tout le monde.
# antiphrase | f | dire − penser +
d Employer un mot ou une phrase pour faire comprendre exactement le contraire.
e Elle critique en faisant sourire.
m Le mot dit blanc, le ton dit noir.
x ironie asteisme epitrope tapinose
- Ô ministres intègres ! Conseillers vertueux ! @ Hugo, Ruy Blas
- Bravo, tu as cassé le vase !
- C'est du propre ! dit-il devant la chambre en désordre.
- Quel courage ! Il s'est enfui le premier.
- Charmant accueil : personne n'a dit bonjour.
- Il pleut à verse. Quel temps magnifique !
# ironie | f | faire semblant
d Se moquer en faisant semblant d'approuver, sur toute une phrase ou tout un texte.
e Elle attaque sans avoir l'air d'attaquer et fait du lecteur un complice.
m L'antiphrase est un outil ; l'ironie est l'*intention*.
x antiphrase asteisme epitrope tapinose chleuasme hyperbole accumulation enumeration gradation parodie
- Rien n'était si beau, si leste, si brillant, si bien ordonné que les deux armées. @ Voltaire, Candide
- Grâce à lui, nous n'avons perdu que tout notre argent : remercions-le.
- Il n'arrive jamais en retard, il attend simplement que les autres aient fini.
- Quelle bonne idée de laver le téléphone à l'eau : maintenant il est très propre.
`,
);
figs(
  "amplifier",
  1,
  "Exagérer et amplifier",
  `
# hyperbole | f | + + +
d Exagérer beaucoup pour frapper l'esprit.
e Elle impressionne, fait rire ou crie une émotion.
m *Hyper* : trop, c'est voulu.
x adynaton auxese metaphore comparaison gradation cliche accumulation
- J'ai plus de souvenirs que si j'avais mille ans. @ Baudelaire, Spleen
- Je meurs de faim.
- Je te l'ai dit cent fois.
- Ce sac pèse une tonne.
- Il a versé des torrents de larmes.
- Tout le monde le sait depuis des siècles.
- Elle m'a attendu une éternité.
# gradation | f | 1 < 2 < 3 | climax, anticlimax
d Ranger des mots du plus faible au plus fort, ou du plus fort au plus faible.
e Elle fait monter ou descendre l'émotion.
m Les mots montent un *escalier*.
x periphrase accumulation enumeration asyndete auxese hyperbole bathos metabole epitrochasme epanorthose anaphore parataxe adynaton
- Va, cours, vole, et nous venge. @ Corneille, Le Cid
- C'est un roc ! c'est un pic ! c'est un cap ! @ Rostand, Cyrano de Bergerac
- Je me meurs ; je suis mort ; je suis enterré. @ Molière, L'Avare
- Il murmura, il parla, il cria.
- Un souffle, une ombre, un rien le faisait trembler.
- Je l'aime, je l'admire, je l'adore.
# accumulation | f | a, b, c, d…
d Entasser beaucoup de mots de même nature, sans ordre ni fin prévue.
e Elle donne une impression d'abondance, de désordre ou d'étouffement.
m On *entasse*, sans ranger.
x enumeration gradation asyndete metabole epitrochasme polysyndete hyperbole auxese parataxe metaphorefilee homeoteleute
- La chose la plus étonnante, la plus surprenante, la plus merveilleuse, la plus miraculeuse @ Mme de Sévigné, Lettres
- Des cris, des klaxons, des moteurs, des rires, des chiens, de la musique : quel vacarme !
- Partout des livres, des tasses, des câbles, des chaussettes, des papiers, des miettes…
- Il promit, jura, pleura, supplia, menaça, soupira encore.
- Dans ce sac : clés, stylos, bonbons, factures, photos, vis, tickets.
# énumération | f | 1, 2, 3.
d Citer un à un les éléments d'un ensemble.
e Elle fait l'inventaire, clairement.
m C'est une *liste* : elle fait le tour.
x accumulation gradation asyndete epitrochasme parataxe
- Femmes, moine, vieillards, tout était descendu. @ La Fontaine, Le Coche et la Mouche
- Les quatre saisons : printemps, été, automne, hiver.
- Le squelette du bras comprend l'humérus, le radius et le cubitus.
- Il faut de la farine, des œufs, du sucre et du lait.
- Nous avons visité Abidjan, Bouaké, Daloa et Man.
`,
);
figs(
  "attenuer",
  1,
  "Atténuer et laisser entendre",
  `
# litote | f | dire − , penser +
d Dire moins pour faire entendre plus, souvent avec une négation.
e Elle renforce l'idée avec pudeur.
m Petit mot, *grand* sens.
x euphemisme extenuation tapinose metalepse
- Va, je ne te hais point. @ Corneille, Le Cid
- Ce plat n'est pas mauvais, j'en reprends deux fois.
- Il n'est pas bête, ce garçon : premier de sa classe !
- Ce n'est pas demain la veille.
- Elle ne chante pas mal du tout : la salle est debout.
- Je ne suis pas mécontent de ce vingt sur vingt.
# euphémisme | m | dur → doux
d Adoucir une réalité triste, dure ou gênante.
e Il ménage celui qui écoute.
m On met des *gants*.
x metaphore personnification litote extenuation metalepse periphrase circonlocution tapinose cliche
- Il dort dans le soleil, la main sur sa poitrine, tranquille. @ Rimbaud, Le Dormeur du val
- Son grand-père nous a quittés cette nuit.
- Une personne à mobilité réduite
- L'entreprise se sépare de cent salariés.
- Il s'est éteint à quatre-vingts ans.
- Un quartier défavorisé
# prétérition | f | « je ne dirai pas… » | prétermission
d Annoncer qu'on ne parlera pas d'une chose, et en parler quand même.
e Elle attire l'attention avec malice.
m *Je ne dis rien*, mais je l'ai dit.
x ironie antiphrase circonlocution
- Je ne vous dirai pas qu'il a triché.
- Inutile de rappeler que tu me dois de l'argent.
- Je ne parlerai pas de son retard, ni de son téléphone, ni de ses mensonges.
- Monsieur Koffi, pour ne pas le nommer, a tout mangé.
- Sans vouloir critiquer ta cuisine, c'est trop salé.
# réticence | f | …
d S'arrêter avant la fin et laisser deviner la suite.
e Elle menace, hésite ou suggère.
m Trois petits points, et *silence*.
x aposiopese ellipse anapodoton anantapodoton
- Si tu recommences, je te…
- Si jeunesse savait, si vieillesse pouvait… @ Henri Estienne, Les Prémices
- Entre elle et lui, tu sais bien…
- Je pourrais raconter ce que j'ai vu, mais…
- Avec un ami comme toi…
# ellipse | f | mot (absent)
d Supprimer des mots que l'on comprend sans peine.
e Elle va vite et donne de la force.
m Il manque un mot, et *personne ne se perd*.
x brachylogie zeugme asyndete reticence disjonction adjonction parataxe
- Je t'aimais inconstant ; qu'aurais-je fait fidèle ? @ Racine, Andromaque
- À chacun son tour.
- Loin des yeux, loin du cœur.
- Aux grands hommes, la patrie reconnaissante.
- Après la pluie, le beau temps.
- Bien reçu. Merci.
`,
);
figs(
  "repeter",
  1,
  "Répéter et mettre en miroir",
  `
# anaphore | f | A… A… A… | épanaphore
d Répéter le même mot au début de plusieurs phrases, vers ou groupes.
e Elle martèle, rythme et entraîne.
m *Ana* : en tête.
x parallelisme symploque antepiphore palillogie apostrophe epanode polysyndete accumulation enumeration redondance
- Rome, l'unique objet de mon ressentiment ! Rome, à qui vient ton bras d'immoler mon amant ! @ Corneille, Horace
- J'accuse le général Mercier… J'accuse le général Billot… @ Zola, J'accuse
- Demain je partirai. Demain j'oublierai. Demain je vivrai.
- Il faut lire. Il faut écrire. Il faut recommencer.
- Toujours la pluie, toujours le vent, toujours la boue.
- Ici on travaille, ici on rit, ici on apprend.
# épiphore | f | …A …A …A | épistrophe, antistrophe
d Répéter le même mot à la fin de plusieurs phrases, vers ou groupes.
e Elle frappe comme un marteau, toujours au même endroit.
m L'anaphore est en tête, l'épiphore est en *queue*.
x parallelisme symploque antepiphore epanode homeoteleute redondance
- Je me levais avec le soleil, et j'étais heureux ; je me promenais, et j'étais heureux. @ Rousseau, Les Confessions
- Le matin, on révise. Le midi, on révise. Le soir, on révise.
- Tu veux la paix ? Moi aussi, je veux la paix. Nous voulons tous la paix.
- Il parle d'argent, il rêve d'argent, il ne vit que d'argent.
- Mon frère a gagné, ma sœur a gagné, toute l'équipe a gagné.
# anadiplose | f | …A / A…
d Reprendre au début d'une phrase le dernier mot de la phrase précédente.
e Elle enchaîne les idées et les fait rebondir.
m Le mot fait un *ricochet*.
x concatenation palillogie antanaclase doricacastra
- Il a un rêve. Ce rêve le tient debout.
- J'ai trouvé la clé ; la clé ouvrait un coffre.
- Elle attendait une lettre. Une lettre qui ne vint jamais.
- Nous avons besoin de courage, courage qui manque souvent.
- On m'a donné un livre, un livre sans titre.
# parallélisme | m | AB / AB | construction parallèle
d Construire deux phrases ou deux groupes sur le même modèle.
e Il donne de l'équilibre et facilite la mémoire.
m Deux rails, *côte à côte*.
x anaphore epiphore antithese symploque chiasme homeoteleute disjonction asyndete reversion
- Innocents dans un bagne, anges dans un enfer @ Hugo, Melancholia
- Craintive, je te sers ; aveugle, je te suis. @ Voltaire, Mahomet
- Le chat guette la souris, l'aigle surveille le lapin.
- Son père répare des moteurs, sa mère dirige une école.
- Au nord s'étend la savane, au sud commence la forêt.
# chiasme | m | AB × BA
d Croiser deux groupes : les éléments du second reviennent dans l'ordre inverse.
e Il oppose, unit ou enferme.
m Il dessine un *X*, comme la lettre grecque khi.
x antithese parallelisme reversion inversion
- Un roi chantait en bas, en haut mourait un Dieu. @ Hugo, Booz endormi
- Tel qui rit vendredi, dimanche pleurera. @ Racine, Les Plaideurs
- Blanc le jour, la nuit noir.
- Il faut rire de tout, de rien il faut pleurer.
- Je lis le matin, le soir j'écris.
`,
);
figs(
  "sons",
  1,
  "Jouer avec les sons",
  `
# allitération | f | s s s s
d Répéter une même consonne dans des mots proches.
e Elle fait entendre un bruit ou une ambiance.
m *Consonnes* : allitération a deux L et deux T, des consonnes.
x harmonieimitative paronomase tautogramme parecheme onomatopee doricacastra
- Pour qui sont ces serpents qui sifflent sur vos têtes ? @ Racine, Andromaque
- Trois tristes tortues trottaient sur trois toits.
- Le feu follet frôle la fougère fragile.
- Des dragons dorment dans des donjons.
- Ces six saucissons-ci sont secs.
- Le tonnerre roule, gronde et broie les rochers.
# assonance | f | a a a a
d Répéter une même voyelle dans des mots proches.
e Elle crée une musique douce ou obsédante.
m *Assonance* commence par une *voyelle*.
x harmonieimitative homeoteleute paronomase
- Les sanglots longs des violons de l'automne @ Verlaine, Chanson d'automne
- Tout m'afflige et me nuit et conspire à me nuire. @ Racine, Phèdre
- Un grand vent blanc descend en chantant.
- Mimi rit, crie et finit ici.
- Au bord de l'eau, un oiseau trop beau
# paronomase | f | mot ≈ mot
d Rapprocher des mots qui se ressemblent par le son mais pas par le sens.
e Elle amuse et se retient facilement : proverbes, slogans.
m Des mots *cousins* par l'oreille.
x calembour homophonie homeoteleute apophonie polyptote derivation alliteration assonance apeupres parecheme
- Et la mer et l'amour ont l'amer pour partage. @ Marbeuf, Et la mer et l'amour
- Qui vole un œuf vole un bœuf.
- Qui se ressemble s'assemble.
- Traduire, c'est trahir.
- Qui terre a, guerre a.
- Un prince sans finances n'a que des espérances et des créances.
# onomatopée | f | plouf !
d Employer un mot qui imite un bruit.
e Elle fait entendre la scène.
m Le mot *fait* le bruit.
x harmonieimitative neologisme
- Plouf ! Le caillou tombe dans l'eau.
- Le tic-tac de la pendule l'empêche de dormir.
- Boum ! La porte claque.
- On entend le glouglou de la bouteille.
- Cocorico ! crie le coq.
- Atchoum ! fait le petit.
# harmonie imitative | f | sons = scène
d Choisir les sons de toute une phrase pour qu'ils imitent ce qu'elle raconte.
e L'oreille voit la scène.
m Toute la *phrase* fait le bruit, pas un seul mot.
x alliteration assonance onomatopee
- Oh ! quel farouche bruit font dans le crépuscule les chênes qu'on abat pour le bûcher d'Hercule ! @ Hugo, À Théophile Gautier
- Un frais parfum sortait des touffes d'asphodèle. @ Hugo, Booz endormi
- Le galop du cheval claque, craque et cogne sur la route sèche.
- L'eau lente glisse le long de la lagune et lèche la pirogue.
`,
);
figs(
  "phrase",
  1,
  "Relier, interroger, appeler",
  `
# asyndète | f | A, B, C
d Supprimer les mots de liaison entre des mots ou des phrases.
e Elle accélère ou met les idées face à face.
m *A-* privatif : *sans* lien.
x parataxe ellipse gradation enumeration accumulation epitrochasme antithese parallelisme anaphore
- Je suis venu, j'ai vu, j'ai vaincu. @ Jules César, d'après Suétone
- L'attelage suait, soufflait, était rendu. @ La Fontaine, Le Coche et la Mouche
- Il ouvre la porte, prend son sac, disparaît.
- Tu parles, je travaille.
- Elle entre, salue, s'assoit, écoute.
# polysyndète | f | et A et B et C | multiliaison
d Répéter le mot de liaison plus souvent que nécessaire.
e Elle ralentit, insiste, donne une impression de longueur.
m *Poly* : beaucoup de *et*.
x accumulation enumeration anaphore gradation
- J'ai perdu ma force et ma vie, et mes amis et ma gaieté. @ Musset, Tristesse
- Il pleut et il vente et il tonne et la nuit tombe.
- Ni l'or ni la gloire ni les honneurs ne l'intéressent.
- Et la fatigue, et la faim, et la soif, et la route sans fin
- Il chante ou il crie ou il pleure ou il dort.
# parataxe | f | phrase. phrase. phrase.
d Mettre des propositions côte à côte sans dire le lien logique : cause, conséquence, condition.
e Elle laisse le lecteur deviner le lien.
m Des wagons *sans attaches*.
x asyndete ellipse antithese parallelisme brachylogie
- Il n'est pas venu, je le regrette.
- Il pleut, je reste.
- Tu refuses ? Je pars.
- Il a bu l'eau du puits, il est tombé malade.
- Fais un pas, je crie.
# inversion | f | verbe → sujet
d Placer le sujet après le verbe sans que la grammaire l'oblige.
e Elle met un mot en valeur et sonne plus littéraire.
m Le verbe passe *devant*.
x hyperbate anastrophe dislocation synchise chiasme
- Sous le pont Mirabeau coule la Seine. @ Apollinaire, Le Pont Mirabeau
- Au loin brillaient les lumières du village.
- Alors apparut un étrange cavalier.
- Dans la cour jouaient trois enfants.
- Rares sont les élèves absents.
# interrogation oratoire | f | ? = ! | question rhétorique, interrogation rhétorique, interrogation
d Poser une question dont la réponse est évidente.
e Elle affirme en obligeant l'autre à répondre dans sa tête.
m Une question qui *n'attend rien*.
x inversion subjection apostrophe ironie antiphrase
- Mais où sont les neiges d'antan ? @ Villon, Ballade des dames du temps jadis
- Qui n'a jamais commis d'erreur ?
- Suis-je le gardien de mon frère ? @ La Bible, Genèse 4, 9
- Peut-on vivre sans boire ?
- Est-ce que j'ai l'air de plaisanter ?
- Combien de fois faudra-t-il te le répéter ?
# apostrophe | f | Ô toi !
d S'adresser directement à quelqu'un ou à quelque chose, présent ou absent.
e Elle interpelle et fait monter l'émotion.
m On *appelle* : ô, eh, toi !
x asyndete personnification prosopopee interrogationoratoire allegorie anaphore
- Ô temps, suspends ton vol ! @ Lamartine, Le Lac
- Hypocrite lecteur, mon semblable, mon frère ! @ Baudelaire, Au lecteur
- Ô rage ! ô désespoir ! ô vieillesse ennemie ! @ Corneille, Le Cid
- Eh ! bonjour, Monsieur du Corbeau. @ La Fontaine, Le Corbeau et le Renard
- Ô mon pays, je pense à toi !
- Adieu, vieille maison !
`,
);
figs(
  "images2",
  2,
  "Images : aller plus loin",
  `
# catachrèse | f | le pied… de la table
d Employer un mot imagé parce que la langue n'a pas d'autre nom pour la chose.
e Presque aucun : on ne voit plus l'image.
m La table n'a pas d'autre mot que *pied*.
x metaphore cliche reification personnification metonymie
- Les pieds de la table sont abîmés.
- Prends une feuille de papier.
- L'aile du bâtiment est fermée.
- Il s'est assis sur le bras du fauteuil.
- La tête du clou dépasse.
- Une dent de la scie est cassée.
# cliché | m | déjà vu
d Reprendre une image si usée qu'elle ne surprend plus.
e Il paraît banal, sauf si l'auteur le détourne.
m Une photo *tirée mille fois*.
x metaphore comparaison catachrese hyperbole periphrase euphemisme
- Un soleil de plomb
- Une peur bleue
- Des cheveux d'or
- Blond comme les blés
- Verser des larmes de crocodile
# symbole | m | colombe → paix
d Faire représenter une idée par un objet ou un animal reconnu de tous.
e Il résume une grande idée en un signe.
m Un *logo* : la colombe, c'est la paix.
x cliche metonymie synecdoque metaphore allegorie
- La colombe pour la paix
- La balance pour la justice
- Le caducée pour la médecine
- La croix pour le christianisme
- L'éléphant sur les armoiries de la Côte d'Ivoire
# parabole | f | récit → leçon
d Raconter une courte histoire de la vie courante pour enseigner une vérité morale ou religieuse.
e Elle fait comprendre par l'exemple.
m Pense aux récits de *Jésus* : le semeur, le bon Samaritain.
x allegorie mythe metaphore metaphorefilee
- L'histoire du bon Samaritain, qui soigne un inconnu blessé
- L'histoire du semeur, dont le grain tombe sur différents sols
- L'histoire du fils prodigue, accueilli par son père
- L'histoire de la brebis perdue, que le berger va chercher
# hypotypose | f | comme si on y était
d Décrire une scène avec tant de détails vivants qu'on croit la voir.
e Le lecteur devient témoin.
m Le texte devient un *film*, souvent au présent.
x accumulation enumeration gradation asyndete personnification parataxe apostrophe
- L'essieu crie et se rompt : l'intrépide Hippolyte voit voler en éclats tout son char fracassé. @ Racine, Phèdre
- Figure-toi Pyrrhus, les yeux étincelants, entrant à la lueur de nos palais brûlants. @ Racine, Andromaque
- Le camion glisse, les freins hurlent, le pare-brise éclate, une chaussure d'enfant roule sur la route.
- Regarde : la salle est noire, une bougie tremble, l'homme lève lentement la tête, ses mains saignent.
# prosopopée | f | absent, viens !
d Invoquer ou faire parler un absent, un mort, un objet ou une idée.
e Elle donne une voix à ce qui n'en a pas.
m Les *morts* reviennent parler.
x personnification sermocination allegorie apostrophe
- Un soir, l'âme du vin chantait dans les bouteilles : Homme, vers toi je pousse un chant plein de lumière. @ Baudelaire, L'Âme du vin
- La Patrie vous dit : levez-vous, mes enfants !
- Si nos ancêtres revenaient, ils nous diraient : qu'avez-vous fait de la forêt ?
- La Loi te répond : je suis la même pour tous.
# réification | f | humain → chose | dépersonnification, chosification
d Traiter une personne comme une chose.
e Elle rabaisse ou montre un être sans vie.
m *Res*, en latin : la chose. L'inverse de la personnification.
x metaphore metonymie comparaison metaphorefilee cliche
- Ce vieil homme n'est plus qu'un meuble oublié dans un coin.
- Les ouvriers, simples rouages, tournaient sans parler.
- On l'a rangé au bureau du fond avec les vieux dossiers.
- Il n'est qu'un numéro pour eux.
`,
);
figs(
  "remplacer2",
  2,
  "Remplacer : aller plus loin",
  `
# hypallage | f | adjectif mal placé
d Attribuer à un mot un adjectif qui convient logiquement à un autre mot de la phrase.
e Elle mélange l'être et le décor.
m L'adjectif s'est *trompé de place*.
x personnification metonymie enallage
- Ce marchand accoudé sur son comptoir avide @ Hugo
- Ils allaient obscurs sous la nuit solitaire. @ Virgile, Énéide
- Il répondit d'une plume furieuse.
- Elle buvait un café solitaire.
- Le malade tendit une main affamée.
- Il posa sur la table un verre triste.
# énallage | f | temps ou personne échangés
d Échanger une catégorie grammaticale : une personne, un temps, un mode ou une nature pour une autre.
e Elle rapproche, éloigne, donne un ton affectueux ou vif.
m La grammaire joue aux *chaises musicales*.
x hypallage
- Ainsi dit le renard, et flatteurs d'applaudir. @ La Fontaine, Les Animaux malades de la peste
- Alors, comment allons-nous ce matin ? demande l'infirmier au malade.
- Il a bien dormi, mon bébé ? dit la mère à son fils.
- Avec lui, il y a toujours des si et des mais.
- Qu'est-ce qu'elle voulait, la petite dame ? demande le vendeur à la cliente.
# hyponymie | f | un tableau → un Picasso
d Nommer un objet par son nom précis ou sa marque, sans dire de quoi il s'agit.
e Elle fait parler les spécialistes entre eux.
m Le petit nom sans le *grand* : un Larousse, pour un dictionnaire.
x metonymie antonomase synecdoque ellipse
- Vérifie dans le Larousse.
- Il joue sur un Stradivarius.
- Elle roule en Toyota.
- Passe-moi le Doliprane.
# métalepse | f | avant ou après, pas le fait
d Dire ce qui précède ou ce qui suit un fait, pour ne pas dire le fait lui-même.
e Elle adoucit ou suggère avec délicatesse.
m On montre la *trace*, pas le pas.
x euphemisme litote metonymie extenuation periphrase
- Hélas ! nous le pleurons. (= il est mort)
- Il a vécu. (= il est mort)
- Elle prépare le berceau. (= elle attend un enfant)
- Vous trouverez la porte derrière vous. (= sortez)
- Ses valises sont dans l'entrée. (= il s'en va)
# abstraction | f | adjectif → nom
d Remplacer l'adjectif par le nom de la qualité, pour la mettre en avant.
e La qualité devient plus importante que la chose.
m La *blancheur* du mur passe avant le mur.
x metonymie hypallage hendiadys synecdoque
- La blancheur du linge éblouissait. (au lieu de : le linge blanc)
- Il traversa la fraîcheur de la nuit. (au lieu de : la nuit fraîche)
- J'ai aimé la lenteur de ses gestes. (au lieu de : ses gestes lents)
- Elle regardait le bleu de la mer. (au lieu de : la mer bleue)
# pronomination | f | surnom célèbre
d Désigner une personne ou un lieu par un trait connu de son histoire ou de sa légende.
e Elle rappelle une gloire ou un exploit.
m Une *étiquette* d'histoire : le Roi-Soleil.
x periphrase antonomase metaphore
- Comme cestui-là qui conquit la toison (= Jason) @ Du Bellay, Les Regrets
- Le Roi-Soleil (= Louis XIV)
- L'Aigle de Meaux (= Bossuet)
- Le petit caporal (= Napoléon)
- Le père de la nation ivoirienne (= Houphouët-Boigny)
`,
);
figs(
  "relier2",
  2,
  "Un mot pour deux",
  `
# zeugme | m | un verbe, deux suites | zeugma
d Rattacher plusieurs éléments à un même mot, dit une seule fois.
e Il économise les mots et resserre la phrase.
m Le mot commun est un *joug* : il tient deux bœufs.
x attelage syllepse ellipse adjonction disjonction brachylogie
- L'air était plein d'encens et les prés de verdure. @ Lamartine
- L'un mange du riz, l'autre du manioc.
- Elle aime le théâtre, lui le football.
- Le matin sent le café et le soir la pluie.
# attelage | m | concret + abstrait | fausse coordination
d Coordonner deux compléments qui ne vont pas ensemble, souvent un concret et un abstrait.
e Il surprend et fait sourire.
m Un *cheval* et un *rêve* tirent la même charrette.
x zeugme syllepse disjonction adjonction
- Vêtu de probité candide et de lin blanc @ Hugo, Booz endormi
- Il posa son chapeau et une question.
- Elle perdit ses clés et son calme.
- Il prit son manteau et la fuite.
- Le voleur a emporté la télévision et mes illusions.
- Elle est arrivée en retard et en larmes.
# syllepse | f | un mot, deux sens
d Employer un mot une seule fois, mais avec son sens propre et son sens figuré à la fois.
e Elle double le sens en un seul mot.
m Une fois le mot, *deux fois* le sens.
x zeugme attelage antanaclase calembour diaphore metaphore
- Brûlé de plus de feux que je n'en allumai @ Racine, Andromaque
- Le boulanger est dans le pétrin.
- Le facteur, blessé, n'était plus à la lettre.
- Cet électricien est au courant de tout.
- Le plongeur a touché le fond.
# hendiadys | m | 1 → 2 avec « et » | hendiadyn
d Dire en deux noms reliés par « et » ce qu'on attendrait en un seul groupe.
e Il détache une qualité et lui donne du poids.
m En grec : *un* par *deux*.
x abstraction zeugme attelage redondance pleonasme
- Respirer l'air du lac et la fraîcheur (= l'air frais du lac) @ Rousseau, Rêveries du promeneur solitaire
- Boire dans une coupe et dans l'or (= dans une coupe d'or)
- Il aimait la montagne et le silence. (= la montagne silencieuse)
- Marcher dans la rue et la foule (= dans la rue pleine de monde)
# brachylogie | f | trop court
d Raccourcir une phrase au point de la rendre un peu difficile à comprendre.
e Elle gagne du temps et cherche la formule.
m *Brachy* : court, jusqu'à l'os.
x ellipse zeugme parataxe asyndete
- Je suis d'un naturel optimiste, lui pas. Ma sœur, selon.
- Il est plus grand que tu ne crois son père. (= que tu ne crois que son père est grand)
- Parti pauvre, revenu ministre.
- Tu veux du thé ? Il y en a. (= si tu en veux, sache qu'il y en a)
`,
);
