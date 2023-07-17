import { it, describe, expect } from "vitest";
import { normalizeSynonymSimilarities, areSynonymsValid } from "./synonym.js";

describe(normalizeSynonymSimilarities.name, () => {
  it("normalizes nothing", () => {
    expect(normalizeSynonymSimilarities([])).toEqual([]);
  });

  it("normalizes a similarity", () => {
    expect(
      normalizeSynonymSimilarities([{ similarity: 0.5, word: "" }]),
    ).toEqual([{ similarity: 0, word: "" }]);
  });

  it("normalizes similarities", () => {
    expect(
      normalizeSynonymSimilarities([
        { similarity: 2, word: "foo" },
        { similarity: 1, word: "bar" },
        { similarity: 0, word: "baz" },
      ]),
    ).toEqual([
      { similarity: 1, word: "foo" },
      { similarity: 0.5, word: "bar" },
      { similarity: 0, word: "baz" },
    ]);
  });
});

describe(areSynonymsValid.name, () => {
  it("validates nothing", () => {
    expect(areSynonymsValid("foo", [])).toBe(true);
  });

  it("validates a synonym", () => {
    expect(areSynonymsValid("foo", [{ similarity: 0.5, word: "bar" }])).toBe(
      true,
    );
  });

  it("validates synonyms", () => {
    expect(
      areSynonymsValid("foo", [
        { similarity: 0.5, word: "bar" },
        { similarity: 0.5, word: "baz" },
      ]),
    ).toBe(true);
  });

  it("validates a synonym for a capitalized word", () => {
    expect(areSynonymsValid("Foo", [{ similarity: 0.5, word: "Bar" }])).toBe(
      true,
    );
  });

  it("validates a capitalized synonym", () => {
    expect(areSynonymsValid("foo", [{ similarity: 0.5, word: "Bar" }])).toBe(
      false,
    );
  });

  it("validates a synonym for the same word", () => {
    expect(areSynonymsValid("foo", [{ similarity: 0.5, word: "foo" }])).toBe(
      false,
    );
  });

  it("validates duplicate synonyms", () => {
    expect(
      areSynonymsValid("foo", [
        { similarity: 0.5, word: "bar" },
        { similarity: 0.5, word: "bar" },
      ]),
    ).toBe(false);
  });
});
