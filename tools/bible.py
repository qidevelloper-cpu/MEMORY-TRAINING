#!/usr/bin/env python3
"""Prépare la Bible Louis Segond 1910 (domaine public) pour l'application.

Source : git clone --depth 1 https://github.com/BibleCorps/FRA-B-LSG1910-PD-UBS
Usage  : python3 -I tools/bible.py CHEMIN_SOURCE [--sortie .]
Écrit  : bible/pack-N.json (textes) et donnees-bible.js (livres, chapitres, nombre de versets).
Échoue (code 1) si un contrôle ne passe pas.
"""
import argparse
import json
import re
import sys
from pathlib import Path

PACK_MAX = 380_000  # octets : un paquet reste léger en 4G
LIVRES = (
    "GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK "
    "DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH "
    "2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV"
).split()
# Lignes qui ne sont pas du texte biblique : titres, renvois, introductions.
HORS_TEXTE = re.compile(r"^\\(id|ide|h|toc\d?|mt\w*|imt\w*|ip\w*|io\w*|ib|ie|is\w*|s\d?|r|mr|ms\d?|tr|tc\d|cl|rem|sts)\b")
NOTES = re.compile(r"\\(x|f|fe)\s.*?\\\1\*", re.S)
BALISES = re.compile(r"\\\+?[a-z]+\d*(?:\*|\s?)")  # l'espace après une balise fermante appartient au texte


# Coquilles connues de la source : (texte fautif, texte juste).
CORRECTIONS = (("\\v 11 5Éloignez-vous", "\\v 115 Éloignez-vous"),)  # Psaume 119:115


def lire_livre(chemin):
    """Renvoie (nom, [[verset, …], …]) pour un fichier USFM."""
    brut = NOTES.sub("", chemin.read_text(encoding="utf-8-sig"))
    for faux, juste in CORRECTIONS:
        brut = brut.replace(faux, juste)
    nom = re.search(r"^\\toc2\s+(.+)$", brut, re.M)
    chapitres, verset = [], None
    for ligne in brut.splitlines():
        c = re.match(r"\\c\s+(\d+)", ligne)
        if c:  # exemple : \c 3
            chapitres.append({})
            verset = None
            continue
        if HORS_TEXTE.match(ligne) or not chapitres:
            continue
        for bout in re.split(r"(?=\\v\s+\d+)", ligne):  # exemple : \v 16 Car Dieu a tant aimé
            v = re.match(r"\\v\s+(\d+)\S*\s*", bout)
            if v:
                verset = int(v[1])
                bout = bout[v.end():]
            texte = BALISES.sub("", bout).strip()
            if texte and verset:
                deja = chapitres[-1].get(verset, "")
                chapitres[-1][verset] = f"{deja} {texte}".strip()
    return nom[1].strip() if nom else chemin.stem, chapitres


def en_listes(chapitres, code, erreurs):
    listes = []
    for n, c in enumerate(chapitres, 1):
        if sorted(c) != list(range(1, len(c) + 1)):
            erreurs.append(f"{code} {n} : versets manquants {sorted(set(range(1, max(c, default=0) + 1)) - set(c))[:5]}")
        listes.append([re.sub(r"\s+", " ", c.get(v, "")) for v in range(1, max(c, default=0) + 1)])
    return listes


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("source", type=Path)
    p.add_argument("--sortie", type=Path, default=Path("."))
    a = p.parse_args()
    fichiers = {f.name.split("-")[-1][:3]: f for f in a.source.rglob("*.sfm")}
    erreurs, livres, paquets, taille = [], [], [{}], 0
    for n, code in enumerate(LIVRES):
        if code not in fichiers:
            erreurs.append(f"livre absent : {code}")
            continue
        nom, chapitres = lire_livre(fichiers[code])
        textes = en_listes(chapitres, code, erreurs)
        poids = len(json.dumps(textes, ensure_ascii=False).encode())
        if taille and taille + poids > PACK_MAX:
            paquets.append({})
            taille = 0
        paquets[-1][n] = textes
        taille += poids
        livres.append([nom, len(paquets), [len(c) for c in textes]])
    reste = [f"{l[0]}" for l, t in zip(livres, (t for k in paquets for t in k.values())) if any("\\" in v or not v for c in t for v in c)]
    if reste:
        erreurs.append(f"balises ou versets vides : {reste}")
    total = sum(sum(l[2]) for l in livres)
    print(f"{len(livres)} livres, {sum(len(l[2]) for l in livres)} chapitres, {total} versets, {len(paquets)} paquets")
    for e in erreurs:
        print("  à vérifier :", e)
    if len(livres) != 66 or not 31_000 < total < 31_250 or reste:
        sys.exit("Contrôle échoué : rien n'est écrit.")
    dossier = a.sortie / "bible"
    dossier.mkdir(parents=True, exist_ok=True)
    for n, k in enumerate(paquets, 1):
        (dossier / f"pack-{n}.json").write_text(json.dumps(k, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    js = "/* Bible Louis Segond 1910, domaine public. Fichier produit par tools/bible.py : ne pas modifier à la main.\n"
    js += "   Un livre : [nom, paquet, nombre de versets de chaque chapitre]. */\nconst BIBLE = [\n"
    js += "".join("  " + json.dumps(l, ensure_ascii=False) + ",\n" for l in livres) + "];\n"
    (a.sortie / "donnees-bible.js").write_text(js, encoding="utf-8")


if __name__ == "__main__":
    main()
