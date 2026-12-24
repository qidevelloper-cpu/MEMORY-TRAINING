#!/usr/bin/env python3
"""Écrit dans sw.js la liste des fichiers de l'appli et leurs empreintes.

Usage : python3 -I tools/version.py [--verifier] [--racine DOSSIER]
À lancer après chaque changement : c'est l'empreinte qui déclenche la mise à jour sur le téléphone.
Avec --verifier, n'écrit rien et sort avec le code 1 si sw.js n'est pas à jour.
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path


def empreinte(racine, fichiers):
    h = hashlib.sha256()
    for f in fichiers:
        h.update(f.encode() + b"\0" + (racine / f).read_bytes())
    return h.hexdigest()[:10]


def contenu(racine):
    def liste(*motifs):
        return sorted(p.relative_to(racine).as_posix() for m in motifs for p in racine.glob(m))

    pages = [f for f in liste("*.html", "*.css", "*.js", "manifest.json", "polices/*.woff2", "icones/*.png") if f != "sw.js"]
    donnees = liste("*.webp", "bible/*.json")
    texte = (racine / "sw.js").read_text(encoding="utf-8")
    texte = re.sub(r'const PAGES = ".*?";', f'const PAGES = "palais-pages-{empreinte(racine, pages)}";', texte)
    texte = re.sub(r'const DONNEES = ".*?";', f'const DONNEES = "palais-donnees-{empreinte(racine, donnees)}";', texte)
    return re.sub(r"const FICHIERS = \[.*?\];", lambda _: f"const FICHIERS = {json.dumps(pages)};", texte, flags=re.S)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--verifier", action="store_true")
    a.add_argument("--racine", type=Path, default=Path(__file__).resolve().parent.parent)
    a = a.parse_args()
    sw, neuf = a.racine / "sw.js", contenu(a.racine)
    a_jour = sw.read_text(encoding="utf-8") == neuf
    if a.verifier:
        print("sw.js à jour" if a_jour else "sw.js périmé : lancer python3 -I tools/version.py")
        sys.exit(not a_jour)
    sw.write_text(neuf, encoding="utf-8")
    print("sw.js déjà à jour" if a_jour else "sw.js mis à jour")


if __name__ == "__main__":
    main()
