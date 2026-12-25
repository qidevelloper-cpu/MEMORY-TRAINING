#!/usr/bin/env python3
"""Fabrique docs/COUVERTURE-FRANCAIS.xlsx : chaque chapitre des livres de Daniel face aux leçons de l'appli.

Usage : python3 tools/couverture.py [--racine DOSSIER]
Lit docs/couverture-francais.tsv (livre, chapitre, leçons, raison) et docs/exercices-francais.tsv
(livre, exercice, notion, leçon, résultat). Les titres viennent des fichiers cours-francais-*.js.
"""
import argparse
import re
import subprocess
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

POLICE = "Arial"
BLEU, MENTHE, ROSE, JAUNE = "2F5FE0", "BFEFDC", "FFD0D8", "FFE28A"
TRAIT = Border(bottom=Side(style="thin", color="D0D0D0"))
COURS = {"fo": "Orthographe", "fg": "Grammaire", "fc": "Conjugaison", "fv": "Vocabulaire et style"}
LISTES = {
    "ORTHOGRAPHE": "fo", "ORTHOGRAPHE_AVANCE": "fo", "GRAMMAIRE": "fg", "GRAMMAIRE_AVANCE": "fg",
    "CONJUGAISON": "fc", "CONJUGAISON_AVANCE": "fc", "VOCABULAIRE": "fv",
}


def lecons(racine):
    """Clé de chaque leçon -> titre, dans l'ordre de l'appli."""
    titres = {}
    for f in ("orthographe", "grammaire", "conjugaison", "avance"):
        texte = (racine / f"cours-francais-{f}.js").read_text(encoding="utf-8")
        morceaux = re.split(r"^const ([A-Z_]+) = \[", texte, flags=re.M)
        for nom, corps in zip(morceaux[1::2], morceaux[2::2]):
            for ident, titre in re.findall(r'lecon\(\s*"([a-z0-9_]+)",\s*"((?:[^"\\]|\\.)*)"', corps):
                titres[f"{LISTES[nom]}.{ident}"] = titre
    return titres


def tableau(chemin, colonnes):
    lignes = [x.split("\t") for x in chemin.read_text(encoding="utf-8").splitlines() if x and not x.startswith("#")]
    for x in lignes:
        if len(x) != colonnes:
            raise SystemExit(f"{chemin.name} : {colonnes} colonnes attendues : {x}")
    return lignes


def entete(f, titre, sous, colonnes, largeurs):
    f["A1"], f["A2"] = titre, sous
    f["A1"].font, f["A2"].font = Font(name=POLICE, size=18, bold=True), Font(name=POLICE, size=11, color="555555")
    for i, (nom, large) in enumerate(zip(colonnes, largeurs), 1):
        c = f.cell(4, i, nom)
        c.font, c.fill = Font(name=POLICE, size=11, bold=True, color="FFFFFF"), PatternFill("solid", fgColor=BLEU)
        c.alignment = Alignment(vertical="center", wrap_text=True)
        f.column_dimensions[get_column_letter(i)].width = large
    f.freeze_panes, f.sheet_view.showGridLines = "A5", False


def ligne(f, n, valeurs, couleur=None):
    for i, v in enumerate(valeurs, 1):
        c = f.cell(n, i, v)
        c.font, c.border = Font(name=POLICE, size=11), TRAIT
        c.alignment = Alignment(vertical="top", wrap_text=True)
        if couleur and i == len(valeurs) - 1:
            c.fill = PatternFill("solid", fgColor=couleur)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--racine", type=Path, default=Path(__file__).resolve().parent.parent)
    racine = a.parse_args().racine
    titres = lecons(racine)
    chapitres = tableau(racine / "docs/couverture-francais.tsv", 4)
    exercices = tableau(racine / "docs/exercices-francais.tsv", 5)
    noms = lambda cles: "\n".join(f"{COURS[k[:2]]} : {titres[k]}" for k in cles.split())
    w = Workbook()
    res, cou, exo, lec = w.active, w.create_sheet("Chapitres"), w.create_sheet("Exercices"), w.create_sheet("Leçons")
    res.title = "Résumé"

    entete(cou, "Chapitre par chapitre", "Chaque partie de tes livres, et les leçons qui la traitent.",
           ["Livre", "Chapitre ou partie", "Leçons de l'appli", "Statut", "Pourquoi écarté"], [34, 52, 54, 12, 40])
    for n, (livre, chap, cles, pourquoi) in enumerate(chapitres, 5):
        vu = cles != "-"
        ligne(cou, n, [livre, chap, noms(cles) if vu else "", "Couvert" if vu else "Écarté", pourquoi], None)
        cou.cell(n, 4).fill = PatternFill("solid", fgColor=MENTHE if vu else ROSE)
    entete(exo, "Contrôle par les exercices de tes livres", "La règle utile à chaque exercice est-elle dans l'appli ?",
           ["Livre", "Exercice", "Ce qu'il demande", "Leçon", "Résultat"], [34, 26, 52, 50, 26])
    for n, (livre, ex, notion, cles, resultat) in enumerate(exercices, 5):
        ligne(exo, n, [livre, ex, notion, noms(cles), resultat])
        exo.cell(n, 5).fill = PatternFill("solid", fgColor=MENTHE if resultat == "Déjà couvert" else JAUNE)
    entete(lec, "Les leçons", "Combien de chapitres de tes livres chaque leçon sert.",
           ["Cours", "Leçon", "Clé", "Chapitres servis"], [24, 60, 22, 18])
    for n, (k, t) in enumerate(titres.items(), 5):
        ligne(lec, n, [COURS[k[:2]], t, k, sum(k in c[2].split() for c in chapitres)])

    fin_c, fin_e, fin_l = len(chapitres) + 4, len(exercices) + 4, len(titres) + 4
    livres = list(dict.fromkeys(c[0] for c in chapitres))
    entete(res, "Français : la couverture de tes livres",
           "Ce fichier prouve ce que l'appli contient. Ton niveau, lui, se prouve dans l'appli : « Objectif expert ».",
           ["Livre", "Parties", "Couvertes", "Écartées", "Part couverte"], [52, 12, 12, 12, 16])
    for n, livre in enumerate(livres, 5):
        ligne(res, n, [livre, f"=COUNTIF(Chapitres!$A$5:$A${fin_c},A{n})",
                       f'=COUNTIFS(Chapitres!$A$5:$A${fin_c},A{n},Chapitres!$D$5:$D${fin_c},"Couvert")',
                       f"=B{n}-C{n}", f"=C{n}/B{n}"])
        res.cell(n, 5).number_format = "0%"
    t = len(livres) + 5
    ligne(res, t, ["Total", f"=SUM(B5:B{t-1})", f"=SUM(C5:C{t-1})", f"=SUM(D5:D{t-1})", f"=C{t}/B{t}"])
    res.cell(t, 5).number_format = "0%"
    for i in range(1, 6):
        res.cell(t, i).font = Font(name=POLICE, size=12, bold=True)
        res.cell(t, i).fill = PatternFill("solid", fgColor=JAUNE)
    suite = [
        ("Leçons dans l'appli", f"=COUNTA(Leçons!$C$5:$C${fin_l})"),
        ("Exercices de tes livres contrôlés", f"=COUNTA(Exercices!$B$5:$B${fin_e})"),
        ("  dont la règle était déjà dans l'appli", f'=COUNTIF(Exercices!$E$5:$E${fin_e},"Déjà couvert")'),
        ("  dont le trou a été comblé après ce contrôle", f'=COUNTIF(Exercices!$E$5:$E${fin_e},"Trou comblé")'),
    ]
    for n, (nom, formule) in enumerate(suite, t + 2):
        ligne(res, n, [nom, formule])
    n = t + 7
    for x in ("Limites de cette preuve",
              "Les livres ont été lus par ordinateur : sommaires en entier, chapitres par sondage. Pas chaque page.",
              "« Couvert » veut dire : la règle principale est enseignée et testée, pas chaque exemple ni chaque exception.",
              "Rien ici ne dit que tu fais partie des 5 % : seul un examen passé par beaucoup de monde peut le montrer."):
        res.cell(n, 1, x).font = Font(name=POLICE, size=12 if x.startswith("Limites") else 11, bold=x.startswith("Limites"))
        n += 1
    for f in w:
        f.page_setup.orientation, f.page_setup.fitToWidth, f.page_setup.fitToHeight = "landscape", 1, 0
        f.sheet_properties.pageSetUpPr.fitToPage = True
    sortie = racine / "docs/COUVERTURE-FRANCAIS.xlsx"
    w.save(sortie)
    calcul = Path("/mnt/skills/public/xlsx/scripts/recalc.py")
    if calcul.exists():
        print(subprocess.run(["python3", str(calcul), str(sortie)], capture_output=True, text=True).stdout)
    print(f"{len(chapitres)} parties, {len(exercices)} exercices, {len(titres)} leçons")


if __name__ == "__main__":
    main()
