import { it, expect } from "vitest";
import { tokenize } from "./tokenization.js";

it("tokenizes a word", () => {
  expect(tokenize("hello")).toEqual([{ isWord: true, value: "hello" }]);
});

it("tokenizes words", () => {
  expect(tokenize("hello world")).toEqual([
    { isWord: true, value: "hello" },
    { isWord: false, value: " " },
    { isWord: true, value: "world" },
  ]);
});

it("tokenizes a punctuation", () => {
  expect(tokenize(",")).toEqual([{ isWord: false, value: "," }]);
});
