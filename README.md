# Wortwerk

A focused German present-tense dictionary built with Next.js. Search by infinitive,
conjugated form, or English meaning and filter the collection by CEFR level.

## Included

- 78 curated A1–B1 verbs
- All six present-tense personal forms
- Umlaut-tolerant search (`mochtest` finds `möchten`)
- CEFR, verb-type, and perfect-auxiliary metadata
- German examples with English translations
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

Entries live in `src/data/verbs.ts`. Each verb has an infinitive, English meaning,
CEFR level, perfect auxiliary, grammar tags, six present-tense forms, and one example.
