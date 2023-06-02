import { it, describe, expect } from "vitest";
import { normalizeSynonymSimilarities, validateSynonyms } from "./synonym.js";

describe(normalizeSynonymSimilarities.name, () => {
  it("normalizes nothing", () => {
    expect(normalizeSynonymSimilarities([])).toEqual([]);
  });

  it("normalizes a similarity", () => {
    expect(
      normalizeSynonymSimilarities([{ similarity: 0.5, word: "" }])
    ).toEqual([{ similarity: 0, word: "" }]);
  });

  it("normalizes similarities", () => {
    expect(
      normalizeSynonymSimilarities([
        { similarity: 2, word: "foo" },
        { similarity: 1, word: "bar" },
        { similarity: 0, word: "baz" },
      ])
    ).toEqual([
      { similarity: 1, word: "foo" },
      { similarity: 0.5, word: "bar" },
      { similarity: 0, word: "baz" },
    ]);
  });
});

describe(validateSynonyms.name, () => {
  it("validates nothing", () => {
    expect(validateSynonyms("foo", [])).toBe(true);
  });

  it("validates a synonym", () => {
    expect(validateSynonyms("foo", [{ similarity: 0.5, word: "bar" }])).toBe(
      true
    );
  });

  it("validates a synonym for a capitalized word", () => {
    expect(validateSynonyms("Foo", [{ similarity: 0.5, word: "Bar" }])).toBe(
      true
    );
  });

  it("validates a capitalized synonym", () => {
    expect(validateSynonyms("foo", [{ similarity: 0.5, word: "Bar" }])).toBe(
      false
    );
  });
});
