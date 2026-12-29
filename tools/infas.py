#!/usr/bin/env python3
"""Tire des fiches à mémoriser de l'appli Révision INFAS de Daniel (dépôt privé, lu seulement).

Usage : python3 -I tools/infas.py SOURCES SORTIE
- SOURCES : clone de revision-infas-sources, branche lot-2b-editeur-central ;
- SORTIE : dossier hors du dépôt, avec diapos/code.json (le même code que les diapos).
Écrit :
- SORTIE/fiches/<matière>-<version>.json, lisible : pour l'artifact privé seulement ;
- coffre/<matière>-<version>.bin, chiffré : pour l'appli installée ;
- soins-infas-index.js : titres et nombres seulement.
Deux sortes de fiches : « q », questions à choix avec leurs vraies mauvaises réponses ; « r », réponses à réciter.
Les corrections de Daniel (réponses changées, questions désactivées) sont appliquées.
"""
import argparse
import difflib
import hashlib
import html
import json
import re
import sys
import unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from diapos import DEPOT, coffre, lire_code  # noqa: E402

# Code, matière dans Révision INFAS, titre, sigle de la tuile. Ajouter à la fin.
MATIERES = [
    ("ich", "chir", "Chirurgie", "Ch"),
    ("ipe", "xmvkq5gqn", "Pédiatrie", "Pé"),
    ("iph", "xmvkq53re", "Pharmacologie", "Ph"),
    ("isp", "xmvkq66ok", "Santé publique", "SP"),
    ("ime", "xmvkq5l1e", "Médecine", "Mé"),
    ("ipt", "pathotrop", "Pathologies tropicales et infectieuses", "PT"),
    ("igy", "gyneco", "Gynéco-obstétrique", "Gy"),
    ("isi", "xmvkq5cba", "Santé infantile", "SI"),
    ("ide", "dermato", "Dermatologie", "De"),
]
# Chapitres sans vrai titre dans l'appli d'origine (« Page 6 / 75 ») : nommés d'après leurs fiches.
TITRES = {
    "pathotrop": dict(zip(range(19, 34), [
        "Généralités sur les maladies infectieuses", "Fièvre typhoïde", "Choléra", "Tétanos", "Méningites purulentes",
        "Rhumatisme articulaire aigu", "Angines", "Diphtérie", "Rougeole", "Coqueluche", "Poliomyélite", "Varicelle", "Zona", "Grippe", "Oreillons",
    ])),
}
# Thème d'une réponse à réciter, dans l'ordre d'une fiche de maladie. Même lettres que THEMES dans soins-infas.js.
THEMES = [
    ("P", r"pr[ée]v(ention|enir)|prophyla|vaccin"),
    ("X", r"complication|s[ée]quelle|gravit[ée]|pronostic|[ée]volution"),
    ("T", r"traite(ment|r)|prise en charge|posologie|m[ée]dicament|protocole|conduite [àa] tenir|\bcat\b|r[ée]duction|chirurgical"),
    ("I", r"r[ôo]le|soins|infirmi|\bide\b|surveill|conseil|pr[ée]paration"),
    ("E", r"examen|diagnosti|radio|bilan|biologi|confirme|s[ée]rolog|paraclini"),
    ("S", r"signe|sympt[ôo]me|clinique|manifestation|phase|p[ée]riode|tableau|forme|l[ée]sion"),
    ("C", r"cause|[ée]tiologi|facteur|physiopatho|germe|contamin|transmission|[ée]pid[ée]mio|agent|cycle|m[ée]canisme|origine"),
    ("D", r"d[ée]fini|classifi|qu.est.ce|signifie|appelle"),
]
ORDRE = "DCSEXTIPZ"
QUESTION_MAX, CHOIX_MAX, RECITE_MAX, POURQUOI_MAX = 240, 130, 600, 320
PIEGE = re.compile(r"\b(sauf|fausse?|faux|inexacte?s?|incorrecte?s?|except\w*|erron\w+)\b|\bn['’e]\s?\S.{0,30}\bpas\b", re.I)
RENVOI = re.compile(r"(ces|les) (deux |trois |quatre )?(réponses|propositions)|\b[A-D] et [A-D]\b|aucune (de ces|des)|tout(es)? (ce|est)", re.I)
SUITE = re.compile(r"\b(le|la|les) mêmes?\b|\b(ce|cet|cette|ces) (bébé|enfant|nourrisson|patiente?|malade|femme|mère|garçon|fille|tableau|cas)\b", re.I)  # suite d'une autre question
VRAI_FAUX = re.compile(r"vrai ou faux", re.I)


def simple(s):
    s = "".join(c for c in unicodedata.normalize("NFD", s.lower()) if not unicodedata.combining(c))
    return re.sub(r"\W+", " ", s).strip()


def propre(s):
    # Seules les vraies balises partent : « < 7 g/dl » doit rester.
    s = re.sub(r"</?[a-zA-Z][^<>]*>|\*\*", "", html.unescape(s or "")).replace("¶", " ")
    return re.sub(r"\s+", " ", s).strip()


def court(s, n):
    s = propre(s)
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"


def lire(sources, matiere):
    base = sources / "source/master/data"
    a = json.loads((base / "app-data.json").read_text(encoding="utf-8"))
    if matiere in a["cards"]:
        return a["q"][matiere], a["cards"][matiere], next(m for m in a["mat"] if m["id"] == matiere)["ch"]
    d = json.loads((base / f"xdata/{matiere}.json").read_text(encoding="utf-8"))
    return d["q"], d["cards"], d["ch"]


def corriger(questions, corrections, matiere):
    """Chaque question avec la correction de Daniel par-dessus ; une valeur vide laisse l'originale."""
    for i, q in enumerate(questions):
        c = corrections.get(f"{matiere}.{i}", {})
        yield {**q, **{k: v for k, v in c.items() if v is not None and not k.startswith("__")}}


# Un signe « < » ou « > » perdu dans la source laisse deux espaces devant le nombre : chiffre peu sûr.
SIGNE_PERDU = re.compile(r"[:;,(] {2,}\d")


def a_choix(q):
    if q["t"] != "qcm" or SIGNE_PERDU.search(" ".join([q["q"], *q["o"]])) or q.get("s") or q.get("off") or q.get("am") or not isinstance(q["a"], int):
        return None
    demande, choix = propre(q["q"]), [propre(x) for x in q["o"]]
    if len(demande) > QUESTION_MAX or PIEGE.search(demande) or SUITE.match(demande) or max(map(len, choix)) > CHOIX_MAX:
        return None
    if len(choix) < 3 or any(RENVOI.search(x) for x in choix) or len({simple(x) for x in choix}) < len(choix) or not 0 <= q["a"] < len(choix):
        return None
    return [demande, choix[q["a"]], [x for i, x in enumerate(choix) if i != q["a"]], "" if (q.get("x") or "").startswith("Réponse retenue") else court(q.get("x"), POURQUOI_MAX)]


def a_reciter(carte):
    demande = propre(carte["f"].replace("✎", ""))
    reponse, _, note = carte["b"].partition("💡")
    if SIGNE_PERDU.search(reponse) or re.match(r"⚠|divergence", demande, re.I):
        return None
    reponse, note = propre(reponse), court((note or carte.get("mn") or "").split("🗣")[0].strip(" ·"), POURQUOI_MAX)
    if VRAI_FAUX.search(demande) or re.match(r"(vrai|faux)\b", simple(reponse)) or PIEGE.search(demande) or SUITE.match(demande):
        return None
    # Cas clinique dont la question a été perdue.
    if len(demande) > QUESTION_MAX or not reponse or len(reponse) > RECITE_MAX or re.search(r"\.$", demande) and len(demande) > 110:
        return None
    return [demande, reponse, note]


def theme(demande):
    premier = next((t for t, motif in THEMES if t == "D" and re.match(r"(d[ée]fini)", demande, re.I)), None)
    return premier or next((t for t, motif in THEMES if re.search(motif, demande, re.I)), "Z")


def fabriquer(sources, matiere, corrections):
    questions, cartes, chapitres = lire(sources, matiere)
    questions = list(corriger(questions, corrections, matiere))
    vues = {}  # toute question déjà posée, même écartée : sa carte ne revient pas avec une réponse non corrigée
    q, r = [[] for _ in chapitres], [[] for _ in chapitres]
    originales, _, _ = lire(sources, matiere)
    for avant, x in zip(originales, questions):
        ouverte = x["t"] not in ("qcm", "vf") and not x.get("off")
        ligne = a_choix(x)
        cle = simple(x["q"])
        if ligne and cle not in vues:
            q[x["c"]].append(ligne)
        if not ouverte:
            vues[cle] = vues[simple(avant["q"])] = x["c"]
    for x in cartes:
        ligne, cle = a_reciter(x), simple(x["f"])
        if not ligne or cle in vues:
            continue
        proches = [k for k, c in vues.items() if c == x["c"]]
        if difflib.get_close_matches(cle, proches, 1, 0.9):
            continue
        vues[cle] = x["c"]
        r[x["c"]].append(ligne)
    titres = TITRES.get(matiere, {})
    r = [sorted(x, key=lambda ligne: ORDRE.index(theme(ligne[0]))) for x in r]
    return [[titres.get(i, propre(t)), a, b] for i, (t, a, b) in enumerate(zip(chapitres, q, r))], len(cartes), len(questions)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("sources", type=Path)
    a.add_argument("sortie", type=Path)
    a = a.parse_args()
    sortie = a.sortie.resolve()
    if sortie == DEPOT or DEPOT in sortie.parents:
        sys.exit("Refusé : SORTIE est dans le dépôt public. Choisis un autre dossier.")
    if not (sortie / "diapos/code.json").is_file():
        sys.exit("Il manque diapos/code.json dans SORTIE : sans lui, le téléphone aurait besoin d'un autre code.")
    fermer, clairs = coffre(lire_code(sortie / "diapos/code.json")), sortie / "fiches"
    clairs.mkdir(exist_ok=True)
    corrections = json.loads((a.sources / "reprise/config/config_daniel_1106c.json").read_text(encoding="utf-8"))["content"]["q"]
    index = []
    for code, matiere, titre, sigle in MATIERES:
        paquet, cartes, questions = fabriquer(a.sources, matiere, corrections)
        clair = json.dumps(paquet, ensure_ascii=False, separators=(",", ":")).encode()
        version = hashlib.sha256(clair).hexdigest()[:8]
        ancien = list((DEPOT / "coffre").glob(f"{code}-*.bin"))
        if [f.stem for f in ancien] != [f"{code}-{version}"]:
            for f in ancien:
                f.unlink()
            (DEPOT / f"coffre/{code}-{version}.bin").write_bytes(fermer([clair]))
        (clairs / f"{code}-{version}.json").write_bytes(clair)
        index.append({"id": code, "t": titre, "g": sigle, "v": version, "ch": [[t, len(q), "".join(theme(x[0]) for x in r)] for t, q, r in paquet]})
        print(f"{titre} : {sum(len(x[1]) for x in paquet)} à choix sur {questions} questions, {sum(len(x[2]) for x in paquet)} à réciter sur {cartes} cartes, {len(clair) / 1e3:.0f} ko")
    (DEPOT / "soins-infas-index.js").write_text(
        "/* Fait par tools/infas.py : ne pas modifier à la main. Chapitre : [titre, nombre de questions à choix, thème de chaque réponse à réciter]. */\n"
        f"const INFAS_DECKS = {json.dumps(index, ensure_ascii=False)};\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
