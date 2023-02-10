import { expect, it } from "vitest";
import { removeAnnotations } from "./utilities";

for (const [input, output] of [
  ["[123]", ""] as const,
  ["[foo 123 baz]", ""],
  ["foo [123] baz", "foo  baz"],
  ["foo [123]] baz", "foo ] baz"],
  ["[123]foo[456]", "foo"],
]) {
  it(`removes annotations from ${JSON.stringify(input)}`, () => {
    expect(removeAnnotations(input)).toBe(output);
  });
}

for (const sentence of [
  "[bar]",
  "[bar baz]",
  "[bar 12]",
  "[bar 12 3]",
  "foo [bar] baz",
]) {
  it(`does not remove any annotation from ${JSON.stringify(sentence)}`, () => {
    expect(removeAnnotations(sentence)).toBe(sentence);
  });
}
