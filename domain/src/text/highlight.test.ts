import { expect, it } from "vitest";
import { highlightWords } from "./highlight.js";

it("highlights no word", () => {
  expect(highlightWords("foo", [])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "foo",
    },
  ]);
});

it("highlights a word", () => {
  expect(highlightWords("foo", ["foo"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo",
    },
  ]);
});

it("highlights a capitalized word", () => {
  expect(highlightWords("foo", ["FOO"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo",
    },
  ]);
});

it("highlights a capitalized word in text", () => {
  expect(highlightWords("FOO", ["foo"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "FOO",
    },
  ]);
});

it("highlights a non-link", () => {
  expect(highlightWords(",", [])).toEqual([
    {
      highlighted: false,
      isWord: false,
      value: ",",
    },
  ]);
});

it("highlights a link and a non-link", () => {
  expect(highlightWords("infinity,", [])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "infinity",
    },
    {
      highlighted: false,
      isWord: false,
      value: ",",
    },
  ]);
});

it("does not highlight words", () => {
  expect(highlightWords("infinity dictionary", [])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "infinity",
    },
    {
      highlighted: false,
      isWord: false,
      value: " ",
    },
    {
      highlighted: false,
      isWord: true,
      value: "dictionary",
    },
  ]);
});

it("highlights a phrase", () => {
  expect(highlightWords("foo bar", ["foo bar"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo bar",
    },
  ]);
});

it("highlights a phrase in sentence", () => {
  expect(highlightWords("apple foo bar pen", ["foo bar"])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "apple",
    },
    {
      highlighted: false,
      isWord: false,
      value: " ",
    },
    {
      highlighted: true,
      isWord: true,
      value: "foo bar",
    },
    {
      highlighted: false,
      isWord: false,
      value: " ",
    },
    {
      highlighted: false,
      isWord: true,
      value: "pen",
    },
  ]);
});

it("highlights two phrases", () => {
  expect(highlightWords("foo bar baz blah", ["foo bar", "baz blah"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo bar",
    },
    {
      highlighted: false,
      isWord: false,
      value: " ",
    },
    {
      highlighted: true,
      isWord: true,
      value: "baz blah",
    },
  ]);
});

it("highlights a phrase with no space", () => {
  expect(highlightWords("FooBar", ["foo bar"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "FooBar",
    },
  ]);
});

it("highlights a phrase with a dash", () => {
  expect(highlightWords("foo-bar", ["foo bar"])).toEqual([
    {
      highlighted: true,
      isWord: true,
      value: "foo-bar",
    },
  ]);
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

it("does not highlight a variant", () => {
  expect(highlightWords("apples", ["apple"])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "apples",
    },
  ]);
});

it("does not highlight a word matching a regular expression", () => {
  expect(highlightWords("foo", ["fo."])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "foo",
    },
  ]);
});

it("does not highlight a word for an invalid regular expression", () => {
  expect(highlightWords("foo", ["foo("])).toEqual([
    {
      highlighted: false,
      isWord: true,
      value: "foo",
    },
  ]);
});
