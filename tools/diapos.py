#!/usr/bin/env python3
"""Transforme les PDF de cours en paquets d'images pour le lecteur de diapos.

Usage : python3 -I tools/diapos.py SORTIE os=ostéologie.pdf ar=arthrologie.pdf ...
Écrit dans SORTIE : diapos/<cours>-<n>.json (paquets de 20 diapos, pour l'artifact privé) et
telephone/diapos-<cours>.json (un fichier par cours, à importer dans l'appli installée).
SORTIE doit être hors du dépôt : les diapos appartiennent à l'enseignant et le dépôt est public.
Demande pdftoppm (poppler) et Pillow.
"""
import argparse
import base64
import io
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

PAR_PAQUET = 20  # même valeur que SLIDES_PER_PACK dans soins.js
LARGEUR = 900
QUALITE = 58
DEPOT = Path(__file__).resolve().parent.parent


def images(pdf):
    """Une image WebP en base64 par page, dans l'ordre."""
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(
            ["pdftoppm", "-r", "150", "-scale-to-x", str(LARGEUR), "-scale-to-y", "-1", "-jpeg", "-jpegopt", "quality=92", str(pdf), f"{d}/p"],
            check=True,
        )
        for f in sorted(Path(d).glob("p-*.jpg")):
            sortie = io.BytesIO()
            with Image.open(f) as im:
                im.convert("RGB").save(sortie, "WEBP", quality=QUALITE, method=4)
            yield base64.b64encode(sortie.getvalue()).decode()


def ecrire(chemin, valeur):
    chemin.parent.mkdir(parents=True, exist_ok=True)
    chemin.write_text(json.dumps(valeur, separators=(",", ":")), encoding="utf-8")
    return chemin.stat().st_size


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("sortie", type=Path)
    a.add_argument("cours", nargs="+", help="identifiant=fichier.pdf")
    a = a.parse_args()
    sortie = a.sortie.resolve()
    if sortie == DEPOT or DEPOT in sortie.parents:
        sys.exit("Refusé : SORTIE est dans le dépôt public. Choisis un autre dossier.")
    for couple in a.cours:
        cours, _, pdf = couple.partition("=")
        if not Path(pdf).is_file():
            sys.exit(f"PDF introuvable pour « {cours} » : {pdf or '(vide)'}")
        diapos = list(images(pdf))
        paquets = [diapos[i : i + PAR_PAQUET] for i in range(0, len(diapos), PAR_PAQUET)]
        poids = sum(ecrire(sortie / "diapos" / f"{cours}-{n}.json", p) for n, p in enumerate(paquets, 1))
        ecrire(sortie / "telephone" / f"diapos-{cours}.json", {"diapos": cours, "paquets": paquets})
        print(f"{cours} : {len(diapos)} diapos, {len(paquets)} paquets, {poids / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()
