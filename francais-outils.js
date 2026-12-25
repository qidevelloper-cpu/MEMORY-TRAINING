/* Français, 1re partie : écriture courte des leçons et conjugaison calculée.
   Une leçon = lecon(id, titre, texte, questions). Texte, une idée par ligne :
     « # » sous-titre, « - » point de liste, « > » astuce, « a | b | c » ligne de tableau (la première = titres), *mot* en gras.
   Questions, une par ligne :
     « question || bonne réponse | mauvaise | mauvaise ## explication »  choix ;
     « question >> réponse ~ autre réponse acceptée ## explication »     à écrire, accents compris. */
const frBold = (s) => s.replace(/\*([^*]+)\*/g, "<b>$1</b>");
function frHtml(text) {
  const out = [];
  let open = "";
  const block = (tag, html) => {
    if (open !== tag) {
      if (open) out.push(`</${open}>`);
      if (tag) out.push(`<${tag}>`);
      open = tag;
    }
    out.push(html);
  };
  for (const row of text.trim().split("\n")) {
    const s = frBold(row.trim()),
      cells = s.split(" | ");
    if (s.startsWith("# ")) block("", `<h3>${s.slice(2)}</h3>`);
    else if (s.startsWith("- ")) block("ul", `<li>${s.slice(2)}</li>`);
    else if (s.startsWith("> ")) block("", `<p class="lieu"><b>Astuce.</b> ${s.slice(2)}</p>`);
    else if (cells.length > 1) {
      const cell = open === "table" ? "td" : "th";
      block("table", `<tr>${cells.map((c) => `<${cell}>${c}</${cell}>`).join("")}</tr>`);
    } else block("", `<p>${s}</p>`);
  }
  if (open) out.push(`</${open}>`);
  return out.join("").replace(/<table>.*?<\/table>/g, (t) => `<div class="grid2">${t}</div>`);
}
/* { ask, good, bad: [mauvais choix], also: [autres réponses écrites acceptées], why } */
function frQuestion(row) {
  const [body, why = ""] = row.trim().split(" ## "),
    written = body.includes(" >> "),
    [ask, answers] = body.split(written ? " >> " : " || "),
    [good, ...rest] = answers.split(written ? " ~ " : " | ").map((x) => x.trim());
  return { ask: ask.trim(), good, bad: written ? [] : rest, also: written ? rest : [], why };
}
const lecon = (id, t, text, questions, verbs = null) => ({
  id,
  t,
  read: frHtml(text),
  items: questions.trim().split("\n").map(frQuestion),
  verbs, // { t: temps, v: verbes } : questions tirées au hasard en plus
});
/* Réponse écrite : les accents comptent, pas les majuscules, ni la forme de l'apostrophe, ni le point final. */
const frClean = (s) =>
  String(s)
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’ʼ`´]/g, "'")
    .replace(/œ/g, "oe")
    .replace(/[\s\u00a0\u202f]+/g, " ")
    .replace(/\s*'\s*/g, "'")
    .replace(/[.!?\s]+$/g, "")
    .trim();
const frSame = (given, good, also = []) => [good, ...also].some((x) => frClean(x) === frClean(given));

/* ---------- conjugaison ---------- */
const COMPOUND = { pc: "pr", pq: "im", fa: "fu" }; // temps de l'auxiliaire
const PERSONS = ["je", "tu", "il", "nous", "vous", "ils"];
const TENSES = {
  pr: "présent de l'indicatif",
  im: "imparfait",
  ps: "passé simple",
  fu: "futur simple",
  co: "conditionnel présent",
  sp: "subjonctif présent",
  si: "subjonctif imparfait",
  ip: "impératif présent",
  pc: "passé composé",
  pq: "plus-que-parfait",
  fa: "futur antérieur",
};
const ENDINGS = {
  im: "ais,ais,ait,ions,iez,aient",
  fu: "ai,as,a,ons,ez,ont",
  sp: "e,es,e,ions,iez,ent",
  psa: "ai,as,a,âmes,âtes,èrent",
  psi: "is,is,it,îmes,îtes,irent",
  psu: "us,us,ut,ûmes,ûtes,urent",
  psn: "ins,ins,int,înmes,întes,inrent",
  sia: "asse,asses,ât,assions,assiez,assent",
  sii: "isse,isses,ît,issions,issiez,issent",
  siu: "usse,usses,ût,ussions,ussiez,ussent",
  sin: "insse,insses,înt,inssions,inssiez,inssent",
};
const endings = (k) => ENDINGS[k].split(",");
/* Verbes irréguliers : présent (six formes) ; radical du futur ; passé simple « radical+type » ; participe passé ;
   puis, si besoin, s: subjonctif (six formes), g: participe présent, i: impératif (tu, nous, vous), e: auxiliaire être. */
const IRREGULAR = {
  être: [
    "suis,es,est,sommes,êtes,sont",
    "ser",
    "f+u",
    "été",
    { s: "sois,sois,soit,soyons,soyez,soient", g: "étant", i: "sois,soyons,soyez" },
  ],
  avoir: [
    "ai,as,a,avons,avez,ont",
    "aur",
    "e+u",
    "eu",
    { s: "aie,aies,ait,ayons,ayez,aient", g: "ayant", im: "av", i: "aie,ayons,ayez" },
  ],
  aller: [
    "vais,vas,va,allons,allez,vont",
    "ir",
    "all+a",
    "allé",
    { s: "aille,ailles,aille,allions,alliez,aillent", i: "va,allons,allez", e: 1 },
  ],
  faire: [
    "fais,fais,fait,faisons,faites,font",
    "fer",
    "f+i",
    "fait",
    { s: "fasse,fasses,fasse,fassions,fassiez,fassent" },
  ],
  dire: ["dis,dis,dit,disons,dites,disent", "dir", "d+i", "dit"],
  pouvoir: [
    "peux,peux,peut,pouvons,pouvez,peuvent",
    "pourr",
    "p+u",
    "pu",
    { s: "puisse,puisses,puisse,puissions,puissiez,puissent", i: "" },
  ],
  vouloir: [
    "veux,veux,veut,voulons,voulez,veulent",
    "voudr",
    "voul+u",
    "voulu",
    { s: "veuille,veuilles,veuille,voulions,vouliez,veuillent", i: "" },
  ],
  devoir: ["dois,dois,doit,devons,devez,doivent", "devr", "d+u", "dû", { i: "" }],
  savoir: [
    "sais,sais,sait,savons,savez,savent",
    "saur",
    "s+u",
    "su",
    { s: "sache,saches,sache,sachions,sachiez,sachent", g: "sachant", i: "sache,sachons,sachez" },
  ],
  voir: ["vois,vois,voit,voyons,voyez,voient", "verr", "v+i", "vu"],
  prévoir: ["prévois,prévois,prévoit,prévoyons,prévoyez,prévoient", "prévoir", "prév+i", "prévu"],
  valoir: [
    "vaux,vaux,vaut,valons,valez,valent",
    "vaudr",
    "val+u",
    "valu",
    { s: "vaille,vailles,vaille,valions,valiez,vaillent", i: "" },
  ],
  recevoir: ["reçois,reçois,reçoit,recevons,recevez,reçoivent", "recevr", "reç+u", "reçu"],
  apercevoir: [
    "aperçois,aperçois,aperçoit,apercevons,apercevez,aperçoivent",
    "apercevr",
    "aperç+u",
    "aperçu",
  ],
  venir: ["viens,viens,vient,venons,venez,viennent", "viendr", "v+n", "venu", { e: 1 }],
  devenir: ["deviens,deviens,devient,devenons,devenez,deviennent", "deviendr", "dev+n", "devenu", { e: 1 }],
  tenir: ["tiens,tiens,tient,tenons,tenez,tiennent", "tiendr", "t+n", "tenu"],
  obtenir: ["obtiens,obtiens,obtient,obtenons,obtenez,obtiennent", "obtiendr", "obt+n", "obtenu"],
  prendre: ["prends,prends,prend,prenons,prenez,prennent", "prendr", "pr+i", "pris"],
  comprendre: [
    "comprends,comprends,comprend,comprenons,comprenez,comprennent",
    "comprendr",
    "compr+i",
    "compris",
  ],
  mettre: ["mets,mets,met,mettons,mettez,mettent", "mettr", "m+i", "mis"],
  permettre: ["permets,permets,permet,permettons,permettez,permettent", "permettr", "perm+i", "permis"],
  battre: ["bats,bats,bat,battons,battez,battent", "battr", "batt+i", "battu"],
  partir: ["pars,pars,part,partons,partez,partent", "partir", "part+i", "parti", { e: 1 }],
  sortir: ["sors,sors,sort,sortons,sortez,sortent", "sortir", "sort+i", "sorti", { e: 1 }],
  sentir: ["sens,sens,sent,sentons,sentez,sentent", "sentir", "sent+i", "senti"],
  dormir: ["dors,dors,dort,dormons,dormez,dorment", "dormir", "dorm+i", "dormi"],
  servir: ["sers,sers,sert,servons,servez,servent", "servir", "serv+i", "servi"],
  courir: ["cours,cours,court,courons,courez,courent", "courr", "cour+u", "couru"],
  mourir: ["meurs,meurs,meurt,mourons,mourez,meurent", "mourr", "mour+u", "mort", { e: 1 }],
  ouvrir: ["ouvre,ouvres,ouvre,ouvrons,ouvrez,ouvrent", "ouvrir", "ouvr+i", "ouvert"],
  offrir: ["offre,offres,offre,offrons,offrez,offrent", "offrir", "offr+i", "offert"],
  cueillir: ["cueille,cueilles,cueille,cueillons,cueillez,cueillent", "cueiller", "cueill+i", "cueilli"],
  acquérir: ["acquiers,acquiers,acquiert,acquérons,acquérez,acquièrent", "acquerr", "acqu+i", "acquis"],
  bouillir: ["bous,bous,bout,bouillons,bouillez,bouillent", "bouillir", "bouill+i", "bouilli"],
  fuir: ["fuis,fuis,fuit,fuyons,fuyez,fuient", "fuir", "fu+i", "fui"],
  haïr: ["hais,hais,hait,haïssons,haïssez,haïssent", "haïr", "ha+ï", "haï"],
  vêtir: ["vêts,vêts,vêt,vêtons,vêtez,vêtent", "vêtir", "vêt+i", "vêtu"],
  lire: ["lis,lis,lit,lisons,lisez,lisent", "lir", "l+u", "lu"],
  écrire: ["écris,écris,écrit,écrivons,écrivez,écrivent", "écrir", "écriv+i", "écrit"],
  rire: ["ris,ris,rit,rions,riez,rient", "rir", "r+i", "ri"],
  suivre: ["suis,suis,suit,suivons,suivez,suivent", "suivr", "suiv+i", "suivi"],
  vivre: ["vis,vis,vit,vivons,vivez,vivent", "vivr", "véc+u", "vécu"],
  boire: ["bois,bois,boit,buvons,buvez,boivent", "boir", "b+u", "bu"],
  croire: ["crois,crois,croit,croyons,croyez,croient", "croir", "cr+u", "cru"],
  connaître: ["connais,connais,connaît,connaissons,connaissez,connaissent", "connaîtr", "conn+u", "connu"],
  naître: ["nais,nais,naît,naissons,naissez,naissent", "naîtr", "naqu+i", "né", { e: 1 }],
  plaire: ["plais,plais,plaît,plaisons,plaisez,plaisent", "plair", "pl+u", "plu"],
  conduire: ["conduis,conduis,conduit,conduisons,conduisez,conduisent", "conduir", "conduis+i", "conduit"],
  craindre: ["crains,crains,craint,craignons,craignez,craignent", "craindr", "craign+i", "craint"],
  peindre: ["peins,peins,peint,peignons,peignez,peignent", "peindr", "peign+i", "peint"],
  joindre: ["joins,joins,joint,joignons,joignez,joignent", "joindr", "joign+i", "joint"],
  résoudre: ["résous,résous,résout,résolvons,résolvez,résolvent", "résoudr", "résol+u", "résolu"],
  coudre: ["couds,couds,coud,cousons,cousez,cousent", "coudr", "cous+i", "cousu"],
  moudre: ["mouds,mouds,moud,moulons,moulez,moulent", "moudr", "moul+u", "moulu"],
  fondre: ["fonds,fonds,fond,fondons,fondez,fondent", "fondr", "fond+i", "fondu"],
  rendre: ["rends,rends,rend,rendons,rendez,rendent", "rendr", "rend+i", "rendu"],
  attendre: ["attends,attends,attend,attendons,attendez,attendent", "attendr", "attend+i", "attendu"],
  perdre: ["perds,perds,perd,perdons,perdez,perdent", "perdr", "perd+i", "perdu"],
  répondre: ["réponds,réponds,répond,répondons,répondez,répondent", "répondr", "répond+i", "répondu"],
  vaincre: ["vaincs,vaincs,vainc,vainquons,vainquez,vainquent", "vaincr", "vainqu+i", "vaincu"],
  conclure: ["conclus,conclus,conclut,concluons,concluez,concluent", "conclur", "concl+u", "conclu"],
  interrompre: [
    "interromps,interromps,interrompt,interrompons,interrompez,interrompent",
    "interrompr",
    "interromp+i",
    "interrompu",
  ],
};
const FIRST_GROUP_ETRE = ["arriver", "entrer", "rester", "tomber", "rentrer"],
  DOUBLING = ["appeler", "rappeler", "jeter", "projeter", "épeler", "renouveler"]; // j'appelle ; les autres : j'achète
/* Radical d'un verbe en -er devant un e muet : j'achète, je cède, j'essuie, j'appelle. */
function muteStem(inf, future) {
  const stem = inf.slice(0, -2);
  if (/[ou]y$/.test(stem)) return stem.slice(0, -1) + "i";
  if (DOUBLING.includes(inf)) return stem + stem.slice(-1);
  const m = stem.match(/^(.*)([eé])([^aeiouyéèêàâîôû]|[cgq]u|[cgptbdfv][rl]|ch|gn)$/);
  if (!m || (m[2] === "é" && future)) return stem; // orthographe classique : je céderai
  return m[1] + "è" + m[3];
}
/* c et g gardent leur son devant a, â, o, u. */
const softly = (stem, end) =>
  /^[aâou]/.test(end)
    ? /c$/.test(stem)
      ? stem.slice(0, -1) + "ç" + end
      : /g$/.test(stem)
        ? stem + "e" + end
        : stem + end
    : stem + end;
function verbModel(inf) {
  const irregular = IRREGULAR[inf];
  if (irregular) {
    const [pr, fu, past, pp, o = {}] = irregular;
    return { pr: pr.split(","), fu, past: past.split("+"), pp, ...o };
  }
  if (inf.endsWith("er")) {
    const stem = inf.slice(0, -2),
      mute = muteStem(inf);
    return {
      pr: ["e", "es", "e", "ons", "ez", "ent"].map((x, i) => softly(i === 3 || i === 4 ? stem : mute, x)),
      fu: inf === "envoyer" ? "enverr" : muteStem(inf, true) + "er",
      past: [stem, "a"],
      pp: stem + "é",
      e: FIRST_GROUP_ETRE.includes(inf),
    };
  }
  const stem = inf.slice(0, -2); // 2e groupe
  return {
    pr: ["is", "is", "it", "issons", "issez", "issent"].map((x) => stem + x),
    fu: inf,
    past: [stem, "i"],
    pp: stem + "i",
  };
}
/* Une forme simple ou composée, sans le pronom. p : 0 à 5. */
function conjugate(inf, tense, p) {
  const m = verbModel(inf),
    we = m.pr[3].replace(/ons$/, ""),
    they = m.pr[5].replace(/ent$/, "");
  if (tense === "pr") return m.pr[p];
  if (tense === "im") {
    const end = endings("im")[p],
      stem = inf === "être" ? "ét" : /er$/.test(inf) && inf !== "aller" ? inf.slice(0, -2) : we;
    return softly(stem, end);
  }
  if (tense === "fu") return m.fu + endings("fu")[p];
  if (tense === "co") return m.fu + endings("im")[p];
  if (tense === "ps" || tense === "si") {
    if (m.past[1] === "ï")
      return tense === "ps"
        ? m.past[0] + ["ïs", "ïs", "ït", "ïmes", "ïtes", "ïrent"][p]
        : m.past[0] + ["ïsse", "ïsses", "ït", "ïssions", "ïssiez", "ïssent"][p];
    const end = endings(tense + m.past[1])[p];
    return m.past[1] === "a" ? softly(m.past[0], end) : m.past[0] + end;
  }
  if (tense === "sp") {
    if (m.s) return m.s.split(",")[p];
    return (p === 3 || p === 4 ? (/er$/.test(inf) ? inf.slice(0, -2) : we) : they) + endings("sp")[p];
  }
  if (tense === "ip") {
    const at = [1, 3, 4].indexOf(p);
    if (at < 0) return "";
    if (m.i !== undefined) return m.i.split(",")[at] || "";
    return p === 1 && /(er|vrir|frir|cueillir)$/.test(inf) ? m.pr[1].slice(0, -1) : m.pr[p];
  }
  const aux = m.e ? "être" : "avoir",
    pp = m.e && p > 2 ? m.pp + "s" : m.pp;
  return `${conjugate(aux, COMPOUND[tense], p)} ${pp}`;
}
/* Forme avec son pronom : « j'achète », « que nous ayons », « (tu) va ». */
function withPronoun(form, tense, p) {
  if (tense === "ip") return form;
  const vowel = /^[aeiouyéèêàâîôûœ]/i.test(form),
    pron = p === 0 && vowel ? "j'" : PERSONS[p] + " ";
  if (tense !== "sp" && tense !== "si") return pron + form;
  return (p === 2 || p === 5 ? "qu'" : "que ") + pron + form;
}
const VERB_LIST = [
  ...Object.keys(IRREGULAR),
  "aimer",
  "chanter",
  "manger",
  "commencer",
  "appeler",
  "rappeler",
  "jeter",
  "acheter",
  "espérer",
  "céder",
  "essuyer",
  "payer",
  "envoyer",
  "étudier",
  "oublier",
  "créer",
  "lever",
  "geler",
  "nager",
  "placer",
  "ennuyer",
  "parler",
  "confier",
  "fonder",
  "lier",
  "tuer",
  "épeler",
  "renouveler",
  "protéger",
  "crier",
  "écouter",
  "tomber",
  "travailler",
  "gagner",
  "arriver",
  "rester",
  "finir",
  "choisir",
  "réussir",
  "grandir",
  "réfléchir",
  "obéir",
];
/* Une question de conjugaison : { v, t, p, ask, good, also }. */
function verbQuestion(tenses, verbs = VERB_LIST) {
  for (;;) {
    const t = pick(tenses),
      v = pick(verbs),
      p = rnd(6),
      form = conjugate(v, t, p);
    if (!form) continue;
    const full = withPronoun(form, t, p),
      also = [form];
    if (v === "payer" && ["pr", "fu", "co", "sp"].includes(t) && /pai/.test(form))
      also.push(form.replace("pai", "pay"), full.replace("pai", "pay"));
    if (p === 4 && verbModel(v).e && t in COMPOUND) also.push(form.slice(0, -1), full.slice(0, -1)); // « vous » poli
    const who = t === "ip" ? `(${PERSONS[p]})` : withPronoun("…", t, p).replace(/je …/, "je / j'…");
    return { v, t, p, ask: `${v}, ${TENSES[t]} : ${who}`, good: full, also, bad: [], why: "" };
  }
}
