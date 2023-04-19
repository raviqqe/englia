import { it, expect } from "vitest";
import { highlightWords } from "./highlight";

it("highlights a word", () => {
  expect(highlightWords("infinity", [])).toMatchSnapshot();
});

it("highlights a highlighted word", () => {
  expect(highlightWords("foo", ["foo"])).toMatchSnapshot();
});

it("highlights a highlighted capitalized word", () => {
  expect(highlightWords("foo", ["FOO"])).toMatchSnapshot();
});

it("highlights a highlighted capitalized word in text", () => {
  expect(highlightWords("FOO", ["foo"])).toMatchSnapshot();
});

it("highlights a hyphened phrase", () => {
  expect(highlightWords("foo-bar", ["foo-bar"])).toMatchSnapshot();
});

it("highlights a hyphened phrase", () => {
  expect(highlightWords("foo-bar", ["foo-bar"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo-bar",
    },
  ]);
});

it("highlights a spaced phrase", () => {
  expect(highlightWords("foo bar", ["foo-bar"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo bar",
    },
  ]);
});

it("highlights a non-link", () => {
  expect(highlightWords(",", [])).toMatchSnapshot();
});

it("highlights a link and a non-link", () => {
  expect(highlightWords("infinity,", [])).toMatchSnapshot();
});

it("highlights two words", () => {
  expect(highlightWords("infinity dictionary", [])).toMatchSnapshot();
});

it("highlights a highlighted phrase", () => {
  expect(highlightWords("foo bar", ["foo bar"])).toMatchSnapshot();
});

it("highlights a highlighted phrase in sentence", () => {
  expect(highlightWords("apple foo bar pen", ["foo bar"])).toMatchSnapshot();
});

it("highlights two highlighted phrases", () => {
  expect(
    highlightWords("foo bar baz blah", ["foo bar", "baz blah"])
  ).toMatchSnapshot();
});

it("highlights a highlighted phrase with no space", () => {
  expect(highlightWords("FooBar", ["foo bar"])).toMatchSnapshot();
});

it("highlights a highlighted phrase with a dash", () => {
  expect(highlightWords("foo-bar", ["foo bar"])).toMatchSnapshot();
});

it("highlights a variant not highlighted", () => {
  expect(highlightWords("apples", ["apple"])).toMatchSnapshot();
});
