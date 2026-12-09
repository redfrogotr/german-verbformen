import { describe, expect, it } from "vitest";

import { filterVerbs, searchVerbs } from "./search";
import { getPerfekt } from "./perfekt";
import { verbs } from "@/data/verbs";

describe("searchVerbs", () => {
  it("finds angeln by its English meaning", () => {
    const angeln = searchVerbs(verbs, "to fish").find((verb) => verb.infinitive === "angeln");
    expect(angeln?.meaning).toContain("to fish");
  });

  it("finds a verb by its infinitive", () => {
    expect(searchVerbs(verbs, "machen")[0]?.infinitive).toBe("machen");
  });

  it("finds a verb by a conjugated present-tense form", () => {
    expect(searchVerbs(verbs, "fährst")[0]?.infinitive).toBe("fahren");
  });

  it("finds a verb without requiring German diacritics", () => {
    expect(searchVerbs(verbs, "mochtest")[0]?.infinitive).toBe("möchten");
  });

  it("finds a verb by its English meaning", () => {
    expect(searchVerbs(verbs, "to know")[0]?.infinitive).toBe("wissen");
  });

  it("returns all verbs for an empty query", () => {
    expect(searchVerbs(verbs, "  ")).toHaveLength(verbs.length);
  });
});

it("supplies an English meaning for every verb", () => {
  expect(verbs.filter((verb) => !verb.meaning?.trim()).map((verb) => verb.infinitive)).toEqual([]);
});

describe("filterVerbs", () => {
  it("combines the text query and selected CEFR levels", () => {
    const results = filterVerbs(verbs, "sch", ["B1"]);

    expect(results.every((verb) => verb.level === "B1")).toBe(true);
    expect(results.map((verb) => verb.infinitive)).toEqual(expect.arrayContaining([
      "schreiben",
      "entscheiden",
      "beschreiben",
    ]));
  });

  it("returns no verbs when no levels are selected", () => {
    expect(filterVerbs(verbs, "", [])).toEqual([]);
  });
});

it("includes at least 1,200 distinct entries with six present-tense forms", () => {
  expect(verbs.length).toBeGreaterThanOrEqual(1200);
  expect(new Set(verbs.map((verb) => verb.infinitive)).size).toBe(verbs.length);
  expect(verbs.every(({ forms }) => forms.length === 6 && forms.every(Boolean))).toBe(true);
});

it.each([
  ["sitzen", ["sitze", "sitzt", "sitzt", "sitzen", "sitzt", "sitzen"], "hat gesessen"],
  ["tun", ["tue", "tust", "tut", "tun", "tut", "tun"], "hat getan"],
  ["stattfinden", ["finde statt", "findest statt", "findet statt", "finden statt", "findet statt", "finden statt"], "hat stattgefunden"],
] as const)("shows correct Präsens and Perfekt for %s", (lemma, forms, perfect) => {
  const verb = filterVerbs(verbs, lemma, ["A1", "A2"])[0];
  expect(verb?.infinitive).toBe(lemma);
  expect(verb.forms).toEqual(forms);
  expect(getPerfekt(verb)[0].forms[2]).toBe(perfect);
});

it("prioritizes the exact non-reflexive entry when both entries exist", () => {
  expect(searchVerbs(verbs, "vorstellen")[0]?.infinitive).toBe("vorstellen");
  expect(searchVerbs(verbs, "sich vorstellen")[0]?.infinitive).toBe("sich vorstellen");
});

it("includes six valid Perfekt forms for every verb or its documented equivalent", () => {
  for (const verb of verbs) {
    for (const { participle, forms } of getPerfekt(verb)) {
      expect(participle, verb.infinitive).toMatch(/^[a-zäöüß]+$/);
      expect(forms).toHaveLength(6);
      expect(forms.every((form) => form.endsWith(` ${participle}`))).toBe(true);
    }
  }
});

it("finds Perfekt with sein and keeps alternative auxiliaries", () => {
  const fahren = searchVerbs(verbs, "bist gefahren")[0];
  expect(fahren?.infinitive).toBe("fahren");
  expect(getPerfekt(fahren).map(({ forms }) => forms[1])).toEqual(["bist gefahren", "hast gefahren"]);
});

it("finds a reflexive Perfekt form with the correct pronoun", () => {
  expect(searchVerbs(verbs, "hast dich erinnert")[0]?.infinitive).toBe("sich erinnern");
  expect(searchVerbs(verbs, "hast dich ausgeruht")[0]?.infinitive).toBe("sich ausruhen");
  expect(searchVerbs(verbs, "ausruhen")[0]?.forms[1]).toBe("ruhst dich aus");
});

it("finds the split present-tense form of an imported verb", () => {
  const match = searchVerbs(verbs, "liest vor")[0];
  expect(match?.infinitive).toBe("vorlesen");
  expect(match?.forms).toEqual(["lese vor", "liest vor", "liest vor", "lesen vor", "lest vor", "lesen vor"]);
});
