"""Extract concise English glosses from Kaikki's German verb JSONL export."""

import json
import re
import sys
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "src/data"
OVERRIDES = {
    "angeln": "to fish, to go fishing",
    "austragen": "to deliver; to settle a dispute; to remove from a list",
    "ausruhen": "to rest, to take a break",
    "bedanken": "to express thanks, to thank someone",
    "beeilen": "to hurry",
    "benehmen": "to behave",
    "durchschauen": "to see through something or someone",
    "erholen": "to recover, to get some rest",
    "gnaden": "to have mercy (archaic)",
    "kranken": "to suffer from, to be hindered by",
    "rangehen": "to approach; to get started; to answer the phone (colloquial)",
    "rausfinden": "to find out (colloquial)",
    "rausholen": "to take out, to get out (colloquial)",
    "rauswerfen": "to throw out, to kick out (colloquial)",
    "reinlegen": "to put inside; to trick someone (colloquial)",
    "schaffen": "to manage, to accomplish; to create",
    "schämen": "to be ashamed",
    "schweren": "to be or make difficult (obsolete)",
    "sitzen": "to sit, to be seated",
    "streifen": "to brush against, to graze; to roam",
    "tun": "to do, to perform an action",
    "überlegen": "to think about, to consider",
    "verlaufen": "to proceed, to go (of an event); to run (of a route or boundary)",
    "verlieben": "to fall in love",
    "weigern": "to refuse",
    "weitermachen": "to carry on, to keep going",
    "wiederholen": "to repeat, to say or do again",
}


def glosses(entry):
    for sense in entry.get("senses", []):
        if any(sense.get(field) for field in ("form_of", "alt_of")):
            continue
        tags = set(sense.get("tags", []))
        if tags & {"form-of", "alternative", "obsolete", "archaic", "nonstandard"}:
            continue
        for gloss in sense.get("glosses", []):
            gloss = " ".join(gloss.split()).rstrip(".,;")
            if gloss.startswith("to ") and len(gloss) <= 125:
                yield gloss


def main(source):
    rows = json.loads((DATA / "wordhoard-present.json").read_text())
    curated = set(re.findall(r'verb\("([^"]+)"', (DATA / "verbs.ts").read_text()))
    targets = {row[0]: row[4] for row in rows if row[0] not in curated}
    matches = {}

    with open(source, encoding="utf-8") as file:
        for line in file:
            entry = json.loads(line)
            lemma = entry.get("word")
            if entry.get("pos") != "verb" or lemma not in targets:
                continue
            third_person = {
                form["form"]
                for form in entry.get("forms", [])
                if {"present", "singular", "third-person"} <= set(form.get("tags", []))
            }
            expected = targets[lemma]
            compatible = not third_person or expected in third_person
            for gloss in glosses(entry):
                matches.setdefault(lemma, []).append((not compatible, gloss))

    meanings = {}
    for lemma in sorted(targets):
        if lemma in OVERRIDES:
            meanings[lemma] = OVERRIDES[lemma]
            continue
        candidates = matches.get(lemma, [])
        if not candidates:
            continue
        best_rank = min(rank for rank, _ in candidates)
        choices = list(dict.fromkeys(gloss for rank, gloss in candidates if rank == best_rank))
        meanings[lemma] = "; ".join(choices[:2])

    missing = targets.keys() - meanings.keys()
    if missing:
        raise ValueError(f"Missing English meanings for: {', '.join(sorted(missing))}")

    (DATA / "english-meanings.json").write_text(
        json.dumps(meanings, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Translated {len(meanings)} of {len(targets)} imported verbs")


if __name__ == "__main__":
    main(sys.argv[1])
