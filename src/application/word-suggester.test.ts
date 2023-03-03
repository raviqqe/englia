import { it, expect } from "vitest";
import { WordSuggester } from "./word-suggester.js";
import { wordSuggester } from "@/infrastructure/test/index.js";

it("normalizes input", async () => {
  await new WordSuggester(wordSuggester, 0).suggest("foo  bar");

  expect(wordSuggester.suggest).toHaveBeenCalledWith("foo bar");
});

it("skips empty input", async () => {
  await new WordSuggester(wordSuggester, 0).suggest("");

  expect(wordSuggester.suggest).not.toHaveBeenCalled();
});

it("limits suggestions", async () => {
  wordSuggester.suggest.mockResolvedValue(["foo", "bar", "baz"]);

  expect(await new WordSuggester(wordSuggester, 2).suggest("foo")).toEqual([
    "foo",
    "bar",
  ]);
});
