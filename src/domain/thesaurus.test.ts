import { it, describe, expect } from "vitest";
import {
  normalizeThesaurusWordProbabilities,
  areThesaurusWordsValid,
} from "./thesaurus.js";

describe(normalizeThesaurusWordProbabilities.name, () => {
  it("normalizes nothing", () => {
    expect(normalizeThesaurusWordProbabilities([])).toEqual([]);
  });

  it("normalizes a probability", () => {
    expect(
      normalizeThesaurusWordProbabilities([{ probability: 0.5, word: "" }]),
    ).toEqual([{ probability: 0, word: "" }]);
  });

  it("normalizes probabilities", () => {
    expect(
      normalizeThesaurusWordProbabilities([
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

describe(areThesaurusWordsValid.name, () => {
  it("validates nothing", () => {
    expect(areThesaurusWordsValid("foo", [])).toBe(true);
  });

  it("validates a synonym", () => {
    expect(
      areThesaurusWordsValid("foo", [{ probability: 0.5, word: "bar" }]),
    ).toBe(true);
  });

  it("validates synonyms", () => {
    expect(
      areThesaurusWordsValid("foo", [
        { probability: 0.5, word: "bar" },
        { probability: 0.5, word: "baz" },
      ]),
    ).toBe(true);
  });

  it("validates a synonym for a capitalized word", () => {
    expect(
      areThesaurusWordsValid("Foo", [{ probability: 0.5, word: "Bar" }]),
    ).toBe(true);
  });

  it("validates a capitalized synonym", () => {
    expect(
      areThesaurusWordsValid("foo", [{ probability: 0.5, word: "Bar" }]),
    ).toBe(false);
  });

  it("validates a synonym for the same word", () => {
    expect(
      areThesaurusWordsValid("foo", [{ probability: 0.5, word: "foo" }]),
    ).toBe(false);
  });

  it("validates duplicate synonyms", () => {
    expect(
      areThesaurusWordsValid("foo", [
        { probability: 0.5, word: "bar" },
        { probability: 0.5, word: "bar" },
      ]),
    ).toBe(false);
  });
});
