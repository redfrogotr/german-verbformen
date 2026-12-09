import type { Level, Verb } from "@/data/verbs";
import { getPerfekt } from "./perfekt";

function normalize(value: string) {
  return value
    .trim()
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("ß", "ss");
}

function scoreVerb(verb: Verb, query: string) {
  const infinitive = normalize(verb.infinitive);
  const forms = verb.forms.map(normalize);
  const meaning = normalize(verb.meaning);

  if (infinitive === query) return 0;
  if (infinitive === `sich ${query}`) return 0.5;
  if (forms.includes(query)) return 1;
  if (verb.infinitive !== "möchten" && getPerfekt(verb).some(({ participle, forms }) =>
    normalize(participle) === query || forms.some((form) => normalize(form) === query),
  )) return 1;
  if (infinitive.startsWith(query)) return 2;
  if (forms.some((form) => form.startsWith(query))) return 3;
  if (infinitive.includes(query)) return 4;
  if (forms.some((form) => form.includes(query))) return 5;
  if (meaning.includes(query)) return 6;
  return Number.POSITIVE_INFINITY;
}

export function searchVerbs(verbs: Verb[], rawQuery: string) {
  const query = normalize(rawQuery);
  if (!query) return verbs;

  return verbs
    .map((verb, index) => ({ verb, index, score: scoreVerb(verb, query) }))
    .filter(({ score }) => Number.isFinite(score))
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .map(({ verb }) => verb);
}

export function filterVerbs(verbs: Verb[], query: string, levels: Level[]) {
  if (levels.length === 0) return [];
  return searchVerbs(verbs, query).filter((verb) => levels.includes(verb.level));
}
