#!/usr/bin/env python3
"""Audit du dépôt : ce qui a changé depuis la dernière reprise, et l'état du code et des données.

Usage : python3 -I tools/audit.py [--depuis COMMIT] [--racine DOSSIER]
Sans --depuis, compare avec le dernier commit qui a modifié docs/JOURNAL.md : tout ce qui
apparaît ensuite a été ajouté sans être expliqué dans le journal.
Lecture seule. Sort avec le code 1 si un point BLOQUANT est trouvé.
"""
import argparse
import json
import re
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

LIGNE_MAX = 300
FONCTION_MAX = 60
PLANCHE = (3072, 2048)  # 12 x 8 cases de 256 px
CLES = {
    "clé ou jeton": r"(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_\w{30,}|sk-[\w-]{30,}|eyJ[\w-]{20,}\.eyJ|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY)",
}


class Rapport:
    def __init__(self):
        self.points = []

    def note(self, gravite, ou, constat):
        self.points.append((gravite, ou, constat))

    def afficher(self):
        for g in ("BLOQUANT", "À CORRIGER", "PLUS TARD"):
            for gravite, ou, constat in self.points:
                if gravite == g:
                    print(f"  {g:<11}{ou} : {constat}")
        n = sum(p[0] == "BLOQUANT" for p in self.points)
        print(f"RÉSULTAT {n} bloquant(s), {len(self.points) - n} autre(s) point(s)")
        return n


def git(racine, *args):
    r = subprocess.run(["git", "-C", str(racine), *args], capture_output=True, text=True, encoding="utf-8")
    if r.returncode:
        raise RuntimeError(r.stderr.strip())
    return r.stdout.strip()


def changements(racine, depuis):
    print("== Ce qui a changé ==")
    try:
        depuis = depuis or git(racine, "log", "-1", "--format=%H", "--", "docs/JOURNAL.md")
        if not depuis:
            print("  Aucun journal enregistré : lire tout le dépôt.")
            return
        print("  Depuis", git(racine, "log", "-1", "--format=%h du %ad, %s", "--date=short", depuis))
        print(git(racine, "log", "--format=  + %h %ad %an : %s", "--date=short", f"{depuis}..HEAD") or "  Aucun commit après le journal.")
        print(git(racine, "diff", "--stat=100", depuis) or "  Aucun fichier modifié.")
        nouveaux = git(racine, "ls-files", "--others", "--exclude-standard")
        if nouveaux:
            print("  Fichiers jamais enregistrés :", nouveaux.replace("\n", ", "))
    except RuntimeError as e:
        print("  Git ne répond pas :", e)


def scripts_de_la_page(racine):
    return re.findall(r'<script src="([^"]+)"', (racine / "index.html").read_text(encoding="utf-8"))


def controler_code(racine, r):
    scripts, vus = scripts_de_la_page(racine), {}
    for f in sorted(p.name for p in racine.glob("*.js")):
        if f not in scripts and f != "sw.js":
            r.note("BLOQUANT", f, "fichier absent de index.html, donc jamais chargé")
    for f in scripts:
        if not (racine / f).exists():
            r.note("BLOQUANT", f, "appelé par index.html mais absent")
            continue
        lignes = (racine / f).read_text(encoding="utf-8").split("\n")
        controler_noms(f, lignes, vus, r)
        if not f.startswith(("donnees", "cours-")):  # listes de mots et leçons : du texte, pas du code
            controler_style(f, lignes, r)
    if scripts and scripts[-1] != "demarrage.js":
        r.note("BLOQUANT", "index.html", "demarrage.js doit être chargé en dernier")
    controler_syntaxe(racine, scripts, r)
    controler_actions(racine, scripts, r)


def controler_noms(f, lignes, vus, r):
    """Les scripts partagent les mêmes noms : un nom déclaré deux fois casse la page."""
    for n, ligne in enumerate(lignes, 1):
        m = re.match(r"(?:async )?(?:function|const|let|class) (\w+)", ligne)
        if m and m[1] in vus:
            r.note("BLOQUANT", f"{f}:{n}", f"« {m[1]} » existe déjà dans {vus[m[1]]}")
        elif m:
            vus[m[1]] = f"{f}:{n}"


def controler_style(f, lignes, r):
    debut = None
    for n, ligne in enumerate(lignes, 1):
        if re.match(r"(?:async )?function (\w+)", ligne):
            debut = n
        if ligne == "}" and debut:
            if n - debut > FONCTION_MAX:
                r.note("PLUS TARD", f"{f}:{debut}", f"fonction de {n - debut} lignes, à découper si on y retouche")
            debut = None
        if len(ligne) > LIGNE_MAX and "`" not in ligne:
            r.note("PLUS TARD", f"{f}:{n}", f"ligne de {len(ligne)} caractères")
        if re.search(r"(?<!\.)\b(alert|confirm|prompt|eval)\(", ligne):
            r.note("BLOQUANT", f"{f}:{n}", "alert, confirm, prompt et eval ne marchent pas dans l'artifact")


def controler_syntaxe(racine, scripts, r):
    node = shutil.which("node")
    if not node:
        r.note("PLUS TARD", "node", "absent : syntaxe JavaScript non contrôlée")
        return
    tout = "\n".join((racine / f).read_text(encoding="utf-8") for f in scripts if (racine / f).exists())
    with tempfile.TemporaryDirectory() as d:
        tmp = Path(d) / "tout.js"
        tmp.write_text(tout, encoding="utf-8")
        p = subprocess.run([node, "--check", str(tmp)], capture_output=True, text=True, encoding="utf-8")
    if p.returncode:
        r.note("BLOQUANT", "JavaScript", " ".join(p.stderr.split())[:300])


def controler_actions(racine, scripts, r):
    """Chaque bouton data-a="nom" doit avoir une fonction du même nom dans act."""
    tout = "\n".join((racine / f).read_text(encoding="utf-8") for f in scripts if (racine / f).exists())
    demandees = set(re.findall(r'data-a="(\w+)', tout))
    definies = set(re.findall(r"^  (?:async )?(\w+)\([^)]*\) \{$", tout, re.M)) | set(re.findall(r"^  (\w+): ", tout, re.M))
    for nom in sorted(demandees - definies):
        r.note("BLOQUANT", "boutons", f"« {nom} » est affiché mais n'a pas d'action")


def taille_webp(chemin):
    b = chemin.read_bytes()[:30]
    if b[:4] != b"RIFF" or b[8:12] != b"WEBP":
        return None
    if b[12:16] == b"VP8 ":
        l, h = struct.unpack("<HH", b[26:30])
        return l & 0x3FFF, h & 0x3FFF
    if b[12:16] == b"VP8X":
        return 1 + int.from_bytes(b[24:27], "little"), 1 + int.from_bytes(b[27:30], "little")
    return None


def controler_donnees(racine, r):
    for f in sorted([*racine.glob("objets-*.webp"), *racine.glob("portraits-*.webp")]):
        if taille_webp(f) != PLANCHE:
            r.note("BLOQUANT", f.name, f"planche de taille {taille_webp(f)}, attendu {PLANCHE}")
    source = (racine / "donnees-bible.js").read_text(encoding="utf-8")
    livres = json.loads(re.sub(r",(\s*[\]}])", r"\1", source[source.index("[", source.index("BIBLE")) : source.rindex("]") + 1]))
    versets = 0
    for paquet in sorted({x[1] for x in livres}):
        contenu = json.loads((racine / f"bible/pack-{paquet}.json").read_text(encoding="utf-8"))
        for i, chapitres in contenu.items():
            if [len(c) for c in chapitres] != livres[int(i)][2]:
                r.note("BLOQUANT", f"bible/pack-{paquet}.json", f"{livres[int(i)][0]} ne correspond pas à donnees-bible.js")
            versets += sum(map(len, chapitres))
    total = sum(p.stat().st_size for p in racine.rglob("*") if p.is_file() and ".git" not in p.parts) / 1e6
    print(f"== État ==\n  {len(livres)} livres, {versets} versets ; {total:.1f} Mo au total")


def controler_version(racine, r):
    p = subprocess.run([sys.executable, "-I", str(racine / "tools/version.py"), "--verifier", "--racine", str(racine)], capture_output=True, text=True, encoding="utf-8")
    if p.returncode:
        r.note("BLOQUANT", "sw.js", p.stdout.strip() or p.stderr.strip()[-200:])


def controler_secrets(racine, r):
    if (racine / "fiches").exists() or list(racine.glob("**/i[a-z][a-z]-*.json")) or list(racine.glob("**/cm[a-z]-*.json")):
        r.note("BLOQUANT", "fiches", "fiches de Révision INFAS lisibles dans le dépôt public : les ranger ailleurs")
    if (racine / "diapos").exists() or list(racine.rglob("diapos-*.json")):
        r.note("BLOQUANT", "diapos", "diapos du cours dans le dossier du dépôt public : les ranger ailleurs")
    for f in racine.glob("coffre/*"):
        if f.suffix != ".bin" or b"WEBPVP8" in f.read_bytes():
            r.note("BLOQUANT", str(f.relative_to(racine)), "diapo lisible : le coffre ne doit contenir que des fichiers chiffrés")
    for f in racine.rglob("*"):
        if f.is_file() and ".git" not in f.parts and f.suffix in {".js", ".py", ".md", ".html", ".json", ".css", ".txt"}:
            texte = f.read_text(encoding="utf-8", errors="replace")
            for nom, motif in CLES.items():
                if re.search(motif, texte):
                    r.note("BLOQUANT", str(f.relative_to(racine)), nom + " dans le dépôt")
        elif f.suffix in {".pdf", ".epub", ".zip"} and ".git" not in f.parts:
            r.note("BLOQUANT", str(f.relative_to(racine)), "livre ou archive : ne pas mettre dans le dépôt")


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--depuis", help="commit de départ")
    a.add_argument("--racine", type=Path, default=Path(__file__).resolve().parent.parent)
    a = a.parse_args()
    r = Rapport()
    changements(a.racine, a.depuis)
    controler_donnees(a.racine, r)
    controler_code(a.racine, r)
    controler_secrets(a.racine, r)
    controler_version(a.racine, r)
    print("== Points ==")
    sys.exit(1 if r.afficher() else 0)


if __name__ == "__main__":
    main()
