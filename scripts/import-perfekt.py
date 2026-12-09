"""Build the Perfekt data from the Wiktionary-derived verbs.csv documented in README.md."""

import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "src/data"

# Supply missing entries and disambiguate common readings of verbs with
# multiple auxiliaries or stress patterns.
OVERRIDES = {
    "sein": "sein gewesen", "anschießen": "haben angeschossen",
    "ansetzen": "haben angesetzt", "auslöschen": "haben ausgelöscht",
    "ausprobieren": "haben ausprobiert", "dunkeln": "haben gedunkelt",
    "feststehen": "haben festgestanden", "hierbleiben": "sein hiergeblieben",
    "hinfahren": "sein hingefahren", "hinkriegen": "haben hingekriegt",
    "hintergehen": "haben hintergangen", "höhlen": "haben gehöhlt",
    "kaputtgehen": "sein kaputtgegangen", "lampen": "haben gelampt",
    "losfahren": "sein losgefahren", "loswerden": "sein losgeworden",
    "minen": "haben gemint", "rangehen": "sein rangegangen",
    "rausfinden": "haben rausgefunden", "rausholen": "haben rausgeholt",
    "rauskommen": "sein rausgekommen", "rauskriegen": "haben rausgekriegt",
    "rauswerfen": "haben rausgeworfen", "reingehen": "sein reingegangen",
    "reinkommen": "sein reingekommen", "reinlegen": "haben reingelegt",
    "rumlaufen": "sein rumgelaufen", "schweren": "haben geschwert",
    "sichergehen": "sein sichergegangen", "umtauschen": "haben umgetauscht",
    "verdammen": "haben verdammt", "vergnügen": "haben vergnügt",
    "verheiraten": "haben verheiratet", "verschonen": "haben verschont",
    "verwickeln": "haben verwickelt", "verängstigen": "haben verängstigt",
    "vorbeikommen": "sein vorbeigekommen", "weitergehen": "sein weitergegangen",
    "wiederkommen": "sein wiedergekommen", "zurückbringen": "haben zurückgebracht",
    "zurückholen": "haben zurückgeholt", "zuschauen": "haben zugeschaut",
    "zustoßen": "sein zugestoßen", "umgehen": "sein umgegangen",
    "sich bewerben": "haben beworben", "sich erkundigen": "haben erkundigt",
    "sich verlaufen": "haben verlaufen",
    "erschrecken": "sein erschrocken;haben erschreckt",
    "fahren": "sein gefahren;haben gefahren", "abfahren": "sein abgefahren;haben abgefahren",
    "fliegen": "sein geflogen;haben geflogen", "schwimmen": "sein geschwommen;haben geschwommen",
    "ziehen": "sein gezogen;haben gezogen", "brechen": "haben gebrochen;sein gebrochen",
    "frieren": "haben gefroren;sein gefroren", "treten": "haben getreten;sein getreten",
    "starten": "sein gestartet;haben gestartet", "passieren": "sein passiert;haben passiert",
}


def main(source):
    with open(source, encoding="utf-8", newline="") as file:
        rows = {row["Infinitive"]: row for row in csv.DictReader(file)}
    imported = json.loads((DATA / "wordhoard-present.json").read_text())
    curated = re.findall(r'verb\("([^"]+)"', (DATA / "verbs.ts").read_text())
    lemmas = sorted(({entry[0] for entry in imported} | set(curated)) - {"möchten"})
    perfect = {}
    for lemma in lemmas:
        if lemma in OVERRIDES:
            perfect[lemma] = OVERRIDES[lemma]
            continue
        row = rows.get(lemma.removeprefix("sich "), {})
        auxiliary = re.match(r"haben|sein", row.get("Hilfsverb", ""))
        participle = row.get("Partizip II", "").strip()
        if not auxiliary or not re.fullmatch(r"[a-zäöüß]+", participle):
            raise ValueError(f"Missing reliable Perfekt for {lemma}")
        perfect[lemma] = f"{auxiliary[0]} {participle}"
    (DATA / "perfekt.json").write_text(
        json.dumps(perfect, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Extracted Perfekt forms for {len(perfect)} verbs")


if __name__ == "__main__":
    main(sys.argv[1])
