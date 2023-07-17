import { describe, expect, it } from "vitest";
import { removeAnnotations, removeCitationLinks } from "./normalization.js";

describe(removeAnnotations.name, () => {
  for (const [input, output] of [
    ["[1]", ""] as const,
    ["[12]", ""],
    ["[123]", ""],
    ["[12th c.]", ""],
    ["[1th–12th c.]", ""],
    ["[11th-12th c.]", ""],
    ["[12th century.]", ""],
    ["[since 12th c.]", ""],
    ["[since 12th century.]", ""],
    ["[foo 123 baz]", ""],
    ["[from foo]", ""],
    ["[see foo]", ""],
    ["foo [123] baz", "foo  baz"],
    ["foo [123]] baz", "foo ] baz"],
    ["[123]foo[456]", "foo"],
    ["(Can we add an example for this sense?)", ""],
  ]) {
    it(`removes annotations from ${JSON.stringify(input)}`, () => {
      expect(removeAnnotations(input)).toBe(output);
    });
  }

  for (const punctuation of [",", "."]) {
    it(`removes double ${punctuation}`, () => {
      expect(removeAnnotations(punctuation + " " + punctuation)).toBe(
        punctuation,
      );
    });
  }

  for (const sentence of [
    "[]",
    "[bar]",
    "[bar baz]",
    "[bar 12]",
    "[bar 12 3]",
    "foo [bar] baz",
  ]) {
    it(`does not remove any annotation from ${JSON.stringify(
      sentence,
    )}`, () => {
      expect(removeAnnotations(sentence)).toBe(sentence);
    });
  }
});

describe(removeCitationLinks.name, () => {
  for (const [input, output] of [
    ["", ""] as const,
    ["foo", "foo"],
    ["→foo", ""],
    ["→FOO", ""],
    ["→foo,", ""],
    [", →foo", ""],
    ["→foo;", ";"],
    [", →foo;", ";"],
    ["(→foo)", ""],
  ]) {
    it(`removes citation links from ${JSON.stringify(input)}`, () => {
      expect(removeCitationLinks(input)).toBe(output);
    });
  }
});
