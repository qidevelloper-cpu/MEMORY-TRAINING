#!/usr/bin/env python3
"""Trois cours de chirurgie donnés par Daniel (INFAS) : mêmes fiches que tools/medecine.py, texte exact.

Usage : python3 -I tools/chirurgie.py DOSSIER SORTIE [--sans-coffre]
DOSSIER contient les trois fichiers : L1.pdf (sémiologie chirurgicale), L2.pdf (pathologies chirurgicales), L3.pptx (traumatismes crâniens).
SORTIE et le code sont les mêmes que pour medecine.py (SORTIE/cours/code.json) : le téléphone n'a rien à retaper.
Écrit les paquets et soins-chirurgie-index.js. Le texte des cours n'est jamais dans le dépôt : ici, seulement le plan.
Demande en plus python-pptx et LibreOffice (pages du diaporama).
"""
import argparse
import base64
import hashlib
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import medecine as m  # noqa: E402
from diapos import DEPOT, PAR_PAQUET, coffre, images  # noqa: E402

m.PUCE = re.compile(m.PUCE.pattern.replace("(?:[-", "(?:[-−✓❖➢➤", 1))
# « A.S.P », « C.A.T » et « F. atténuées » (formes) ne sont pas des numéros.
m.NUMERO = re.compile(r"(?!^[A-Z]\.\s?[A-Z](?:\.|\b))(?!^F\. )" + m.NUMERO.pattern, re.I)
ENTETES = re.compile(r"^\s*(?:Pathologie chirurgicale – Sémiologie – licence 1|Prise en charge infirmière des Pathologies Chirurgicales - L2|Unité Pédagogique d’Anatomie).*$", re.M)
# Même écriture que MALADIES dans medecine.py. « V » : types et formes.
L1 = [
    ("Septicémie", "D209 M211 C217 S244 E259 S274 X285 T290", 298),
    ("Panaris", "D299 C302 V305 S312 X321 T326 I333", 340),
    ("Phlegmon", "D341 V343 C350 S352 X360 T367", 372),
    ("Lymphangite", "G373 D375 M377 C380 S382 X393 T400", 404),
    ("Abcès chaud", "D405 C407 M417 X435 S442 T459", 464),
    ("Abcès froid", "D465 C469 M471 S479", 485),
    ("Furoncles", "G486 D488 M490 C492 V503 S509 X544 T552 I565 Z578", 580),
    ("Anthrax", "G581 D583 C585 V587 S590 X621 S633 T662 I668 Z670", 672),
    ("Gangrène gazeuse", "G673 D675 C677 V692 S710 X753 T755 I764 Z771", 773),
    ("Ostéomyélite aiguë", "D774 C777 M792 S807 T827 X833", 835),
    ("Plaies", "G836 D838 V840 C857 S865 X880 T887", 919),
    ("Contusions", "D920 C922 M924 S934 X956 I964", 973),
    ("Fractures : généralités", "D974 C976 S980 E986 V1005 T1014 X1029", 1051),
    ("Entorses", "D1052 C1054 S1061 T1079", 1086),
    ("Luxations", "D1087 S1089 X1097 V1102 T1109", 1124),
    ("Malformations congénitales des membres", "G1126 V1131", 1172),
    ("Pieds bots congénitaux", "D1173 V1175 S1181 T1192", 1199),
    ("Brûlures (premier chapitre)", "D1200 C1202 V1207 M1249 S1273 T1308", 1345),
    ("Brûlures (deuxième chapitre)", "D1346 M1348 X1356 V1372 T1406", 1438),
]
L1_BASES = [
    ("Infectiologie : définitions", "G92", 99),
    ("Asepsie et infections à l'hôpital", "D102 C104 P126", 141),
    ("Inflammation", "D142 M152", 166),
    ("Infection en chirurgie", "G167 D169 C176 S194", 208),
]
L2 = [
    ("Traumatisme du thorax", "G108 M116 C121 V127 S135 E163 S168 T188 Z215", 220),
    ("Fractures de la clavicule", "G221 M223 S228 E258 V263 X276 T278 X290", 305),
    ("Luxation de l'épaule", "G306 D315 M325 S332 E356 X371 T392 V411 I417", 427),
    ("Fractures de l'humérus", "D441 V443 C452 S458 T467 I491", 520),
    ("Fractures des deux os de l'avant-bras", "G521 D527 V530 S568 E577 X583 T612 I621", 640),
    ("Fractures du poignet", "G641", 647),
    ("Fracture de Pouteau-Colles", "D647 S651 E659 X668 T685", 692),
    ("Fracture du carpe", "D692 C696 S698 X706 T713", 717),
    ("Fractures de la diaphyse du fémur", "G718 C724 S730 E751 X758 T780 V795", 798),
    ("Fractures des membres : rôle de l'infirmier", "I798", 949),
    ("Fractures des deux os de la jambe", "D950 C952 S955 X981 T1003 I1017", 1031),
    ("Traumatismes des ménisques", "G1041 M1048 C1055 S1058 E1078 X1086 T1101 I1114 Z1154", 1157),
    ("Fracture de la rotule", "G1158 M1163 C1173 S1177 E1190 X1192 T1211 Z1222", 1225),
    ("Traumatismes du bassin", "G1227 M1239 C1244 V1248 S1256 E1276 X1281 T1304 Z1315", 1318),
    ("Chocs traumatiques", "G1319 D1322 C1325 S1345 T1367 I1384 Z1436", 1442),
    ("Traumatisé de la voie publique", "G1444 I1446 Z1501", 1504),
    ("Polytraumatisé", "D1505 C1508 D1524 T1528 I1549", 1559),
    ("Contusions abdominales", "G1563 M1566 S1586 E1634 T1680", 1716),
    ("Hernies", "G1717 V1740 C1789 S1798 T1835 I1856 -1874 Z1876", 1879),
    ("Appendicite aiguë", "G1886 M1914 S1931 E1957 V1974 X1995 E1999 T2026 R2060 I2071", 2096),
    ("Occlusions intestinales aiguës", "D2099 C2101 S2126 E2139 X2155 E2157 T2164", 2193),
    ("Péritonites", "D2194 C2196 V2207 M2244 S2249 E2254 T2262 I2272", 2311),
    ("Cancer de l'œsophage", "G2312 C2315 S2317 E2325 X2340 T2346 I2351", 2387),
    ("Cancer de l'estomac", "G2388 C2390 S2396 E2410 X2421 T2428 X2432 I2434", 2504),
    ("Cancer du côlon", "G2505 C2507 M2517 S2527 E2537 X2540 T2548", 2563),
    ("Cancer du rectum", "G2564 C2566 M2578 S2581 E2596 X2601 T2604", 2627),
    ("Cancer du rein", "G2628 M2631 S2636 E2648 V2661 T2663 I2668", 2687),
    ("Adénome de la prostate", "G2688 D2690 M2692 S2700 E2717 X2727 T2731 I2747", 2815),
    ("Rétention aiguë d'urines", "D2828 S2831", 2841),
    ("Rétention chronique d'urines", "D2841 M2846 S2854 E2863", 2871),
    ("Rétention urinaire : causes et soins", "G2824 -2828 C2871 T2880 I2888", 2926),
    ("Rétrécissement de l'urètre", "G2927 D2930 M2932 C2940 S2948 E2963 T2969 I2980", 2997),
    ("Cryptorchidie", "M3000 D3002 S3008 E3011 T3013", 3017),
    ("Hydrocèle", "D3018 M3022 C3025 S3027 E3036 T3042 I3047", 3055),
    ("Malformations congénitales des membres", "G3060 V3067 T3101", 3109),
    ("Omphalocèle", "D3110 S3112 X3114 T3117", 3121),
    ("Spina-bifida", "D3122 V3124 S3135 T3157 I3164", 3170),
    ("Malformations ano-rectales", "D3171 S3173 E3175 T3178", 3182),
    ("Occlusions aiguës néo-natales", "G3183 C3185 S3198 E3207 I3211", 3251),
    ("Fente labio-palatine", "D3253 M3259 S3268 I3280", 3332),
    ("Ectopie testiculaire", "G3333 D3335 V3337 M3343 E3353 T3366 Z3372", 3375),
]
# Diaporama : numéros de diapos au lieu de blocs.
L3 = [
    ("Traumatismes crâniens", "G4 -6 G11 M14 C15 S16 -17 S22 T25 -36 T38 -39 T40 -41 T48 -51 T59 -60 Z70", 72),
    ("Score de Glasgow", "K17 K18 K20", 22),
    ("Traumatismes crâniens : soins avant et après l'opération", "I41 -48 I51", 59),
]
COURS = [
    # paquet, pages, titre, sigle, fichier, blocs attendus, maladies, autres, titres des deux parties, source
    ("cma", "cmq", "Chirurgie L1, sémiologie", "C1", "L1.pdf", 1564, L1, L1_BASES, ["Les maladies", "Les bases : infection et asepsie"], "Pathologie chirurgicale et sémiologie, licence 1, INFAS, 2020-2021."),
    ("cmb", "cmr", "Chirurgie L2", "C2", "L2.pdf", 3709, L2, [], ["Les maladies"], "Prise en charge infirmière des pathologies chirurgicales, licence 2, INFAS, 2024-2025."),
    ("cmc", "cms", "Neurochirurgie L3", "N3", "L3.pptx", 72, L3, [], ["Les traumatismes crâniens"], "Traumatismes crâniens, M. Silue Lefanga, INFAS d'Abengourou."),
]


SUITES = {"L1.pdf": [810, 1169, 1415]}  # bouts de phrase pris pour un nouveau bloc


def genre(n):
    """Sorte de numéro : chiffre, romain, grande lettre, petite lettre."""
    return "1" if n[0].isdigit() else "I" if re.fullmatch(r"[IVX]+", n) else "A" if n[0].isupper() else "a"


def est_titre(lignes, k, avant=m.est_titre):
    """Comme dans medecine.py, et aussi « III- PANARIS » suivi de « a- Panaris superficiels »."""
    s = lignes[k][1]
    if avant(lignes, k):
        return True
    n, suite = m.niveau(s), m.niveau(lignes[k + 1][1]) if k + 1 < len(lignes) else ""
    return bool(n and suite and genre(n) == "I" and genre(suite) != "I" and len(s) <= m.TITRE and not re.search(r":\s*\S", s) and not s.endswith((";", ",")))


m.est_titre = est_titre


def paginer(blocs, pdf):
    """Retrouve la page de chaque bloc, dans l'ordre : les titres courants enlevés effacent les sauts de page."""
    texte = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], check=True, capture_output=True).stdout.decode(errors="replace")
    pages = [re.sub(r"\s+", " ", re.sub(r"[ \t]*" + ENTETES.pattern.removeprefix(r"^\s*"), "", p, flags=re.M)) for p in texte.split("\f")]
    p = pos = 0
    for b in blocs:
        debut = b[1][:24].strip()
        for q in range(p, min(p + 4, len(pages))) if debut else ():
            i = pages[q].find(debut, pos if q == p else 0)
            if i >= 0:
                p, pos = q, i + 1
                break
        b[0] = p + 1


def lire_pdf(pdf, attendu):
    blocs = m.lire_blocs(pdf, ENTETES)
    if len(blocs) != attendu:
        sys.exit(f"{pdf.name} : {len(blocs)} blocs au lieu de {attendu}. Autre fichier ou autre pdftotext : le plan ne convient plus.")
    # Numéros de page restés seuls ou collés au début d'une phrase (cours L2).
    numero = 0
    for b in blocs:
        if b[1].isdigit():
            numero, b[1] = int(b[1]), ""
        elif (x := re.match(r"(\d{1,3}) (?=\D)", b[1])) and numero and int(x[1]) == numero + 1:
            numero, b[1] = numero + 1, b[1][x.end():]
    paginer(blocs, pdf)
    for i in SUITES.get(pdf.name, ()):
        blocs[i - 1][1] += " " + blocs[i][1]
        blocs[i][1] = ""
    # Un titre en capitales écrit sur deux lignes se recolle ; le deuxième bloc reste, vide, pour garder les numéros.
    dernier = 0
    for i in range(1, len(blocs)):
        a, b = blocs[dernier], blocs[i]
        if a[1] and m.niveau(a[1]) and a[1].isupper() and b[1].isupper() and len(b[1]) > 3 and not m.niveau(b[1]) and not m.PUCE.match(b[1]) and not a[1].endswith((":", ".")):
            a[1] += " " + b[1]
            b[1] = ""
        else:
            dernier = i
    return blocs


GLASGOW = range(17, 22)  # une réponse par ligne


def lire_diapos(pptx, plans):
    """Un bloc par paragraphe ; le plan, écrit en diapos, est traduit en blocs."""
    from pptx import Presentation

    blocs, debut, titre, vus = [], {}, "", set()
    for n, diapo in enumerate(Presentation(str(pptx)).slides, 1):
        debut[n] = len(blocs)
        for forme in diapo.shapes:
            if not forme.has_text_frame:
                continue
            for p in forme.text_frame.paragraphs:
                s = re.sub(r"\s+", " ", "".join(r.text for r in p.runs)).strip()
                if re.match(r"[IVX]+\. [A-Z ]+\s?:", s):
                    if s.split(":")[0].strip() == titre:
                        continue  # titre répété en haut de chaque diapo
                    titre = s.split(":")[0].strip()
                if s.lower() in ("", "traumatismes craniens", "le score de glasgow", "le score de glasgow.") or (s in vus and len(s) > 15):
                    continue  # titre courant, ou phrase déjà lue sur la diapo d'avant
                vus.add(s)
                if n in GLASGOW and s[0].islower():
                    s = "- " + s
                blocs.append([n, s])
    debut[n + 1] = len(blocs)
    plans = [(t, " ".join(x[0] + str(debut[int(x[1:])]) for x in p.split()), debut[f]) for t, p, f in plans]
    return blocs, plans


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("dossier", type=Path)
    a.add_argument("sortie", type=Path)
    a.add_argument("--sans-coffre", action="store_true")
    a = a.parse_args()
    sortie = a.sortie.resolve()
    if sortie == DEPOT or DEPOT in sortie.parents:
        sys.exit("Refusé : SORTIE est dans le dépôt public. Choisis un autre dossier.")
    if not a.sans_coffre and not (sortie / "cours/code.json").is_file():
        sys.exit("Il manque SORTIE/cours/code.json, le code des cours que Daniel garde : sans lui, son téléphone demanderait un autre code.")
    fermer = None if a.sans_coffre else coffre(m.code_cours(sortie / "cours/code.json"))
    for d in ("fiches", "diapos"):
        (sortie / d).mkdir(parents=True, exist_ok=True)
    decks, livres = [], []
    for ident, pages_id, titre, sigle, fichier, attendu, maladies, autres, parties, source in COURS:
        chemin, plans = a.dossier / fichier, maladies + autres
        with tempfile.TemporaryDirectory() as tmp:
            if chemin.suffix == ".pdf":
                blocs, pdf = lire_pdf(chemin, attendu), chemin
            else:
                blocs, plans = lire_diapos(chemin, plans)
                subprocess.run(["soffice", "--headless", f"-env:UserInstallation=file://{tmp}/profil", "--convert-to", "pdf", "--outdir", tmp, str(chemin)], check=True, capture_output=True)
                pdf = Path(tmp) / (chemin.stem + ".pdf")
            pages = list(images(str(pdf)))
        chapitres, index, vus = m.fabriquer(blocs, {}, plans)
        perdus = m.controler(blocs, {}, chapitres, vus)
        if perdus:
            sys.exit(f"{fichier}, mots perdus : {perdus}")
        clair = json.dumps(chapitres, ensure_ascii=False, separators=(",", ":")).encode()
        version = hashlib.sha256(clair).hexdigest()[:8]
        (sortie / f"fiches/{ident}-{version}.json").write_bytes(clair)
        paquets = [pages[i : i + PAR_PAQUET] for i in range(0, len(pages), PAR_PAQUET)]
        for n, p in enumerate(paquets, 1):
            (sortie / f"diapos/{pages_id}-{n}.json").write_text(json.dumps([base64.b64encode(x).decode() for x in p], separators=(",", ":")), encoding="utf-8")
        if fermer:
            for f in (DEPOT / "coffre").glob(f"{ident}-*.bin"):
                f.unlink()
            (DEPOT / f"coffre/{ident}-{version}.bin").write_bytes(fermer([clair]))
            for n, p in enumerate(paquets, 1):
                (DEPOT / f"coffre/{pages_id}-{n}.bin").write_bytes(fermer(p))
        decks.append({"id": ident, "t": titre, "g": sigle, "v": version, "pages": pages_id, "maladies": len(maladies), "parts": parties, "ch": index})
        livres.append({"id": pages_id, "deck": ident, "t": f"{titre} : les pages du cours", "slides": len(pages), "by": source})
        print(f"{titre} : {len(maladies)} maladies, {sum(map(len, chapitres))} fiches, {sum(len(f) for c in chapitres for f in c)} idées ; {len(pages)} pages, {sum(map(len, pages)) / 1e6:.1f} Mo")
    (DEPOT / "soins-chirurgie-index.js").write_text(
        "/* Fait par tools/chirurgie.py : ne pas modifier à la main. Même forme que soins-cours-index.js. */\n"
        f"COURSE_DECKS.push(...{json.dumps(decks, ensure_ascii=False)});\nPAGE_BOOKS.push(...{json.dumps(livres, ensure_ascii=False)});\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
