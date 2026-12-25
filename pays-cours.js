/* Pays du monde, 2e partie : drapeaux, nombres, comparaison des réponses écrites et leçons (cours « pm »). */
const COUNTRY = Object.fromEntries(COUNTRIES.map((x) => [x.c, x])),
  STATES = COUNTRIES.slice(0, LANDS_FROM); // les 197 pays, sans les territoires
const CONTINENTS = ["Afrique", "Amérique", "Asie", "Europe", "Océanie"];
/* Ces territoires utilisent le drapeau du pays dont ils dépendent : leur drapeau n'est jamais demandé. */
const BORROWED = {
  GP: "FR",
  MQ: "FR",
  GF: "FR",
  RE: "FR",
  YT: "FR",
  PM: "FR",
  BL: "FR",
  MF: "FR",
  NC: "FR",
  BQ: "NL",
  SJ: "NO",
};
/* Presque le même drapeau : jamais l'un contre l'autre, et la première lettre est donnée. */
const LOOKALIKE = { TD: "RO", RO: "TD", ID: "MC", MC: "ID" };

/* ---------- drapeaux ---------- */
const FLAG_COLS = 8,
  FLAG_ROWS = 5;
function flagV(c, size = "") {
  const at = FLAG_ORDER.indexOf(c),
    i = at % (FLAG_COLS * FLAG_ROWS),
    x = ((i % FLAG_COLS) / (FLAG_COLS - 1)) * 100,
    y = (Math.floor(i / FLAG_COLS) / (FLAG_ROWS - 1)) * 100;
  return `<span class="flag ${size}" role="img" aria-label="Drapeau"><i style="background-image:url(drapeaux-${Math.floor(at / (FLAG_COLS * FLAG_ROWS)) + 1}.webp);background-position:${x}% ${y}%"></i></span>`;
}

/* ---------- noms et nombres ---------- */
const countryFull = ({ art, n }) => (art === "l'" ? art + n : art ? `${art} ${n}` : n);
const countryOf = ({ art, n }) =>
  ({ le: "du ", la: "de la ", les: "des ", "l'": "de l'" })[art] === undefined
    ? (/^[aeiouhàâéèêëîïôöû]/i.test(n) ? "d'" : "de ") + n
    : { le: "du ", la: "de la ", les: "des ", "l'": "de l'" }[art] + n;
const areaOf = (c) => FIGURES_BY_COUNTRY[c][0],
  peopleOf = (c) => FIGURES_BY_COUNTRY[c][1],
  neighbours = (c) => FIGURES_BY_COUNTRY[c][2].split(" ").filter(Boolean);
const threeDigits = (n) => {
  const unit = 10 ** Math.max(0, Math.floor(Math.log10(n)) - 2);
  return Math.round(n / unit) * unit;
};
const frNumber = (n) =>
  String(n)
    .replace(".", ",")
    .replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f");
/* « exact » pour la fiche, trois chiffres utiles pour les questions et les défis. */
const areaText = (c, exact) => `${frNumber(exact || areaOf(c) < 1 ? areaOf(c) : threeDigits(areaOf(c)))} km²`;
function peopleText(c) {
  const n = peopleOf(c);
  if (n >= 1e9) return `${frNumber(Math.round(n / 1e7) / 100)} milliard`;
  if (n >= 1e8) return `${frNumber(Math.round(n / 1e6))} millions`;
  if (n >= 1e6) return `${frNumber(Math.round(n / 1e5) / 10)} million${n >= 2e6 ? "s" : ""}`;
  return frNumber(threeDigits(n));
}
const peopleLine = (c) => `${peopleText(c)} ${peopleOf(c) >= 1e6 ? "d'" : ""}habitants`;

/* ---------- réponses écrites ---------- */
/* Une lettre ajoutée, oubliée ou changée ? */
function oneSlip(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
const SLIP_FROM = 6; // sous six lettres, une faute change trop le mot
const allPlaces = {
  cap: new Set(COUNTRIES.flatMap((x) => [x.cap, ...x.caps].map(norm))),
  name: new Set(COUNTRIES.flatMap((x) => [x.n, ...x.names].map(norm))),
};
const bare = (s) =>
  norm(
    String(s)
      .trim()
      .replace(/^(la|le|les|l['’])\s*(?=[A-ZÀ-Üa-zà-ü]{3})/i, ""),
  );
/* Accents, tirets et majuscules ne comptent pas. Une seule faute de frappe passe, sauf si elle donne un autre lieu. */
function placeSame(given, good, kind) {
  const said = [norm(given), bare(given)].filter(Boolean),
    right = good.flatMap((x) => [norm(x), bare(x)]);
  if (said.some((s) => right.includes(s))) return true;
  if (said.some((s) => allPlaces[kind].has(s))) return false;
  return said.some((s) => right.some((r) => r.length >= SLIP_FROM && oneSlip(s, r)));
}
const capitalSame = (given, x) => placeSame(given, [x.cap, ...x.caps], "cap"),
  countrySame = (given, x) => placeSame(given, [x.n, ...x.names], "name");

/* ---------- mauvaises réponses ---------- */
const steady = (a, b) => [...(a + b)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7); // mélange toujours pareil
/* Pays proches d'abord : même région, puis même continent. */
const countryLures = (x, { flag } = {}) =>
  (x.cont === "Territoires" ? COUNTRIES.slice(LANDS_FROM) : STATES)
    .filter((o) => o !== x && o.cap !== x.cap && !(flag && (BORROWED[o.c] || LOOKALIKE[o.c] === x.c)))
    .sort(
      (a, b) =>
        (b.reg === x.reg) - (a.reg === x.reg) ||
        (b.cont === x.cont) - (a.cont === x.cont) ||
        steady(x.c, a.c) - steady(x.c, b.c),
    );
const NUMBER_GAP = 1.7; // les nombres proposés sont toujours nettement différents
function numberLures(x, value, text) {
  const out = [x.c];
  const list = [...STATES].sort((a, b) => steady(x.n, a.c) - steady(x.n, b.c));
  // Du même ordre de grandeur d'abord ; pour les tout petits, il faut chercher plus loin.
  for (const most of [30, 1000, Infinity])
    for (const o of list) {
      const far = (c) => Math.max(value(o.c), value(c)) / Math.min(value(o.c), value(c));
      if (out.length < 4 && far(x.c) < most && out.every((c) => far(c) >= NUMBER_GAP)) out.push(o.c);
    }
  return out.slice(1).map(text);
}
const plainTip = (x) => x.tip.replace(/\*/g, "");

/* ---------- leçons ---------- */
const landCard = (x) => `<section class="land">${flagV(x.c, "big")}<h3>${x.n}</h3>
  <p class="cap">${x.cap}</p><table><tbody><tr><td>Superficie</td><td>${areaText(x.c, true)}</td></tr><tr><td>Population</td><td>${peopleText(x.c)}</td></tr>${
    neighbours(x.c).length
      ? `<tr><td>Voisins</td><td>${neighbours(x.c)
          .map((c) => COUNTRY[c].n)
          .join(", ")}</td></tr>`
      : x.cont === "Territoires"
        ? ""
        : "<tr><td>Voisins</td><td>Aucun, c'est une île ou un archipel</td></tr>"
  }</tbody></table>${x.cont === "Territoires" ? `<p>${x.tip}</p>` : `<p class="lieu"><b>Astuce.</b> ${frBold(x.tip)}</p>`}${BORROWED[x.c] ? `<p class="m">Drapeau officiel : celui ${countryOf(COUNTRY[BORROWED[x.c]])}.</p>` : ""}${x.note ? `<p class="m">${x.note}</p>` : ""}</section>`;
const asksCapital = (x) => ({
  ask: `Capitale ${countryOf(x)} ?`,
  good: x.cap,
  bad: [],
  also: x.caps,
  why: plainTip(x),
  place: x.c,
});
const asksFlag = (x) => ({
  ask: "À qui est ce drapeau ?",
  flag: x.c,
  good: x.n,
  bad: countryLures(x, { flag: true })
    .slice(0, 3)
    .map((o) => o.n),
  also: [],
  why: `Capitale : ${x.cap}.`,
});
const asksNumber = (x, area) => ({
  ask: `${area ? "Superficie" : "Population"} ${countryOf(x)} ?`,
  good: area ? areaText(x.c) : peopleText(x.c),
  bad: numberLures(x, area ? areaOf : peopleOf, area ? (c) => areaText(c) : peopleText),
  also: [],
  why: "",
});
const regionLesson = ({ id, title, continent, list }) => ({
  id,
  t: title,
  continent,
  read: `<p>${list.length} fiches. Regarde le drapeau, dis la capitale à voix haute, puis lis l'astuce.</p>${list.map(landCard).join("")}`,
  items: [
    ...list.filter((x) => !BORROWED[x.c]).map(asksFlag),
    ...list.filter((x) => x.c !== "TK").map(asksCapital), // Tokelau n'a pas de capitale
    ...list.map((x, i) => asksNumber(x, i % 2 === 0)),
  ],
});

/* Drapeaux qui se ressemblent : « codes | différence ». Ajouter à la fin. */
const TWINS = `
TD RO | Le bleu du *Tchad* est plus foncé.
ID MC PL | *Indonésie* et *Monaco* : rouge en haut, et Monaco est plus carré. *Pologne* : blanc en haut.
CI IE | L'orange touche le mât : *Côte d'Ivoire*. Le vert touche le mât : *Irlande*.
IT MX | *Mexique* : un aigle au milieu.
ML GN SN | *Mali* : vert d'abord. *Guinée* : rouge d'abord. *Sénégal* : une étoile verte.
NL LU | Le bleu du *Luxembourg* est plus clair.
AU NZ | *Nouvelle-Zélande* : quatre étoiles rouges. *Australie* : six étoiles blanches.
NO IS | *Norvège* : fond rouge. *Islande* : fond bleu.
CO EC VE | *Colombie* : rien dessus. *Équateur* : des armoiries. *Venezuela* : huit étoiles.
RU SI SK | *Russie* : rien dessus. *Slovénie* : petit blason avec une montagne. *Slovaquie* : grand blason avec une croix.
QA BH | *Qatar* : bordeaux, très long. *Bahreïn* : rouge vif, cinq dents.
PS JO SD | *Jordanie* : une étoile dans le triangle rouge. *Palestine* : triangle rouge sans étoile. *Soudan* : triangle vert.
YE EG IQ SY | *Yémen* : rien dessus. *Égypte* : un aigle. *Irak* : une phrase verte. *Syrie* : vert en haut, trois étoiles rouges.
SV NI HN | *Honduras* : cinq étoiles. *Salvador* : une couronne de lauriers. *Nicaragua* : un triangle seul, bleu plus clair.
US LR MY | *Liberia* : une seule étoile. *Malaisie* : un croissant et un soleil.
TR TN | *Tunisie* : tout est dans un disque blanc.
AT LV | *Lettonie* : rouge très foncé, bande blanche mince.
GA SL | Au milieu, *Gabon* : jaune. *Sierra Leone* : blanc.
TH CR | Au milieu, *Thaïlande* : bleu. *Costa Rica* : rouge.
JP BD PW | *Japon* : rouge sur blanc. *Bangladesh* : rouge sur vert. *Palaos* : jaune sur bleu.
BE DE | *Belgique* : bandes debout. *Allemagne* : bandes couchées.
MD AD | *Moldavie* : un aigle. *Andorre* : un blason carré, sans aigle.
FI DK SE | *Finlande* : croix bleue. *Danemark* : croix blanche. *Suède* : croix jaune.
CU TG | *Cuba* : triangle rouge. *Togo* : carré rouge.`
  .trim()
  .split("\n")
  .map((r) => {
    const [codes, why] = r.split(" | ");
    return { codes: codes.split(" "), why };
  });
/* La ville célèbre n'est pas la capitale : « code | fausse, fausse ». */
const FAMOUS = `
AU | Sydney, Melbourne
CA | Toronto, Montréal
US | New York, Los Angeles
BR | Rio de Janeiro, São Paulo
TR | Istanbul, Izmir
CH | Genève, Zurich
NG | Lagos, Kano
CI | Abidjan, Bouaké
CM | Douala, Garoua
TZ | Dar es Salam, Arusha
BI | Bujumbura, Ngozi
BJ | Cotonou, Parakou
GQ | Malabo, Bata
MA | Casablanca, Marrakech
PK | Karachi, Lahore
IN | Mumbai, Calcutta
CN | Shanghai, Hong Kong
MM | Rangoun, Mandalay
VN | Hô Chi Minh-Ville, Hué
KZ | Almaty, Chimkent
AE | Dubaï, Charjah
NZ | Auckland, Christchurch
EC | Guayaquil, Cuenca
BZ | Belize City, San Pedro
ZA | Johannesburg, Durban`
  .trim()
  .split("\n")
  .map((r) => {
    const [c, no] = r.split(" | ");
    return { c, no: no.split(", ") };
  });
const twinQuestions = () =>
  TWINS.flatMap(({ codes, why }, i) =>
    [codes[i % codes.length]].map((c) => ({
      ask: "À qui est ce drapeau ?",
      flag: c,
      good: COUNTRY[c].n,
      bad: [
        ...codes.filter((o) => o !== c),
        ...countryLures(COUNTRY[c], { flag: true })
          .map((o) => o.c)
          .filter((o) => !codes.includes(o)),
      ]
        .slice(0, 3)
        .map((o) => COUNTRY[o].n),
      also: [],
      why: why.replace(/\*/g, ""),
      code: c,
    })),
  );
const famousQuestions = () =>
  FAMOUS.map(({ c, no }) => ({
    ask: `Capitale ${countryOf(COUNTRY[c])} ?`,
    good: COUNTRY[c].cap,
    bad: no,
    also: [],
    why: plainTip(COUNTRY[c]),
    code: c,
  }));
const topList = (value, text, n, list = STATES) =>
  `<ol>${[...list]
    .sort((a, b) => value(b.c) - value(a.c))
    .slice(0, n)
    .map((x) => `<li><b>${x.n}</b> : ${text(x.c)}</li>`)
    .join("")}</ol>`;
const WORLD_EXTRA = {
  methode: lecon(
    "methode",
    "Retenir 197 capitales : la méthode",
    `
- *Un pays, une image* : relie le nom de la capitale à une image drôle. Chaque fiche te donne une astuce ; la tienne marche encore mieux.
- *Une région, un palais* : range les pays d'une région dans une pièce que tu connais, un pays par meuble.
- *Le drapeau d'abord* : regarde-le trois secondes, ferme les yeux, dis ses couleurs dans l'ordre.
- *Les nombres par comparaison* : la Côte d'Ivoire fait 322 000 km² et 32,7 millions d'habitants. Compare chaque pays au tien.
- *Trois chiffres suffisent* : 322 000 km², pas 322 463.
- *Écris le nom* : choisir une réponse est facile, l'écrire sans aide prouve que tu sais.
- *Reviens* après 1, 7 et 30 jours.
Continent | Nombre de pays
Afrique | 54
Asie | 49
Europe | 45
Amérique | 35
Océanie | 14
> 54, 49, 45, 35, 14 : le total fait *197*.`,
    `
Combien de pays dans cette appli ? || 197 | 157 | 247
Combien de pays en Afrique ? || 54 | 44 | 64
Combien de pays en Asie ? || 49 | 39 | 59
Combien de pays en Europe ? || 45 | 35 | 55
Combien de pays en Amérique ? || 35 | 25 | 45
Combien de pays en Océanie ? || 14 | 24 | 4
Combien de membres à l'ONU ? || 193 | 197 | 183
Superficie de la Côte d'Ivoire ? || 322 000 km² | 32 000 km² | 932 000 km²
Pour prouver que je sais, je dois || écrire le nom | relire la liste | choisir au hasard
Je range une région dans || une pièce que je connais | un tableau vide | un seul mot`,
  ),
  records: {
    id: "records",
    t: "Records : les plus grands, les plus peuplés",
    read: `<h3>Les dix plus grands</h3>${topList(areaOf, areaText, 10)}<h3>Les dix plus peuplés</h3>${topList(peopleOf, peopleText, 10)}<h3>Les cinq plus petits</h3><ol>${[
      ...STATES,
    ]
      .sort((a, b) => areaOf(a.c) - areaOf(b.c))
      .slice(0, 5)
      .map((x) => `<li><b>${x.n}</b> : ${areaText(x.c)}</li>`)
      .join("")}</ol><h3>En Afrique</h3><p>Les cinq plus grands :</p>${topList(
      areaOf,
      areaText,
      5,
      STATES.filter((x) => x.cont === "Afrique"),
    )}<p>Les cinq plus peuplés :</p>${topList(
      peopleOf,
      peopleText,
      5,
      STATES.filter((x) => x.cont === "Afrique"),
    )}<p class="lieu"><b>Astuce.</b> Un repère par taille : Côte d'Ivoire 322 000 km², France 552 000, Algérie 2,4 millions, Russie 17 millions.</p>`,
    items: `
Le plus grand pays du monde || Russie | Canada | Chine | États-Unis
Le deuxième plus grand || Canada | Russie | Brésil | Australie
Le plus petit pays du monde || Vatican | Monaco | Malte | Naoero
Le deuxième plus petit || Monaco | Saint-Marin | Liechtenstein | Tuvalu
Le plus peuplé du monde || Inde | Chine | États-Unis | Indonésie
Le deuxième plus peuplé || Chine | Inde | États-Unis | Russie
Le troisième plus peuplé || États-Unis | Indonésie | Brésil | Pakistan
Le plus grand pays d'Afrique || Algérie | Soudan | Libye | Nigeria
Le plus peuplé d'Afrique || Nigeria | Éthiopie | Égypte | Afrique du Sud
Le plus grand pays d'Amérique du Sud || Brésil | Argentine | Pérou | Colombie
Le plus grand pays d'Océanie || Australie | Papouasie-Nouvelle-Guinée | Nouvelle-Zélande | Fidji`
      .trim()
      .split("\n")
      .map(frQuestion),
  },
  jumeaux: {
    id: "jumeaux",
    t: "Drapeaux qui se ressemblent",
    read: `<p>Regarde chaque groupe et cherche la différence avant de lire.</p>${TWINS.map(({ codes, why }) => `<section class="land twins"><div class="r">${codes.map((c) => `<figure>${flagV(c)}<figcaption>${COUNTRY[c].n}</figcaption></figure>`).join("")}</div><p>${frBold(why)}</p></section>`).join("")}`,
    items: twinQuestions(),
  },
  pieges: {
    id: "pieges",
    t: "Capitales pièges",
    read: `<p>La ville la plus connue n'est pas toujours la capitale.</p><div class="grid2"><table><tr><th>Pays</th><th>Capitale</th><th>Pas elle</th></tr>${FAMOUS.map(({ c, no }) => `<tr><td>${COUNTRY[c].n}</td><td><b>${COUNTRY[c].cap}</b></td><td>${no[0]}</td></tr>`).join("")}</table></div><h3>Noms presque pareils</h3><ul><li><b>Kingston</b> : Jamaïque. <b>Kingstown</b> : Saint-Vincent.</li><li><b>Budapest</b> : Hongrie. <b>Bucarest</b> : Roumanie.</li><li><b>Brazzaville</b> : Congo. <b>Kinshasa</b> : République démocratique du Congo.</li><li><b>Bissau</b>, <b>Conakry</b>, <b>Ciudad de la Paz</b>, <b>Port Moresby</b> : les quatre Guinées.</li></ul><h3>Plusieurs capitales</h3><ul>${["ZA", "BO", "BJ", "NL", "LK", "MY", "SZ"].map((c) => `<li><b>${COUNTRY[c].n}</b>. ${COUNTRY[c].cap}. ${COUNTRY[c].note}</li>`).join("")}</ul>`,
    items: famousQuestions(),
  },
  autres: lecon(
    "autres",
    "États peu ou pas reconnus",
    `
Ces États se gouvernent eux-mêmes, mais presque aucun pays ne les reconnaît. Ils ne sont pas dans les 197.
Territoire | Capitale | Revendiqué par
Somaliland | Hargeisa | Somalie
Chypre du Nord | Nicosie-Nord | Chypre
Abkhazie | Soukhoumi | Géorgie
Ossétie du Sud | Tskhinvali | Géorgie
Transnistrie | Tiraspol | Moldavie
- *Dans les 197* : le Kosovo, Taïwan et la Palestine, que beaucoup de listes comptent à part.
- L'*Antarctique* n'a ni pays, ni capitale, ni habitants permanents.
> Regarde toujours *qui* a fait la liste : l'ONU compte 193 membres.`,
    `
Capitale du Somaliland >> Hargeisa
Capitale de l'Abkhazie || Soukhoumi | Tbilissi | Tiraspol
Capitale de la Transnistrie || Tiraspol | Chisinau | Tskhinvali
Capitale de l'Ossétie du Sud || Tskhinvali | Soukhoumi | Erevan
La Transnistrie est revendiquée par || la Moldavie | la Roumanie | la Russie
Le Somaliland est revendiqué par || la Somalie | l'Éthiopie | Djibouti
Capitale de l'Antarctique || il n'y en a pas | Ushuaïa | McMurdo
Combien de membres à l'ONU ? || 193 | 197 | 200`,
  ),
};
const WORLD_LESSONS = [
  WORLD_EXTRA.methode,
  ...WORLD_REGIONS.filter((r) => r.continent !== "Territoires").map(regionLesson),
  WORLD_EXTRA.jumeaux,
  WORLD_EXTRA.pieges,
  WORLD_EXTRA.records,
  ...WORLD_REGIONS.filter((r) => r.continent === "Territoires").map(regionLesson),
  WORLD_EXTRA.autres,
];
