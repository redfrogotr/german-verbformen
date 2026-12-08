import { describe, expect, it } from "vitest";

import { filterVerbs, searchVerbs } from "./search";
import { verbs } from "@/data/verbs";

describe("searchVerbs", () => {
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

it("includes at least 1,000 distinct verbs with six present-tense forms", () => {
  expect(verbs.length).toBeGreaterThanOrEqual(1000);
  expect(new Set(verbs.map((verb) => verb.infinitive)).size).toBe(verbs.length);
  expect(verbs.every(({ forms }) => forms.length === 6 && forms.every(Boolean))).toBe(true);
});

it("finds the split present-tense form of an imported verb", () => {
  const match = searchVerbs(verbs, "liest vor")[0];
  expect(match?.infinitive).toBe("vorlesen");
  expect(match?.forms).toEqual(["lese vor", "liest vor", "liest vor", "lesen vor", "lest vor", "lesen vor"]);
});
