# Wortwerk

A German Präsens and Perfekt dictionary built with Next.js. Search by infinitive,
conjugated form, or English meaning and filter the collection by CEFR level.

## Included

- 1,205 German entries across estimated A1–B1 levels
- Six Präsens forms and a compact Perfekt line, with the past equivalent for `möchten`
- Umlaut-tolerant search (`mochtest` finds `möchten`)
- CEFR and Perfekt auxiliary metadata
- English meanings for every verb and translated examples for the original curated entries
- Responsive, keyboard-accessible interface

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm test
npm run lint
npm run build
```

## Deploy to Vercel

Import this repository in Vercel and keep the detected Next.js defaults. The app has
no environment variables, database, or external runtime dependencies.

## Add more verbs

Curated entries live in `src/data/verbs.ts`. The expanded catalog and Perfekt
data are checked in, so deployment requires no network data fetch.

## Data sources

The generated datasets are available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

- Präsens and CEFR estimates are adapted from [Wordhoard v0.1.0](https://github.com/natema/wordhoard/releases/tag/v0.1.0). The importer filters to German A1–B1 verbs, fills some predictable person forms, and formats separable prefixes. See the [upstream attribution notice](https://github.com/natema/wordhoard/blob/v0.1.0/NOTICE.md) for Wiktionary contributors, gambolputty/german-nouns, OpenSubtitles via FrequencyWords, and spaCy.
- For verbs missing a complete Präsens table in Wordhoard, the importer can use main-clause conjugations from [English Wiktionary contributors via Kaikki](https://kaikki.org/dictionary/German/pos-verb/).
- Perfekt auxiliaries and participles are adapted from [German Wiktionary contributors](https://de.wiktionary.org/) via [german-verbs-database](https://github.com/viorelsfetea/german-verbs-database/blob/master/output/verbs.csv). The importer normalizes the source and adds manually maintained forms and selected common alternatives.
- English meanings for imported verbs are adapted from [English Wiktionary contributors](https://en.wiktionary.org/) via [Kaikki's German verb export](https://kaikki.org/dictionary/German/pos-verb/). The importer selects short glosses and supplements the export with manual entries where needed.

Regenerate the datasets with the Wordhoard CSV archive, Wiktionary `verbs.csv`, and Kaikki German verb JSONL export:

```bash
python3 scripts/import-wordhoard.py wordhoard-csv-v0.1.0.zip kaikki.org-dictionary-German-by-pos-verb.jsonl
python3 scripts/import-perfekt.py verbs.csv
python3 scripts/import-english-meanings.py kaikki.org-dictionary-German-by-pos-verb.jsonl
```
