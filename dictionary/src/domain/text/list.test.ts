import { expect, it } from "vitest";
import { parseList } from "./list.js";

it("parses a list", () => {
  expect(parseList("- foo\n")).toEqual(["foo"]);
});

it("parses a list without a leading space", () => {
  expect(parseList("-foo\n")).toEqual(["foo"]);
});

it("parses a list without a leading dash", () => {
  expect(parseList("foo\n")).toEqual(["foo"]);
});

it("parses a list with many lines without a leading dash", () => {
  expect(parseList("foo\nbar\n")).toEqual(["foo", "bar"]);
});

it("parses a list with a space", () => {
  expect(parseList("- foo bar\n")).toEqual(["foo bar"]);
});

it("parses a list without a newline", () => {
  expect(parseList("- foo")).toEqual(["foo"]);
});

it("parses a list with multiple items", () => {
  expect(
    parseList(`
      - foo
      - bar
    `),
  ).toEqual(["foo", "bar"]);
});

it("parses a list with multiple items separated by double newlines", () => {
  expect(
    parseList(`
      - foo


      - bar
    `),
  ).toEqual(["foo", "bar"]);
});
