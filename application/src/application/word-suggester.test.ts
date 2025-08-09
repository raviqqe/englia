import { expect, it } from "vitest";
import { wordSuggestionService } from "~/infrastructure/test.js";
import { WordSuggester } from "./word-suggester.js";

it("normalizes input", async () => {
  await new WordSuggester(wordSuggestionService, 0).suggest("foo  bar");

  expect(wordSuggestionService.suggest).toHaveBeenCalledWith("foo bar");
});

it("skips empty input", async () => {
  await new WordSuggester(wordSuggestionService, 0).suggest("");

  expect(wordSuggestionService.suggest).not.toHaveBeenCalled();
});

it("limits suggestions", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["foo", "bar", "baz"]);

  expect(
    await new WordSuggester(wordSuggestionService, 2).suggest("foo"),
  ).toEqual(["foo", "bar"]);
});
