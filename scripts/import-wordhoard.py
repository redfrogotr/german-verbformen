"""Extract German present indicative forms from a Wordhoard v0.1.0 CSV archive.

Usage: python3 scripts/import-wordhoard.py wordhoard-csv-v0.1.0.zip
"""

import csv
import io
import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile


# A small set of common readings where the source has ambiguous prefix evidence.
PREFIX_OVERRIDES = {"wiederholen": "", "zunehmen": "zu", "kaputtgehen": "kaputt"}


def present_forms(lemma, raw_forms):
    features = {}
    for form_feature in raw_forms.split(";"):
        form, _, feature = form_feature.rpartition(":")
        features.setdefault(feature, []).append(form)

    ich = next(iter(features.get("pres.1sg", [])), "")
    du = next(iter(features.get("pres.2sg", [])), "")
    wir = next(iter(features.get("pres.1pl", [])), "")
    if not ich or not du or wir != lemma:
        return None

    er = next(iter(features.get("pres.3sg", [])), "")
    ihr = next(iter(features.get("pres.2pl", [])), "")
    stem = lemma[:-1] if lemma.endswith(("eln", "ern")) else lemma[:-2]

    if not er and du.endswith("t"):
        if du.endswith("st") and stem.endswith(("s", "ß", "z", "x")):
            er = du
        elif du.endswith("st"):
            er = du[:-2] if du[:-2].endswith("t") else du[:-2] + "t"
        else:
            er = du
    if not ihr:
        # Without an explicit ihr form, use the regular plural ending only
        # when the singular agrees with one of those endings.
        ihr = next((form for form in (stem + "t", stem + "et") if form == er), "")
    if not er or not ihr:
        return None

    # Detect separability using explicit zu-infinitives and participles.
    prefixes = {
        lemma[:index]
        for form in features.get("surface", [])
        for index in range(1, len(lemma))
        if form == lemma[:index] + "zu" + lemma[index:]
    }
    if not prefixes:
        prefixes = {
            form[:match.start()]
            for form in features.get("part.perf", [])
            for match in re.finditer("ge", form)
            if match.start() and lemma.startswith(form[:match.start()])
            and len(lemma) - match.start() >= 4
            and form[match.end():match.end() + 2] == lemma[match.start():match.start() + 2]
        }
    prefix = PREFIX_OVERRIDES.get(lemma, next(iter(prefixes)) if len(prefixes) == 1 else "")
    forms = [ich, du, er, wir, ihr, wir]
    if not all(re.fullmatch(r"[a-zäöüß]+", form) for form in forms):
        return None
    if prefix and all(form.startswith(prefix) for form in forms):
        return [f"{form[len(prefix):]} {prefix}" for form in forms]
    return forms


def main(archive):
    entries = {}
    with ZipFile(archive) as source, source.open("wordhoard-de.csv") as data:
        for row in csv.DictReader(io.TextIOWrapper(data, encoding="utf-8")):
            lemma, level = row["lemma"], row["cefr_estimate"]
            if row["pos"] != "VERB" or level not in {"A1", "A2", "B1"}:
                continue
            if not re.fullmatch(r"[a-zäöüß]+(?:en|eln|ern)", lemma):
                continue
            forms = present_forms(lemma, row["forms"])
            if forms:
                entries.setdefault(lemma, [lemma, level, *forms])

    output = Path(__file__).resolve().parents[1] / "src/data/wordhoard-present.json"
    rows = (json.dumps(row, ensure_ascii=False) for row in entries.values())
    output.write_text("[\n  " + ",\n  ".join(rows) + "\n]\n", encoding="utf-8")
    print(f"Extracted {len(entries)} entries")


if __name__ == "__main__":
    main(sys.argv[1])
