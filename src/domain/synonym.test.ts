import { it, describe, expect } from "vitest";
import { normalizeSynonymProbabilities, areSynonymsValid } from "./synonym.js";

describe(normalizeSynonymProbabilities.name, () => {
  it("normalizes nothing", () => {
    expect(normalizeSynonymProbabilities([])).toEqual([]);
  });

  it("normalizes a probability", () => {
    expect(
      normalizeSynonymProbabilities([{ probability: 0.5, word: "" }]),
    ).toEqual([{ probability: 0, word: "" }]);
  });

  it("normalizes probabilities", () => {
    expect(
      normalizeSynonymProbabilities([
        { probability: 2, word: "foo" },
        { probability: 1, word: "bar" },
        { probability: 0, word: "baz" },
      ]),
    ).toEqual([
      { probability: 1, word: "foo" },
      { probability: 0.5, word: "bar" },
      { probability: 0, word: "baz" },
    ]);
  });
});

describe(areSynonymsValid.name, () => {
  it("validates nothing", () => {
    expect(areSynonymsValid("foo", [])).toBe(true);
  });

  it("validates a synonym", () => {
    expect(areSynonymsValid("foo", [{ probability: 0.5, word: "bar" }])).toBe(
      true,
    );
  });

  it("validates synonyms", () => {
    expect(
      areSynonymsValid("foo", [
        { probability: 0.5, word: "bar" },
        { probability: 0.5, word: "baz" },
      ]),
    ).toBe(true);
  });

  it("validates a synonym for a capitalized word", () => {
    expect(areSynonymsValid("Foo", [{ probability: 0.5, word: "Bar" }])).toBe(
      true,
    );
  });

  it("validates a capitalized synonym", () => {
    expect(areSynonymsValid("foo", [{ probability: 0.5, word: "Bar" }])).toBe(
      false,
    );
  });

  it("validates a synonym for the same word", () => {
    expect(areSynonymsValid("foo", [{ probability: 0.5, word: "foo" }])).toBe(
      false,
    );
  });

  it("validates duplicate synonyms", () => {
    expect(
      areSynonymsValid("foo", [
        { probability: 0.5, word: "bar" },
        { probability: 0.5, word: "bar" },
      ]),
    ).toBe(false);
  });
});
