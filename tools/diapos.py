#!/usr/bin/env python3
"""Transforme les PDF de cours en paquets d'images pour l'appli.

Usage : python3 -I tools/diapos.py SORTIE os=ostéologie.pdf ar=arthrologie.pdf ...
Écrit deux copies :
- SORTIE/diapos/<cours>-<n>.json et code.json, lisibles : à publier dans l'artifact privé seulement ;
- coffre/<cours>-<n>.bin, dans le dépôt, chiffré (AES-GCM) avec le code : pour l'appli installée.
Le code est lu dans SORTIE/diapos/code.json, ou tiré au hasard la première fois. Le changer oblige à le redonner au téléphone.
SORTIE doit être hors du dépôt : les diapos appartiennent à l'enseignant et le dépôt est public.
Demande pdftoppm (poppler), Pillow et cryptography.
"""
import argparse
import base64
import io
import json
import os
import secrets
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from PIL import Image

PAR_PAQUET = 20  # mêmes valeurs que dans soins-diapos.js
SEL = b"palais-diapos"
TOURS = 100000
LARGEUR = 900
QUALITE = 58
LETTRES = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"  # sans I, O, 0 ni 1, faciles à confondre
DEPOT = Path(__file__).resolve().parent.parent


def images(pdf):
    """Une image WebP par page, dans l'ordre."""
    with tempfile.TemporaryDirectory() as d:
        subprocess.run(
            ["pdftoppm", "-r", "150", "-scale-to-x", str(LARGEUR), "-scale-to-y", "-1", "-jpeg", "-jpegopt", "quality=92", str(pdf), f"{d}/p"],
            check=True,
        )
        for f in sorted(Path(d).glob("p-*.jpg")):
            sortie = io.BytesIO()
            with Image.open(f) as im:
                im.convert("RGB").save(sortie, "WEBP", quality=QUALITE, method=4)
            yield sortie.getvalue()


def lire_code(fichier):
    if fichier.is_file():
        return json.loads(fichier.read_text(encoding="utf-8"))[0]
    code = "".join(secrets.choice(LETTRES) for _ in range(20))
    fichier.parent.mkdir(parents=True, exist_ok=True)
    fichier.write_text(json.dumps([code]), encoding="utf-8")
    return code


def coffre(code):
    cle = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=SEL, iterations=TOURS).derive(code.encode())

    def fermer(paquet):
        clair = struct.pack(f">I{len(paquet)}I", len(paquet), *map(len, paquet)) + b"".join(paquet)
        iv = os.urandom(12)
        return iv + AESGCM(cle).encrypt(iv, clair, None)

    return fermer


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("sortie", type=Path)
    a.add_argument("cours", nargs="+", help="identifiant=fichier.pdf")
    a = a.parse_args()
    sortie = a.sortie.resolve()
    if sortie == DEPOT or DEPOT in sortie.parents:
        sys.exit("Refusé : SORTIE est dans le dépôt public. Choisis un autre dossier.")
    clairs, chiffres = sortie / "diapos", DEPOT / "coffre"
    fermer = coffre(lire_code(clairs / "code.json"))
    chiffres.mkdir(exist_ok=True)
    for couple in a.cours:
        cours, _, pdf = couple.partition("=")
        if not Path(pdf).is_file():
            sys.exit(f"PDF introuvable pour « {cours} » : {pdf or '(vide)'}")
        diapos = list(images(pdf))
        paquets = [diapos[i : i + PAR_PAQUET] for i in range(0, len(diapos), PAR_PAQUET)]
        for n, p in enumerate(paquets, 1):
            (clairs / f"{cours}-{n}.json").write_text(json.dumps([base64.b64encode(x).decode() for x in p], separators=(",", ":")), encoding="utf-8")
            (chiffres / f"{cours}-{n}.bin").write_bytes(fermer(p))
        print(f"{cours} : {len(diapos)} diapos, {len(paquets)} paquets, {sum(map(len, diapos)) / 1e6:.1f} Mo")


if __name__ == "__main__":
    main()
