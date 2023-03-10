import { it, expect } from "vitest";
import { tokenize } from "./tokenization";

it("tokenizes a word", () => {
  expect(tokenize("hello")).toEqual(["hello"]);
});

it("tokenizes words", () => {
  expect(tokenize("hello world")).toEqual(["hello", " ", "world"]);
});

it("tokenizes a punctuation", () => {
  expect(tokenize(",")).toEqual([","]);
});
