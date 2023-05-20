import { normalizeSynonymSimilarities } from "./synonym";
import { it, describe, expect } from "vitest";

describe(normalizeSynonymSimilarities.name, () => {
  it("normalizes nothing", () => {
    expect(normalizeSynonymSimilarities([])).toEqual([]);
  });

  it("normalizes a similarity", () => {
    expect(
      normalizeSynonymSimilarities([{ word: "", similarity: 0.5 }])
    ).toEqual([{ word: "", similarity: 0 }]);
  });

  it("normalizes similarities", () => {
    expect(
      normalizeSynonymSimilarities([
        { word: "foo", similarity: 2 },
        { word: "bar", similarity: 1 },
        { word: "baz", similarity: 0 },
      ])
    ).toEqual([
      { word: "foo", similarity: 1 },
      { word: "bar", similarity: 0.5 },
      { word: "baz", similarity: 0 },
    ]);
  });
});
