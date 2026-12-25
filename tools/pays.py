"""Fabrique pays-chiffres.js et les planches drapeaux-N.webp.

Usage : python3 tools/pays.py DOSSIER
DOSSIER contient : svg/ (https://github.com/hampusborgos/country-flags, domaine public),
pop.csv (https://github.com/datasets/population, Banque mondiale), base.json (fiches world-countries + CIA Factbook :
c = code, c3 = code à trois lettres, area, fa = superficie Factbook, fp = population Factbook, b = voisins).
Demande rsvg-convert et Pillow. Les corrections à la main sont dans AREA et PEOPLE, avec leur raison.
"""

import csv
import io
import json
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
COLS, ROWS, W, H = 8, 5, 330, 220  # 40 drapeaux par planche, chacun posé entier dans sa case
GAP = 4  # marge : un drapeau ne déborde jamais sur son voisin
AREA = {
    "FR": 551695,  # métropole : l'outre-mer est dans les territoires
    "MA": 446550,  # sans le Sahara occidental
    "PK": 796095,  # ONU, sans le Cachemire
    "PH": 300000,  # ONU
    "IL": 20770,  # sans les territoires occupés
    "PS": 6220,  # Cisjordanie et Gaza
    "RS": 77474,  # sans le Kosovo
    "VA": 0.44,
    "KM": 1862,  # sans Mayotte
    "VI": 347,  # terres seulement
    "SJ": 62045,
}
PEOPLE = {
    "TW": 23299132,  # ministère de l'Intérieur, fin 2025
    "VA": 900,  # moins de mille ; pas de chiffre annuel fiable
    "GP": 382586, "MQ": 358818, "GF": 298554, "RE": 910985, "YT": 323153,  # Insee, 1er janvier 2026
    "AX": 30500, "BQ": 32000, "EH": 600000,  # ordres de grandeur
}  # fmt: skip


def flag(src, code):
    """Le drapeau en image, à ses vraies proportions."""
    svg = (src / "svg" / f"{code.lower()}.svg").read_text(encoding="utf-8")
    if code == "KP":  # rapport 1 sur 1,65 et bandes blanches plus larges depuis le 23 mars 2026
        svg = (
            svg.replace('viewBox="0 0 72 36"', 'viewBox="0 0 59.4 36"')
            .replace('y="7" width="72" height="22"', 'y="8" width="72" height="20"')
            .replace('cx="24"', 'cx="19.8"')
            .replace("translate(24,18)", "translate(19.8,18)")
        )
        assert "19.8" in svg and 'y="8"' in svg, "le dessin d'origine a changé"
    if code == "SS":  # norme du 25 août 2023 : triangle bleu clair, étoile droite
        star = '<path d="M2.89 3.33l.373 1.152h1.212l-.981.712.375 1.153-.979-.713-.981.713.375-1.153-.979-.712h1.21z" fill="#fcdd09"/></svg>'
        svg = re.sub(r'<path d="M1\.22.*', star, svg.replace("#0f47af", "#00b6f2"))
        assert "2.89" in svg
    png = subprocess.run(
        ["rsvg-convert", "-w", str(W - 2 * GAP), "-h", str(H - 2 * GAP), "--keep-aspect-ratio"],
        input=svg.encode(), capture_output=True, check=True,
    ).stdout  # fmt: skip
    return Image.open(io.BytesIO(png)).convert("RGBA")


def main():
    src = Path(sys.argv[1])
    text = (ROOT / "pays-donnees.js").read_text(encoding="utf-8")
    codes = re.findall(r"^([A-Z]{2}) \| ", text, re.M)
    assert len(codes) == len(set(codes)), "code en double"
    base = {x["c"]: x for x in json.loads((src / "base.json").read_text(encoding="utf-8"))}
    two = {x["c3"]: x["c"] for x in base.values()} | {"XKX": "XK"}
    people = {}
    with (src / "pop.csv").open(encoding="utf-8") as f:
        for row in csv.DictReader(f):
            c = two.get(row["Country Code"])
            if c and int(row["Year"]) >= people.get(c, (0,))[0]:
                people[c] = (int(row["Year"]), round(float(row["Value"])))
    out = {}
    for c in codes:
        b = base[c]
        area = AREA.get(c) or b.get("fa") or b["area"]
        pop = PEOPLE.get(c) or (people[c][1] if c in people else b.get("fp"))
        assert area and pop, c
        near = [two[x] for x in b["b"] if two.get(x) in codes]
        out[c] = [area, pop, " ".join(near)]
    rows = ",\n".join(f"  {c}: {json.dumps(v, separators=(', ', ': '))}" for c, v in out.items())
    head = "/* Fabriqué par tools/pays.py : ne pas modifier à la main. code : [superficie en km², habitants, voisins].\n   Populations : Banque mondiale 2025, sinon l'institut du pays. Superficies : CIA World Factbook 2026 et ONU. */\n"
    order = json.dumps(codes, separators=(",", ":"))
    (ROOT / "pays-chiffres.js").write_text(
        f"{head}const FLAG_ORDER = {order};\nconst FIGURES_BY_COUNTRY = {{\n{rows},\n}};\n", encoding="utf-8"
    )
    per = COLS * ROWS
    for n in range(0, len(codes), per):
        sheet = Image.new("RGBA", (COLS * W, ROWS * H))
        for i, c in enumerate(codes[n : n + per]):
            im = flag(src, c)
            sheet.paste(im, (i % COLS * W + (W - im.width) // 2, i // COLS * H + (H - im.height) // 2))
        path = ROOT / f"drapeaux-{n // per + 1}.webp"
        sheet.save(path, quality=82, method=6)
        print(path.name, path.stat().st_size // 1024, "Ko")
    print(len(codes), "drapeaux")


if __name__ == "__main__":
    main()
