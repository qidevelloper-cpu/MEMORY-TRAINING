/* Pays du monde, 1re partie : 197 pays et 46 territoires. Superficies, populations et drapeaux : pays-chiffres.js.
   Liste : 193 membres de l'ONU, Vatican, Palestine, Kosovo, Taïwan. Continents et régions : classement de l'ONU.
   Une ligne : « code ISO | nom | article | capitale | astuce | autres capitales acceptées | autres noms | note ».
   Vérifié le 25/12/2026 (docs/JOURNAL.md). Quand un pays change de capitale ou de nom, corriger sa ligne ici. */
const COUNTRIES = [],
  WORLD_REGIONS = [];
function region(id, continent, title, text) {
  const mine = text
    .trim()
    .split("\n")
    .map((row) => {
      const [c, n, art, cap, tip, caps = "", names = "", note = ""] = row.split(" | ").map((x) => x.trim());
      return {
        c,
        n,
        art,
        cap,
        tip,
        caps: caps ? caps.split(", ") : [],
        names: names ? names.split(", ") : [],
        note,
        cont: continent,
        reg: id,
      };
    });
  COUNTRIES.push(...mine);
  WORLD_REGIONS.push({ id, continent, title, list: mine });
}
region(
  "afo1",
  "Afrique",
  "Afrique de l'Ouest, 1",
  `
CI | Côte d'Ivoire | la | Yamoussoukro | *Yamousso* était une reine baoulé ; *kro* veut dire village. |  | Cote d Ivoire | Abidjan est la capitale économique.
BF | Burkina Faso | le | Ouagadougou | *Ouaga, dou, gou* : trois coups de tambour. | Ouaga
ML | Mali | le | Bamako | Le *mali* est l'hippopotame, *bama* le crocodile : Bama-ko, le fleuve du crocodile.
GH | Ghana | le | Accra | Un *accra* chaud mangé au bord de la mer.
GN | Guinée | la | Conakry | *Qu'on a crié* fort au bout de la presqu'île !
LR | Liberia | le | Monrovia | Du président américain *Monroe*. |  | Libéria
TG | Togo | le | Lomé | *Togo, l'homme est* content : Lomé.
BJ | Bénin | le | Porto-Novo | *Porto novo* : le nouveau port, en portugais. |  |  | Le gouvernement siège à Cotonou.
`,
);
region(
  "afo2",
  "Afrique",
  "Afrique de l'Ouest, 2",
  `
SN | Sénégal | le | Dakar | Le rallye *Paris-Dakar*.
GM | Gambie | la | Banjul | Un joueur de *banjo* sur la *jambe* : Gambie, Banjul.
GW | Guinée-Bissau | la | Bissau | Le nom est *dans* le pays.
SL | Sierra Leone | la | Freetown | *Free town* : la ville libre, fondée pour d'anciens esclaves.
CV | Cap-Vert | le | Praia | *Praia* : la plage, en portugais. |  | Cabo Verde
NE | Niger | le | Niamey | *Ni*-ger, *Ni*-amey : même début.
NG | Nigeria | le | Abuja | Pas Lagos ! *A-bu-ja* : on a *bougé* la capitale en 1991. |  | Nigéria
MR | Mauritanie | la | Nouakchott | *Noix* qui *choque* dans le sable du désert.
`,
);
region(
  "afn",
  "Afrique",
  "Afrique du Nord",
  `
MA | Maroc | le | Rabat | *Rabats* ta capuche, le soleil du Maroc tape. |  |  | Superficie sans le Sahara occidental.
DZ | Algérie | l' | Alger | Le pays porte le nom de la *ville*.
TN | Tunisie | la | Tunis | Le pays porte le nom de la *ville*.
LY | Libye | la | Tripoli | *Tri-poli* : trois villes, en grec.
EG | Égypte | l' | Le Caire | Un *quai* du Nil rempli de cars : Le Caire. | Caire |  | Un nouveau centre administratif est construit à l'est ; Le Caire reste la capitale.
SD | Soudan | le | Khartoum | Une *carte* et un *boum* là où les deux Nils se rejoignent.
`,
);
region(
  "afc",
  "Afrique",
  "Afrique centrale",
  `
CM | Cameroun | le | Yaoundé | *Y a où un dé* ? Au Cameroun ! |  |  | Douala est la plus grande ville.
GA | Gabon | le | Libreville | Ville *libre*, fondée pour d'anciens esclaves.
CG | Congo | le | Brazzaville | De l'explorateur *Brazza*, en face de Kinshasa. |  | République du Congo, Congo Brazzaville
CD | République démocratique du Congo | la | Kinshasa | *Kin* la belle, en face de Brazzaville. |  | RDC, RD Congo, Congo Kinshasa
CF | République centrafricaine | la | Bangui | *Bang* ! Oui ! Le coup part au centre de l'Afrique. |  | Centrafrique, RCA
TD | Tchad | le | N'Djamena | *N'y a que Jamena* au bord du fleuve Chari. | Djamena
GQ | Guinée équatoriale | la | Ciudad de la Paz | *Ciudad de la Paz* : ville de la paix, en pleine forêt. | La Paz, Djibloho, Oyala |  | Capitale depuis janvier 2026 ; avant, c'était Malabo.
ST | Sao Tomé-et-Principe |  | São Tomé | La ville porte le nom de l'*île*. |  | Sao Tome, Sao Tomé
AO | Angola | l' | Luanda | *Lu* et *Anda* dansent en Angola.
`,
);
region(
  "afe1",
  "Afrique",
  "Corne de l'Afrique et Nil",
  `
ET | Éthiopie | l' | Addis-Abeba | *Addis Abeba* : nouvelle fleur, en amharique. | Addis
ER | Érythrée | l' | Asmara | *Asthme* à deux mille mètres d'altitude : As-mara.
DJ | Djibouti |  | Djibouti | Même nom, *pays et ville*.
SO | Somalie | la | Mogadiscio | Un *disque* tourne dans la ville : Moga-*disc*-io. | Mogadishu
SS | Soudan du Sud | le | Djouba | Le Sud a mis une *jupe* : Djouba. | Juba
UG | Ouganda | l' | Kampala | On *campe là*, près du lac Victoria.
KE | Kenya | le | Nairobi | *Robi* le lion court dans son parc : Nai-robi.
`,
);
region(
  "afe2",
  "Afrique",
  "Grands Lacs et Zambèze",
  `
RW | Rwanda | le | Kigali | *Qui galope* sur les mille collines ? Ki-gali.
BI | Burundi | le | Gitega | Le *gîte* est au centre du pays : Gite-ga. |  |  | Capitale politique depuis 2019 ; Bujumbura est la capitale économique.
TZ | Tanzanie | la | Dodoma | *Dodo, ma* Tanzanie dort. |  |  | Pas Dar es Salam, l'ancienne capitale.
MW | Malawi | le | Lilongwe | *Le long* du lac Malawi : Li-long-we.
ZM | Zambie | la | Lusaka | *Lu* a un *sac à* dos : Lusaka.
MZ | Mozambique | le | Maputo | *Ma* pirogue file sur l'océan : Ma-puto.
ZW | Zimbabwe | le | Harare | *Rare*, *ha, rare* : Harare.
`,
);
region(
  "afs",
  "Afrique",
  "Afrique australe et îles",
  `
ZA | Afrique du Sud | l' | Pretoria | Trois capitales : *P*retoria, Le *C*ap, *B*loemfontein. | Le Cap, Bloemfontein |  | Pretoria : gouvernement. Le Cap : Parlement. Bloemfontein : justice.
LS | Lesotho | le | Maseru | *Ma serre* est perchée en haut des montagnes.
SZ | Eswatini | l' | Mbabane | Une *banane* dans la bouche : M-ba-bane. | Lobamba | Swaziland | Ancien Swaziland. Lobamba est la capitale royale.
BW | Botswana | le | Gaborone | Une *gabardine* et des *bottes* : Bots-wana, Gabo-rone.
NA | Namibie | la | Windhoek | *Wind* : le vent, au coin (*hoek*) du désert.
MG | Madagascar |  | Antananarivo | *Arivo* veut dire mille : la ville des mille. | Tananarive, Tana
MU | Maurice |  | Port-Louis | Le port du roi *Louis* XV. |  | Île Maurice
KM | Comores | les | Moroni | *Mort au ni* : les Comores disent toujours oui.
SC | Seychelles | les | Victoria | La reine *Victoria* en vacances aux Seychelles.
`,
);
region(
  "euo",
  "Europe",
  "Europe de l'Ouest",
  `
FR | France | la | Paris | La tour *Eiffel*. |  |  | Superficie de la métropole. Population avec l'outre-mer.
BE | Belgique | la | Bruxelles | Le chou de *Bruxelles*.
LU | Luxembourg | le | Luxembourg | Même nom, *pays et ville*.
NL | Pays-Bas | les | Amsterdam | Un *dam*, barrage sur la rivière Amstel. |  | Hollande | Le gouvernement siège à La Haye.
DE | Allemagne | l' | Berlin | Le *mur* de Berlin.
CH | Suisse | la | Berne | Un *ours* (Bär) sur le drapeau de Berne. Pas Genève ni Zurich !
AT | Autriche | l' | Vienne | *Viens*, on danse la valse.
LI | Liechtenstein | le | Vaduz | *Va douze* fois en montagne : Va-duz.
MC | Monaco |  | Monaco | *Cité-État* : la ville est le pays.
`,
);
region(
  "eun",
  "Europe",
  "Europe du Nord",
  `
GB | Royaume-Uni | le | Londres | L'horloge *Big Ben*. |  | Angleterre, Grande-Bretagne
IE | Irlande | l' | Dublin | On *double* la mise : Doublin.
IS | Islande | l' | Reykjavik | *Vik* : la baie ; reyk : la fumée des sources chaudes.
NO | Norvège | la | Oslo | *Os, l'eau* : un os dans le fjord.
SE | Suède | la | Stockholm | On *stocke* des meubles suédois.
FI | Finlande | la | Helsinki | *Elle sait skier* : Hel-sin-ki.
DK | Danemark | le | Copenhague | Un *copain* et sa *bague* : Copen-hague.
`,
);
region(
  "eue",
  "Europe",
  "Baltes et Europe de l'Est",
  `
EE | Estonie | l' | Tallinn | *Talon* de botte dans la neige : Tall-inn.
LV | Lettonie | la | Riga | Les *Lettons rigolent* : Riga.
LT | Lituanie | la | Vilnius | Un *vil* Lituanien *nu* : Vil-nius. |  | Lithuanie
PL | Pologne | la | Varsovie | Au *polo*, *vare sauvi* : Var-sovie.
BY | Biélorussie | la | Minsk | Une ville *mince* : Minsk. |  | Bélarus, Belarus
UA | Ukraine | l' | Kiev | Le poulet à la *Kiev*. | Kyiv
RU | Russie | la | Moscou | *Mosquée ? Non, cou* de girafe rouge : Mos-cou. |  | Fédération de Russie
MD | Moldavie | la | Chisinau | *Qui s'y noue* un ruban : Ki-chi-naou. | Kichinev | Moldova
`,
);
region(
  "euc",
  "Europe",
  "Europe centrale",
  `
CZ | Tchéquie | la | Prague | Un *chèque* signé à Prague. |  | République tchèque
SK | Slovaquie | la | Bratislava | *Brat* : le frère, il *lava* la voiture : Brati-slava.
HU | Hongrie | la | Budapest | *Buda* et *Pest*, deux villes, un fleuve.
RO | Roumanie | la | Bucarest | *Bouc à l'est* : Bucar-est. Budapest a un D, la Hongrie.
BG | Bulgarie | la | Sofia | *Sofia* mange un yaourt bulgare.
SI | Slovénie | la | Ljubljana | *Lioubliana* : l'aimée. Slo-*vénie*, venez voir Lioubliana.
HR | Croatie | la | Zagreb | Une *cravate* croate en *zig-zag* : Zag-reb.
`,
);
region(
  "eus",
  "Europe",
  "Europe du Sud",
  `
ES | Espagne | l' | Madrid | Le *Real* Madrid.
PT | Portugal | le | Lisbonne | *Lis*, c'est *bon* : Lis-bonne.
AD | Andorre | l' | Andorre-la-Vieille | Le pays, plus *la Vieille*. | Andorre la Vella
IT | Italie | l' | Rome | Tous les *chemins* mènent à Rome.
VA | Vatican | le | Vatican | Le *plus petit* État du monde, dans Rome. | Cité du Vatican | Cité du Vatican | Moins de 1 000 habitants.
SM | Saint-Marin |  | Saint-Marin | Même nom, *pays et ville*, sur un mont.
MT | Malte |  | La Valette | Le chevalier *de La Valette* a défendu l'île. | Valette
`,
);
region(
  "eub",
  "Europe",
  "Balkans et Grèce",
  `
BA | Bosnie-Herzégovine | la | Sarajevo | *Sarah* y va : Sara-jevo. |  | Bosnie
RS | Serbie | la | Belgrade | Un *bel* officier a pris du *grade*. |  |  | Superficie sans le Kosovo.
ME | Monténégro | le | Podgorica | *Pod gorica* : au pied de la petite colline.
XK | Kosovo | le | Pristina | Une chemise *propre*, pristine : Pristina. |  |  | Indépendance déclarée en 2008 ; reconnue par une partie des pays.
AL | Albanie | l' | Tirana | Un *tyran* chassé d'Albanie : Tirana.
MK | Macédoine du Nord | la | Skopje | On mange la macédoine au *scope* : Skop-ié. |  | Macédoine
GR | Grèce | la | Athènes | La déesse *Athéna*.
`,
);
region(
  "aso1",
  "Asie",
  "Proche-Orient",
  `
TR | Turquie | la | Ankara | Pas Istanbul ! Une *ancre à rat* : Ankara. |  | Türkiye
CY | Chypre |  | Nicosie | *Nicole* cueille des cyprès : Nico-sie. |  |  | Membre de l'Union européenne, classé en Asie par l'ONU.
SY | Syrie | la | Damas | Un jeu de *dames* à Damas.
LB | Liban | le | Beyrouth | Un *cèdre* au bord de la *route* : Bey-routh.
IL | Israël |  | Jérusalem | La ville des *trois* religions. | Tel-Aviv |  | Capitale déclarée par Israël. La plupart des pays gardent leur ambassade à Tel-Aviv.
PS | Palestine | la | Jérusalem-Est | *Est* de Jérusalem ; le gouvernement travaille à Ramallah. | Ramallah, Jérusalem |  | Capitale proclamée : Jérusalem-Est. Siège du gouvernement : Ramallah.
JO | Jordanie | la | Amman | *Amman* : un *amant* traverse le Jourdain.
IQ | Irak | l' | Bagdad | Une *bague* pour *dad* : Bag-dad. |  | Iraq
`,
);
region(
  "aso2",
  "Asie",
  "Péninsule arabique",
  `
SA | Arabie saoudite | l' | Riyad | Un *riad* : jardin et maison arabe.
YE | Yémen | le | Sanaa | *Sana* veut dire fortifiée. *Sana* sourit au Yémen. |  |  | Tenue par les Houthis ; Aden sert de siège provisoire au gouvernement reconnu.
OM | Oman |  | Mascate | Une *mascotte* sur la plage d'Oman.
AE | Émirats arabes unis | les | Abou Dabi | Pas Dubaï ! *Abou* a dit *A* avant D. | Abu Dhabi | Émirats
QA | Qatar | le | Doha | *Doha* : un doigt dans le Golfe.
BH | Bahreïn |  | Manama | *Ma nana m'a* offert une perle : Manama.
KW | Koweït | le | Koweït | Même nom, *pays et ville*. | Koweït City
`,
);
region(
  "asc",
  "Asie",
  "Caucase, Iran, Asie centrale",
  `
GE | Géorgie | la | Tbilissi | *Tbili* : l'eau tiède des bains.
AM | Arménie | l' | Erevan | *Hé, rêvant* du mont Ararat : Erevan.
AZ | Azerbaïdjan | l' | Bakou | *Bat le cou*, le vent souffle : Bakou.
IR | Iran | l' | Téhéran | Du *thé* et l'I*ran* : Thé-hé-ran.
KZ | Kazakhstan | le | Astana | *Astana* veut dire capitale. |  |  | S'est appelée Noursoultan de 2019 à 2022.
UZ | Ouzbékistan | l' | Tachkent | Une *tache* sur la route de la soie : Tach-kent.
TM | Turkménistan | le | Achgabat | *Achète* un *cabas* : Achga-bat.
KG | Kirghizistan | le | Bichkek | Une *biche* mange un *cake* : Bich-kek.
TJ | Tadjikistan | le | Douchanbé | On prend sa *douche* le lundi (*douchanbé*, en tadjik).
`,
);
region(
  "ass",
  "Asie",
  "Asie du Sud",
  `
AF | Afghanistan | l' | Kaboul | Une *boule* de neige : Ka-boul. |  |  | Drapeau tricolore utilisé à l'ONU ; les talibans utilisent un drapeau blanc.
PK | Pakistan | le | Islamabad | La cité de l'*islam*. Pas Karachi !
IN | Inde | l' | New Delhi | La *nouvelle* Delhi. | Delhi
NP | Népal | le | Katmandou | Un *chat* mendiant : *Cat* mandou.
BT | Bhoutan | le | Thimphou | *Tim* est *fou* des montagnes : Thim-phou. | Thimphu
BD | Bangladesh | le | Dacca | *D'accord* ! Dac-ca. | Dhaka
LK | Sri Lanka | le | Sri Jayawardenepura Kotte | *Kotte*, tout près de Colombo. | Kotte, Colombo, Sri Jayawardenapura, Sri Jayewardenepura Kotte |  | Le Parlement est à Kotte ; Colombo est la grande ville.
MV | Maldives | les | Malé | On fait sa *malle* pour les *Mal*-dives.
`,
);
region(
  "ase",
  "Asie",
  "Asie de l'Est",
  `
CN | Chine | la | Pékin | Le canard laqué de *Pékin*. | Beijing
MN | Mongolie | la | Oulan-Bator | *Oulan Bator* : le héros rouge.
KP | Corée du Nord | la | Pyongyang | *Ping-pong* au Nord : Pyong-yang.
KR | Corée du Sud | la | Séoul | *Seul* au Sud : Séoul.
JP | Japon | le | Tokyo | *To-kyo*, retourne : Kyo-to, l'ancienne capitale.
TW | Taïwan |  | Taipei | *Tai*-wan, *Tai*-pei : même début. |  |  | Se gouverne seule ; la Chine la revendique. Pas membre de l'ONU.
`,
);
region(
  "asm1",
  "Asie",
  "Asie du Sud-Est, continent",
  `
MM | Birmanie | la | Naypyidaw | *Naypyidaw* : demeure des rois. Pas Rangoun ! | Naypyitaw, Nay Pyi Taw | Myanmar
TH | Thaïlande | la | Bangkok | *Bang*, le *coq* thaï chante.
LA | Laos | le | Vientiane | *Viens, Diane*, au bord du Mékong.
KH | Cambodge | le | Phnom Penh | *Phnom* : la colline de madame *Penh*. | Pnom Penh
VN | Viêt Nam | le | Hanoï | *Hanoï*, comme les tours du jeu de disques. |  | Vietnam
`,
);
region(
  "asm2",
  "Asie",
  "Asie du Sud-Est, îles",
  `
MY | Malaisie | la | Kuala Lumpur | Un *koala* qui grimpe aux tours *Petronas*. | Putrajaya |  | Le gouvernement siège à Putrajaya.
SG | Singapour |  | Singapour | *Cité-État* : la ville est le pays.
BN | Brunei | le | Bandar Seri Begawan | *Bandar* : le port, la ville du sultan. | Bandar | Brunéi
ID | Indonésie | l' | Jakarta | *Jacques* a une *carte* de dix-sept mille îles. |  |  | Nusantara est en construction ; Jakarta reste la capitale (Cour constitutionnelle, mai 2026).
PH | Philippines | les | Manille | Une *manille* : Philippe joue aux cartes. | Manila
TL | Timor oriental | le | Dili | *Dis, Lili*, où est Timor ? | | Timor-Leste, Timor
`,
);
region(
  "amn",
  "Amérique",
  "Amérique du Nord",
  `
CA | Canada | le | Ottawa | *Oh, t'as ouah* de la neige ! Pas Toronto ni Montréal.
US | États-Unis | les | Washington | Le président *Washington*. Pas New York ! | Washington DC | USA, États-Unis d'Amérique
MX | Mexique | le | Mexico | Le pays a donné son *nom*. | Mexico City
GT | Guatemala | le | Guatemala | Même nom, *pays et ville*. | Guatemala Ciudad, Ciudad de Guatemala
BZ | Belize | le | Belmopan | Le *bel* et *mou pan* de forêt : Bel-mo-pan. |  | Bélize
`,
);
region(
  "amc",
  "Amérique",
  "Amérique centrale",
  `
SV | Salvador | le | San Salvador | *Saint* Sauveur dans le pays du Sauveur. |  | El Salvador
HN | Honduras | le | Tegucigalpa | *Tes goûts, c'est Galpa* : Tegu-ci-galpa. | Comayagüela |  | Drapeau revenu au bleu foncé en janvier 2026.
NI | Nicaragua | le | Managua | Le *manager* de l'*agua*, l'eau : Man-agua.
CR | Costa Rica | le | San José | *José* boit un café sur la côte riche.
PA | Panama | le | Panama | Même nom, *pays et ville*, au bord du canal. | Panama City, Ciudad de Panama
`,
);
region(
  "ama1",
  "Amérique",
  "Grandes Antilles",
  `
CU | Cuba |  | La Havane | Un *cigare* de La Havane. | Havane
HT | Haïti |  | Port-au-Prince | Le *Prince* était un bateau.
DO | République dominicaine | la | Saint-Domingue | *Domi*-nicaine, *Domi*-ngue. | Santo Domingo
JM | Jamaïque | la | Kingston | *King's town* : la ville du roi du reggae. Finit par *-ton*.
BS | Bahamas | les | Nassau | La fusée de la *Nasa* tombe aux Bahamas : Nassau.
TT | Trinité-et-Tobago |  | Port-d'Espagne | *Port* construit par l'*Espagne*. | Port of Spain | Trinidad-et-Tobago, Trinidad
`,
);
region(
  "ama2",
  "Amérique",
  "Petites Antilles",
  `
AG | Antigua-et-Barbuda |  | Saint John's | *Saint Jean* en anglais, comme une fête à la plage. | Saint-Jean, St John's
KN | Saint-Christophe-et-Niévès |  | Basseterre | *Basse terre* au pied du volcan. | Basse-Terre | Saint-Kitts-et-Nevis, Saint Kitts
DM | Dominique | la | Roseau | Un *roseau* pousse au bord de la rivière.
LC | Sainte-Lucie |  | Castries | Le marquis de *Castries*, ministre français.
VC | Saint-Vincent-et-les-Grenadines |  | Kingstown | *King's town* : finit par *-town*, avec un W. |  | Saint-Vincent
BB | Barbade | la | Bridgetown | La ville du *pont* (*bridge*).
GD | Grenade | la | Saint-Georges | Saint *Georges* lance une grenade. | Saint George's, St George's
`,
);
region(
  "ams1",
  "Amérique",
  "Amérique du Sud, nord",
  `
CO | Colombie | la | Bogota | *Beau, gothique* et haut perché : Bogota.
VE | Venezuela | le | Caracas | *Cara cas* : un carnet en éclats.
GY | Guyana | le | Georgetown | La ville du roi *George*. |  | Guyane britannique
SR | Suriname | le | Paramaribo | *Paras* et *maris* au bord du fleuve : Para-mari-bo.
EC | Équateur | l' | Quito | Je suis *quitte* avec l'Équateur : Quito.
PE | Pérou | le | Lima | Je me *lime* les ongles au Pérou.
`,
);
region(
  "ams2",
  "Amérique",
  "Amérique du Sud, sud",
  `
BR | Brésil | le | Brasilia | *Brasil* + *ia*. Pas Rio ni São Paulo !
BO | Bolivie | la | Sucre | Un morceau de *sucre* ; La Paz a le gouvernement. | La Paz |  | Sucre est la capitale de la Constitution ; le gouvernement est à La Paz.
PY | Paraguay | le | Asuncion | L'*Assomption*, le 15 août, jour de sa fondation.
UY | Uruguay | l' | Montevideo | *Monte, vidéo* : on filme la colline.
AR | Argentine | l' | Buenos Aires | *Bons airs* de tango.
CL | Chili | le | Santiago | *Saint Jacques* mange un chili. | Santiago du Chili
`,
);
region(
  "oc1",
  "Océanie",
  "Océanie : les plus grands",
  `
AU | Australie | l' | Canberra | Pas Sydney ! Le *canne berra* : un kangourou à canne.
NZ | Nouvelle-Zélande | la | Wellington | Une botte *Wellington* au pays des moutons.
PG | Papouasie-Nouvelle-Guinée | la | Port Moresby | Le *port* trouvé par le capitaine Moresby. |  | Papouasie
SB | Îles Salomon | les | Honiara | *Honni* soit le roi Salomon : Honi-ara. |  | Salomon
VU | Vanuatu | le | Port-Vila | Une *villa* au port.
FJ | Fidji | les | Suva | *Ça va* ? *Su-va* aux Fidji. |  | Îles Fidji
`,
);
region(
  "oc2",
  "Océanie",
  "Océanie : les petits États",
  `
WS | Samoa | les | Apia | *A pied* à Samoa : Api-a.
TO | Tonga | les | Nuku'alofa | *Alofa* : l'amour. *Nu*, il danse avec amour. | Nukualofa
TV | Tuvalu | les | Funafuti | *Fun, à fou, tie* : Funa-futi.
KI | Kiribati | les | Tarawa-Sud | *Tara* va au sud : Tarawa-*Sud*. | Tarawa, Bairiki, South Tarawa
NR | Naoero |  | Yaren | *Y a rien* d'officiel : Yaren. |  | Nauru | Nauru a pris le nom de Naoero en juin 2026. Yaren joue le rôle de capitale.
FM | Micronésie | la | Palikir | Une *pâle* petite île : Pali-kir. |  | États fédérés de Micronésie
MH | Îles Marshall | les | Majuro | Le *major* Marshall : Major-o. |  | Marshall
PW | Palaos | les | Ngerulmud | *N'gère* pas la boue (*mud*) : Ngerul-mud. | Melekeok | Palau
`,
);
const LANDS_FROM = COUNTRIES.length; // la suite : territoires, dans un cours à part
/* Territoires : « astuce » donne le pays dont ils dépendent. */
region(
  "te1",
  "Territoires",
  "Territoires français d'Amérique et de l'océan Indien",
  `
GP | Guadeloupe | la | Basse-Terre | Département français. |  |  | Pointe-à-Pitre est la ville la plus connue.
MQ | Martinique | la | Fort-de-France | Département français.
GF | Guyane | la | Cayenne | Département français.  |  | Guyane française
RE | La Réunion |  | Saint-Denis | Département français. |  | Réunion
YT | Mayotte |  | Mamoudzou | Département français.
PM | Saint-Pierre-et-Miquelon |  | Saint-Pierre | Collectivité française, près du Canada.
BL | Saint-Barthélemy |  | Gustavia | Collectivité française des Antilles.
MF | Saint-Martin |  | Marigot | Partie française de l'île.
`,
);
region(
  "te2",
  "Territoires",
  "Territoires du Pacifique",
  `
NC | Nouvelle-Calédonie | la | Nouméa | Territoire français.
PF | Polynésie française | la | Papeete | Territoire français. |  | Tahiti
WF | Wallis-et-Futuna |  | Mata-Utu | Territoire français.
GU | Guam |  | Hagatna | Territoire des États-Unis. | Agana
AS | Samoa américaines | les | Pago Pago | Territoire des États-Unis.
MP | Îles Mariannes du Nord | les | Saipan | Territoire des États-Unis. |  | Mariannes du Nord
CK | Îles Cook | les | Avarua | Liées à la Nouvelle-Zélande.
NU | Niue |  | Alofi | Liée à la Nouvelle-Zélande.
TK | Tokelau | les | Fakaofo | Territoire de la Nouvelle-Zélande. | Aucune, Nukunonu, Atafu |  | Pas de capitale officielle : le siège change d'atoll chaque année.
PN | Îles Pitcairn | les | Adamstown | Territoire britannique. |  | Pitcairn
`,
);
region(
  "te3",
  "Territoires",
  "Territoires des Antilles",
  `
PR | Porto Rico |  | San Juan | Territoire des États-Unis.
VI | Îles Vierges des États-Unis | les | Charlotte-Amélie | Territoire des États-Unis. | Charlotte Amalie | Îles Vierges américaines
VG | Îles Vierges britanniques | les | Road Town | Territoire britannique.
KY | Îles Caïmans | les | George Town | Territoire britannique. |  | Caïmans
BM | Bermudes | les | Hamilton | Territoire britannique.
TC | Îles Turques-et-Caïques | les | Cockburn Town | Territoire britannique. |  | Turques-et-Caïques
AI | Anguilla |  | The Valley | Territoire britannique. | La Vallée
MS | Montserrat |  | Plymouth | Territoire britannique. | Brades, Little Bay |  | Plymouth a été détruite par le volcan en 1997 ; le gouvernement est à Brades.
`,
);
region(
  "te4",
  "Territoires",
  "Territoires néerlandais et de l'Atlantique Sud",
  `
AW | Aruba |  | Oranjestad | Pays du royaume des Pays-Bas.
CW | Curaçao |  | Willemstad | Pays du royaume des Pays-Bas.
SX | Sint Maarten |  | Philipsburg | Partie néerlandaise de l'île de Saint-Martin.
BQ | Bonaire, Saint-Eustache et Saba |  | Kralendijk | Communes des Pays-Bas aux Antilles. | Oranjestad, The Bottom | Pays-Bas caribéens, Bonaire
FK | Îles Malouines | les | Stanley | Territoire britannique, revendiqué par l'Argentine. | Port Stanley | Malouines, Falkland
SH | Sainte-Hélène |  | Jamestown | Territoire britannique, avec Ascension et Tristan da Cunha.
EH | Sahara occidental | le | Laâyoune | Territoire disputé entre le Maroc et le Front Polisario. | El Aaiun, Laayoune |  | L'ONU le classe parmi les territoires non autonomes.
`,
);
region(
  "te5",
  "Territoires",
  "Territoires d'Europe et de l'Arctique",
  `
GL | Groenland | le | Nuuk | Territoire autonome du Danemark.
FO | Îles Féroé | les | Torshavn | Territoire autonome du Danemark. |  | Féroé
AX | Îles Åland | les | Mariehamn | Territoire autonome de Finlande. |  | Aland
GI | Gibraltar |  | Gibraltar | Territoire britannique.
IM | Île de Man | l' | Douglas | Dépend de la Couronne britannique.
JE | Jersey |  | Saint-Hélier | Dépend de la Couronne britannique. | Saint Helier
GG | Guernesey |  | Saint-Pierre-Port | Dépend de la Couronne britannique. | Saint Peter Port
SJ | Svalbard | le | Longyearbyen | Archipel de la Norvège. |  | Spitzberg
`,
);
region(
  "te6",
  "Territoires",
  "Territoires d'Asie et d'Australie",
  `
HK | Hong Kong |  | Hong Kong | Région de Chine, depuis 1997. | Victoria
MO | Macao |  | Macao | Région de Chine, depuis 1999.
CX | Île Christmas | l' | Flying Fish Cove | Territoire de l'Australie.
CC | Îles Cocos | les | West Island | Territoire de l'Australie. |  | Cocos
NF | Île Norfolk | l' | Kingston | Territoire de l'Australie. |  | Norfolk
`,
);
