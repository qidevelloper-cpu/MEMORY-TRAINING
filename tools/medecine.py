#!/usr/bin/env python3
"""Cours de médecine IDE 2 (PDF donné par Daniel) : fiches à mémoriser, avec le texte exact du cours.

Usage : python3 -I tools/medecine.py COURS.pdf SORTIE [--sans-coffre]
Écrit :
- SORTIE/fiches/cme-<version>.json, lisible : pour l'artifact privé et les essais seulement ;
- SORTIE/diapos/cmp-<n>.json, les pages du PDF en images, lisibles : même usage ;
- coffre/cme-<version>.bin et coffre/cmp-<n>.bin, chiffrés avec le code des cours, à part de celui des diapos (SORTIE/cours/code.json, tiré la première fois) ;
- soins-cours-index.js : titres, thèmes, nombres et pages seulement.
Le texte du cours n'est jamais dans le dépôt. Ici, il n'y a que le plan : numéros de blocs et thèmes.
Les mots ne changent pas : la fabrication vérifie que chaque bloc du plan est dans une fiche.
Demande pdftotext et pdftoppm (poppler), pdfplumber, Pillow et cryptography.
"""
import argparse
import base64
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from diapos import DEPOT, PAR_PAQUET, coffre, images, lire_code  # noqa: E402

BLOCS = 4154  # découpage attendu ; un autre nombre voudrait dire un autre PDF : le plan serait faux
TEXTE_MAX, LIGNES_MAX = 420, 8  # une idée
FICHE_MAX, IDEES_MAX = 1000, 4  # une fiche
ORDRE = "GDVCMSEXTFIPNKRZ"  # d'abord la maladie, puis ce qu'on fait
# Plan : (groupe, titre, "thème début" …, fin). « - » : passé (objectifs, légendes d'images, titres). « t » : tableau.
MALADIES = [
    ("Pneumonie franche lobaire aiguë", "G121 D124 C126 M134 S136 E170 -177 X179 T181 I183 t200", 203),
    ("Bronchite aiguë", "G204 -206 D217 M220 C227 S244 X260 T269 P285", 291),
    ("Pleurésies", "G300 D303 C305 S309 E323 C330 T333", 338),
    ("Insuffisance respiratoire", "G401 D406 D411", 416),
    ("Insuffisance respiratoire aiguë", "D417 C419 S439 T446 I452 P487", 495),
    ("Insuffisance respiratoire chronique", "D497 C498 S509 E526 T533 I542", 573),
    ("BPCO : vue d'ensemble", "G686", 693),
    ("Dilatation des bronches", "D694 S702 -712 E713 C720 T730", 737),
    ("Bronchite chronique", "D738 C741 S747 E764 T766 P784 X785", 788),
    ("Asthme", "G789 D798 M800 S806 C831 T836 X856 D867 E871 I879 P898", 908),
    ("Emphysème pulmonaire", "D909 S911 M920 C922 X928 T933 I942 t955", 961),
    ("Œdème aigu du poumon (chapitre poumons)", "D962 C964 S978 T994 E1001 I1006", 1017),
    ("Cancers bronchopulmonaires", "D1024 G1026 C1033 S1038 E1052 T1056 I1067", 1132),
    ("Tuberculose", "G1133 -1137 D1148 G1149 C1158 G1165 C1170 D1185 S1194 X1201 S1214 E1230 I1266 T1283 F1311 T1316 P1323 Z1329", 1333),
    ("Hypertension artérielle", "D1386 C1388 S1413 K1429 t1452 E1460 X1472 E1494 S1510 T1515 Z1538 I1553", 1577),
    ("Insuffisance veineuse, varices", "D1584 M1586 C1593 S1604 E1609 X1613 T1620 P1629", 1643),
    ("Thrombose veineuse profonde", "D1649 C1651 S1672 E1694 T1703 I1717 X1750 E1756", 1761),
    ("Artériopathie oblitérante des membres inférieurs", "D1770 M1772 C1774 S1778 E1800 X1818 T1822 I1834", 1841),
    ("Embolie pulmonaire", "D1851 M1853 C1856 S1862 E1874 X1885 T1890 P1901 I1909 F1928", 1931),
    ("Œdème aigu du poumon (chapitre cœur)", "D1939 C1941 S1952 E1969 X1979 E1984 T1987 I1992", 2003),
    ("Affections du myocarde", "G2004", 2009),
    ("Insuffisance ventriculaire gauche", "D2016 M2018 C2022 S2027 E2048 T2070 F2091 T2092 I2100", 2108),
    ("Insuffisance ventriculaire droite", "D2109 M2111 C2119 S2125 E2145 T2164 I2171", 2179),
    ("Insuffisance cardiaque globale", "D2180 S2182 T2191 I2206", 2207),
    ("Maladies des coronaires", "G2220", 2221),
    ("Angine de poitrine", "D2222 M2224 C2226 S2237 E2265 I2288 T2310 P2331 X2338", 2341),
    ("Syndrome coronarien aigu", "D2342 M2344 S2354 E2369 T2375 C2399 I2406", 2421),
    ("Péricardite aiguë", "D2429 S2431 E2451 C2465 T2474 X2482 I2488", 2502),
    ("Reflux gastro-œsophagien", "D2774 M2776 C2782 S2789 E2803 X2813 T2820", 2853),
    ("Ulcère gastroduodénal et gastrite", "D2854 M2860 S2878 E2888 X2894 T2907", 2931),
    ("Hépatites virales", "D2932 C2934 S2936 T2946 X2952 -2955 T2985 P2991 I2998 P3034 t3050", 3063),
    ("Hépatite A", "G2955", 2961),
    ("Hépatite E", "G2961", 2965),
    ("Hépatite B", "G2965", 2976),
    ("Hépatite C", "G2976", 2983),
    ("Hépatite D", "G2983", 2985),
    ("Troubles fonctionnels intestinaux", "G3067 S3071 E3083 T3098", 3104),
    ("Cirrhoses", "G3105 D3107 M3110 C3121 S3128 X3173 P3181 T3188 -3201 E3248 T3267 t3277 Z3351", 3354),
    ("Cirrhoses non alcooliques", "D3201", 3248),
    ("Cancers primitifs du foie", "G3515 -3517 D3527 C3531 M3543 S3559 E3578 X3587 -3602 T3603 I3614", 3620),
    ("Lithiase biliaire", "G3621 -3623 D3630 M3633 -3635 S3648 X3675 E3680 T3693 I3702", 3715),
    ("Lithiase urinaire", "D3730 M3732 M3635:3648 G3740 S3742 E3755 X3792 T3804 I3836", 3854),
    ("Infections des voies urinaires", "G3855 D3867 C3869 M3878 S3882", 3885),
    ("Cystite", "D3885 S3891 E3892 T3894 I3897", 3913),
    ("Infections urinaires chroniques", "D3914 S3916 X3918 E3921 T3928", 3936),
    ("Tuberculose uro-génitale", "D3937 M3940 S3943 E3949 T3963", 3968),
    ("Insuffisance rénale aiguë", "D3969 C3971 M4001 S4006 E4017 X4028 T4032 I4039", 4050),
    ("Insuffisance rénale chronique", "D4051 C4053 D4061 M4062 S4072 T4074 P4076", 4084),
    ("Syndrome néphrotique", "D4085 M4088 S4091 X4094 T4096 I4099", 4103),
    ("Néphropathie gravidique", "G4104 D4109 C4127 T4133", 4138),
]
# Corrections demandées par Daniel le 31/12/2026 : bloc → (écrit dans le cours, corrigé). Chacune est signalée sur la fiche.
CORRECTIONS = {
    2775: ("gastrique dans l'estomac sans", "gastrique dans l'œsophage sans"),
    1314: ("30mg/kg/j", "25mg/kg/j"),  # comme page 57 ; OMS : 25 (20 à 30)
}
AUTRES = [
    ("Appareil respiratoire : anatomie et physiologie", "G60", 113),
    ("Ponction pleurale", "D338 N341 K346 I373 X383", 390),
    ("Gazométrie sanguine", "G574 -576 D586 N590 K601 I651 X657 R663", 676),
    ("Test tuberculinique", "D1342 K1350 R1365", 1371),
    ("Examen de l'abdomen", "K2509", 2535),
    ("Appareil digestif haut : sémiologie", "S2535 -2590 S2592", 2630),
    ("Intestin grêle et côlon : sémiologie", "S2630 -2631 S2632", 2699),
    ("Foie et voies biliaires : sémiologie", "S2699", 2753),
    ("Pancréas : sémiologie", "S2753", 2773),
    ("Ponction d'ascite", "D3356 N3358 K3366 I3405 X3416", 3421),
    ("Aspiration gastrique", "D3429 N3432 K3442 I3454", 3465),
    ("Aspiration duodénale continue", "D3465 N3468 K3478 I3499 K3507 X3509", 3514),
]
# Tableau « Problème / Intervention » de la cirrhose : dans le PDF, les deux colonnes sont décalées ; voir cirrhose().
PUCE = re.compile(r"^(?:[-–—•∙■*●­]|[\ue000-\uf8ff]|->|￫|¤|(?:o(?=\s)))\s*")
NUMERO = re.compile(r"^(?:[A-Bd][.-]\s?\d+(?:\.\d+)*\s?\.?\s*|(?:[IVX]{1,5}|[A-F]|[a-f]|\d{1,2}(?:\s?[.-]\s?\d+)*)\s?(?:°\)|[-.)–]+|(?<=\d)(?=\s[A-ZL]))\s*)", re.I)
SOUS_TITRE = re.compile(r"(\d{1,2}\s?-\s?)?(SIGNES|Signes|En cas|EXAMEN)\b.{0,60}:")  # « SIGNES PHYSIQUES : moins constants » commence une idée
TITRE = 90


def lire_blocs(pdf, entetes=None):
    """Titre, puce ou paragraphe : [page, texte]. Seuls les retours à la ligne et les espaces changent."""
    texte = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], check=True, capture_output=True).stdout.decode(errors="replace")
    if entetes:
        texte = entetes.sub("", texte)  # titre courant et pied de page
    signe = r'[-–—•▪✓➢❖➤○●■►*→]|[^\w\s«"(\[<>≥≤+=/.,;:°%\'’…)“”?!≈~]'
    neuf = re.compile(rf"({signe})\s?|o\s|\w{{1,4}}\s?[)\-]\s?\S|[IVX]+[.)\-–/ ]+\S|\d+(\.\d+)*[.)\-–/°]+\s?\S|[a-z]\)")
    blocs = []
    for n, page in enumerate(texte.split("\f"), 1):
        lignes, avant, vide = page.split("\n"), "", True
        while lignes and not lignes[-1].strip():
            lignes.pop()
        if lignes and lignes[-1].strip().isdigit():
            lignes.pop()  # numéro de page
        for brut in lignes:
            s = re.sub(r"\s+", " ", brut).strip()
            if not s:
                vide = True
                continue
            suite = blocs and avant and not neuf.match(s) and not (vide and not s[0].islower()) and not (len(avant) < 68 and s[0].isupper()) and avant.isupper() == s.isupper()
            if suite:
                blocs[-1][1] += " " + s
            else:
                blocs.append([n, s])
            avant, vide = brut.strip() if len(brut.rstrip()) <= 100 else brut.rstrip(), False
    return blocs


def corriger(blocs):
    for i, (faux, juste) in CORRECTIONS.items():
        assert faux in blocs[i][1], i
        blocs[i][1] = blocs[i][1].replace(faux, juste) + f" [Corrigé ; le cours écrit : « {faux} ».]"


def cellules(c):
    """Cellule d'un tableau : ses lignes, recollées sauf devant un tiret."""
    sorties = []
    for s in (c or "").split("\n"):
        s = s.strip()
        if sorties and not re.match(r"[-*]", s):
            neuve = s[0].isupper() and not sorties[-1].endswith((",", "-"))
            sorties[-1] += s if sorties[-1].endswith("demi-") else (" / " if neuve else " ") + s
        elif s:
            sorties.append(s)
    return sorties


def lire_tableaux(pdf):
    """Les tableaux que la lecture ligne à ligne mélange : premier bloc → [[titre, lignes]]."""
    import pdfplumber

    with pdfplumber.open(pdf) as doc:
        t = {p: [x.extract(x_tolerance=1.5) for x in doc.pages[p - 1].find_tables()] for p in (12, 43, 65, 66, 124, 125, 135, 136, 137)}

    def plan(lignes):
        return [["Plan de soins : " + " ".join(cellules(r[0])).replace(" / ", " "), [f"{nom} : {' '.join(cellules(c))}" for nom, c in zip(NOMS, r[1:])]] for r in lignes]

    def grand(p):
        return max(t[p], key=lambda x: sum(len(c or "") for r in x for c in r))

    NOMS = ["Besoins et justification", "Objectif de soins", "Intervention infirmière", "Evaluation"]
    foie = [[r[0], *r[2:6]] for r in grand(125)[:2]]
    hta = [r for p in (65, 66) for x in t[p] for r in x if len(r) == 3 and r[1] and "PAS" != r[1]]
    droite = [[s.strip() for s in grand(p)[0][1].split("\n") if s.strip()] for p in (135, 136, 137)]
    return {
        200: plan(grand(12)[1:]),
        955: plan(grand(43)[1:]),
        1452: [["Classification de l’hypertension artérielle selon l’OMS", ["Type de HTA : PAS ; PAD"] + [f"{' '.join(r[0].split())} : {r[1]} ; {r[2]}" for r in hta]]],
        3050: plan(grand(124)[1:] + foie),
        3277: cirrhose(droite),
    }


def cirrhose(droite):
    tout = [s for p in droite for s in p]
    # Premiers mots de chaque groupe, dans l'ordre du PDF.
    debuts = [
        ("Anorexie", "Encourage le client"), ("Nausées et vomissements", "Eliminer l’alcool"), ("Perte de masse et fatigue", "Favoriser continuellement"),
        ("Douleur abdominale", "Administrer des antispasmodiques"), ("Hématémèse", "Etre attentive"), ("Méléna, constipation", "Observer la coloration"),
        ("Diarrhée", "Forcer l’hydratation"), ("Ictère", "Observer et enregistrer"), ("Œdème des extrémités", "Restreindre le sodium"),
        ("Ascite", "Restreindre le sodium"), ("Hydrothorax et dyspnée", "Elever la tête du lit"), ("Fièvre", "Enregistrer régulièrement"),
        ("Manifestations hémorragiques : Assurer la sécurité de l’environnement. Ecchymoses, épistaxis, pétéchies et gingivorragie", "Restreindre les protéines"),
    ]
    rangs, i = [], 0
    for _, debut in debuts:
        while not tout[i].startswith(debut) or (debut.startswith("Elever") and tout[i] != debut):
            i += 1
        rangs.append(i)
        i += 1
    sorties = []
    for (nom, _), a, b in zip(debuts, rangs, rangs[1:] + [len(tout)]):
        lignes = []
        for s in tout[a:b]:
            if lignes and s[0].islower():
                lignes[-1] += " " + s
            else:
                lignes.append(s)
        sorties.append(["Soins infirmiers : " + nom, lignes])
    return sorties


def recoller(blocs, a, b):
    """Lignes d'une partie : une phrase coupée par un changement de page se recolle."""
    lignes = []
    for i in range(a, b):
        s = blocs[i][1]
        if not s:
            continue  # bloc recollé au précédent
        if lignes and s[0].islower() and not PUCE.match(s) and not re.match(r"[a-f]\s?[)\-]", s) and not lignes[-1][1].rstrip().endswith((":", ".")):
            lignes[-1][1] += " " + s
        else:
            lignes.append([i, sans_puce(s)])
    return lignes


def sans_puce(s):
    """Titre écrit avec une puce : « ❖ TRAITEMENT », «  A-3. Signes cliniques »."""
    p = PUCE.match(s)
    reste = s[p.end():] if p else s
    return reste if p and (NUMERO.match(reste) or (reste.isupper() and len(reste) > 8)) else s


def niveau(s):
    m = NUMERO.match(s)
    return re.sub(r"[^\w]+", ".", m.group(0)).strip(".") if m and not PUCE.match(s) else ""


def est_titre(lignes, k):
    s = lignes[k][1]
    if len(s) > TITRE or PUCE.match(s) or k + 1 == len(lignes) or re.search(r":\s*\S", s) or s.endswith((";", ",")):
        return False
    suivant, n = lignes[k + 1][1], niveau(s)
    if n:
        m = niveau(suivant)
        return not m or m.startswith(n) or m[0].isdigit() != n[0].isdigit()
    return s.isupper() or (s.endswith(":") and bool(PUCE.match(suivant)))


def puces(corps):
    """Deux signes au plus : « • » pour la première sorte de puce rencontrée, « – » pour les sortes suivantes (sous-listes)."""
    premier, sorties = None, []
    for s in corps:
        p = PUCE.match(s)
        if p:
            premier = premier or s[0]
            s = ("• " if s[0] == premier else "– ") + s[p.end():]
        sorties.append(s.strip())
    return sorties


def couper(lignes):
    """Coupe les longs paragraphes aux fins de phrase, puis range les lignes en idées courtes."""
    petites = []
    for s in lignes:
        if len(s) <= TEXTE_MAX:
            petites.append(s)
            continue
        morceau = ""
        for phrase in re.split(r"(?<=[.;:])\s+(?=[A-ZÉÈÀÂÊŒ«(•])", s):
            if morceau and len(morceau) + len(phrase) > TEXTE_MAX:
                petites.append(morceau)
                morceau = phrase
            else:
                morceau = f"{morceau} {phrase}".strip()
        petites.append(morceau)
    idees = [[]]
    for s in petites:
        if idees[-1] and (len(idees[-1]) == LIGNES_MAX or sum(map(len, idees[-1])) + len(s) > TEXTE_MAX):
            # Une phrase qui annonce une liste reste avec sa liste.
            annonce = [idees[-1].pop()] if len(idees[-1]) > 1 and idees[-1][-1].endswith(":") else []
            idees.append(annonce)
        elif idees[-1] and SOUS_TITRE.match(s):
            idees.append([])
        idees[-1].append(s)
    # Une ligne seule à la fin rejoint l'idée d'avant.
    if len(idees) > 1 and len(idees[-1]) == 1 and len(idees[-1][0]) < 60:
        fin = idees.pop()
        idees[-1] += fin
    return idees


def idees_de(blocs, a, b):
    lignes, sorties, titre, corps = recoller(blocs, a, b), [], [], []

    def ranger():
        if corps:
            for k, part in enumerate(couper(puces(corps))):
                sorties.append([" : ".join(titre) + (" (suite)" if k and titre else ""), part])
        corps.clear()

    for k, (_, s) in enumerate(lignes):
        if est_titre(lignes, k):
            if corps:
                ranger()
                titre.clear()
            titre.append(NUMERO.sub("", s, count=1).strip().rstrip(":").strip() if niveau(s) else s.rstrip(":").strip())
        else:
            corps.append(s)
    ranger()
    return sorties


def fabriquer(blocs, tableaux, plans=None):
    chapitres, index, vus = [], [], set()
    for titre, plan, fin in plans or MALADIES + AUTRES:
        # « M3635:3648 » : passage rangé dans un autre chapitre du cours (calculs urinaires, écrits dans la lithiase biliaire).
        ailleurs = [(x[0], *map(int, x[1:].split(":"))) for x in plan.split() if ":" in x]
        etapes = [(x[0], int(x[1:])) for x in plan.split() if ":" not in x] + [("", fin)]
        parties = {}
        for theme, a, b in [(t, a, b) for (t, a), (_, b) in zip(etapes, etapes[1:])] + ailleurs:
            assert a < b, (titre, a, b)
            if theme == "-":
                continue
            assert not vus & set(range(a, b)), (titre, a)
            vus |= set(range(a, b))
            # Le tableau remplace les blocs mélangés ; la suite du chapitre est après « fin ».
            idees = [[t, part] for t, l in tableaux[a] for part in couper(l)] if theme == "t" else idees_de(blocs, a, b)
            cle = ("D" if a == 1452 else "I") if theme == "t" else theme
            for t, l in idees:
                parties.setdefault(cle, []).append([t, l, blocs[a][0], blocs[b - 1][0]])
        fiches, resume = [], []
        for theme in sorted(parties, key=ORDRE.index):
            lots = [[]]
            for x in parties[theme]:
                if lots[-1] and (len(lots[-1]) == IDEES_MAX or sum(len(s) for i in lots[-1] for s in i[1]) + sum(map(len, x[1])) > FICHE_MAX):
                    lots.append([])
                lots[-1].append(x)
            for lot in lots:
                fiches.append([[t, l] for t, l, _, _ in lot])
                resume.append([theme, len(lot), min(x[2] for x in lot)])
        chapitres.append(fiches)
        index.append([titre, resume])
    return chapitres, index, vus


def controler(blocs, tableaux, chapitres, vus):
    """Aucun mot perdu, aucun mot changé : chaque mot de chaque bloc du plan se retrouve, autant de fois, dans les fiches."""
    from collections import Counter

    remplaces = {i for a in tableaux for i in range(a, {200: 203, 955: 961, 1452: 1460, 3050: 3063, 3277: 3351}[a])}
    mots = lambda s: re.findall(r"\w+", s)  # noqa: E731
    fiche = Counter(m for c in chapitres for f in c for t, l in f for s in [t, *l] for m in mots(s))
    source = Counter(m for i in vus - remplaces for m in mots(blocs[i][1]))
    perdus = source - fiche
    perdus = {m: n for m, n in perdus.items() if not re.fullmatch(r"\d{1,2}|[IVXo]{1,4}|[A-Fa-f]", m)}  # numéros des titres
    return perdus


def code_cours(fichier):
    """Le code commence par COURS : l'appli sait ainsi qu'il n'ouvre pas les diapos (leur code n'a jamais de O)."""
    if not fichier.is_file():
        lire_code(fichier)
        fichier.write_text(json.dumps(["COURS" + lire_code(fichier)[:19]]), encoding="utf-8")
    return lire_code(fichier)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("pdf", type=Path)
    a.add_argument("sortie", type=Path)
    a.add_argument("--sans-coffre", action="store_true", help="essai : aucun paquet chiffré, le code n'est pas demandé")
    a = a.parse_args()
    sortie = a.sortie.resolve()
    if sortie == DEPOT or DEPOT in sortie.parents:
        sys.exit("Refusé : SORTIE est dans le dépôt public. Choisis un autre dossier.")
    blocs = lire_blocs(a.pdf)
    if len(blocs) != BLOCS:
        sys.exit(f"{len(blocs)} blocs au lieu de {BLOCS} : autre PDF ou autre version de pdftotext, le plan ne convient plus.")
    corriger(blocs)
    tableaux = lire_tableaux(a.pdf)
    chapitres, index, vus = fabriquer(blocs, tableaux)
    perdus = controler(blocs, tableaux, chapitres, vus)
    if perdus:
        sys.exit(f"Mots perdus : {perdus}")
    for d in ("fiches", "diapos"):
        (sortie / d).mkdir(parents=True, exist_ok=True)
    clair = json.dumps(chapitres, ensure_ascii=False, separators=(",", ":")).encode()
    version = hashlib.sha256(clair).hexdigest()[:8]
    (sortie / f"fiches/cme-{version}.json").write_bytes(clair)
    pages = list(images(str(a.pdf)))
    paquets = [pages[i : i + PAR_PAQUET] for i in range(0, len(pages), PAR_PAQUET)]
    for n, p in enumerate(paquets, 1):
        (sortie / f"diapos/cmp-{n}.json").write_text(json.dumps([base64.b64encode(x).decode() for x in p], separators=(",", ":")), encoding="utf-8")
    if not a.sans_coffre:
        fermer = coffre(code_cours(sortie / "cours/code.json"))
        for f in (DEPOT / "coffre").glob("cme-*.bin"):
            f.unlink()
        (DEPOT / f"coffre/cme-{version}.bin").write_bytes(fermer([clair]))
        for n, p in enumerate(paquets, 1):
            (DEPOT / f"coffre/cmp-{n}.bin").write_bytes(fermer(p))
    deck = {"id": "cme", "t": "Médecine IDE 2", "g": "M2", "v": version, "pages": "cmp", "maladies": len(MALADIES), "ch": index}
    livre = {"id": "cmp", "deck": "cme", "t": "Médecine IDE 2 : les pages du cours", "slides": len(pages), "by": "Cours de médecine IDE 2, INFAS, version 2020."}
    (DEPOT / "soins-cours-index.js").write_text(
        "/* Fait par tools/medecine.py : ne pas modifier à la main. Chapitre : [titre, [[thème, nombre d'idées, page du PDF]]]. */\n"
        f"const COURSE_DECKS = [{json.dumps(deck, ensure_ascii=False)}];\nconst PAGE_BOOKS = [{json.dumps(livre, ensure_ascii=False)}];\n",
        encoding="utf-8",
    )
    n = sum(len(c) for c in chapitres)
    print(f"{len(MALADIES)} maladies, {len(AUTRES)} autres chapitres, {n} fiches, {sum(len(f) for c in chapitres for f in c)} idées, {len(clair) / 1e3:.0f} ko ; {len(pages)} pages, {sum(map(len, pages)) / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()
