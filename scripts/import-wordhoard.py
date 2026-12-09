"""Extract German present indicative forms from a Wordhoard v0.1.0 CSV archive.

Usage: python3 scripts/import-wordhoard.py wordhoard-csv-v0.1.0.zip kaikki-german-verbs.jsonl
"""

import csv
import io
import json
import re
import sys
from pathlib import Path
from zipfile import ZipFile


# A small set of common readings where the source has ambiguous prefix evidence.
PREFIX_OVERRIDES = {
    "wiederholen": "", "überlegen": "", "durchschauen": "",
    "zunehmen": "zu", "kaputtgehen": "kaputt", "stattfinden": "statt",
}

# Frequency-derived levels can mistake rare senses or specialist terms for basic verbs.
FALLBACK_EXCLUSIONS = {"amtshandeln", "berühmen", "blaken", "heuen"}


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


def wiktionary_forms(source, needed):
    results = {}
    with open(source, encoding="utf-8") as file:
        for line in file:
            entry = json.loads(line)
            lemma = entry.get("word")
            if lemma not in needed or lemma in results or entry.get("pos") != "verb":
                continue
            if not any(
                sense.get("glosses") and not sense.get("form_of") and not sense.get("alt_of")
                and not (set(sense.get("tags", [])) & {"archaic", "obsolete", "nonstandard"})
                for sense in entry.get("senses", [])
            ):
                continue
            forms = {}
            for item in entry.get("forms", []):
                tags = frozenset(item.get("tags", []))
                if {"present", "indicative"} <= tags and re.fullmatch(r"[a-zäöüß]+(?: [a-zäöüß]+)?", item["form"]):
                    forms.setdefault(tags, item["form"])
            ordered = [
                forms.get(frozenset(("present", "indicative", number, person)))
                for number in ("singular", "plural")
                for person in ("first-person", "second-person", "third-person")
            ]
            if all(ordered):
                results[lemma] = ordered
    return results


def main(archive, wiktionary):
    entries = {}
    missing = {}
    with ZipFile(archive) as source, source.open("wordhoard-de.csv") as data:
        for row in csv.DictReader(io.TextIOWrapper(data, encoding="utf-8")):
            lemma, level = row["lemma"], row["cefr_estimate"]
            if row["pos"] != "VERB" or level not in {"A1", "A2", "B1"}:
                continue
            if lemma != "tun" and not re.fullmatch(r"[a-zäöüß]+(?:en|eln|ern)", lemma):
                continue
            forms = present_forms(lemma, row["forms"])
            if forms:
                entries.setdefault(lemma, [lemma, level, *forms])
            else:
                missing.setdefault(lemma, level)

    fallback = missing.keys() - entries.keys() - FALLBACK_EXCLUSIONS
    for lemma, forms in wiktionary_forms(wiktionary, fallback).items():
        entries[lemma] = [lemma, missing[lemma], *forms]

    output = Path(__file__).resolve().parents[1] / "src/data/wordhoard-present.json"
    rows = (json.dumps(row, ensure_ascii=False) for row in entries.values())
    output.write_text("[\n  " + ",\n  ".join(rows) + "\n]\n", encoding="utf-8")
    print(f"Extracted {len(entries)} entries")


if __name__ == "__main__":
    main(*sys.argv[1:])
