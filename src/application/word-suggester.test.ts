import { it, expect } from "vitest";
import { WordSuggester } from "./word-suggester";
import { wordSuggestionService } from "@/infrastructure/test";

it("normalizes input", async () => {
  await new WordSuggester(wordSuggestionService, 0).suggest("foo  bar");

  expect(wordSuggestionService.suggest).toHaveBeenCalledWith("foo bar");
});

it("limits suggestions", async () => {
  wordSuggestionService.suggest.mockResolvedValue(["foo", "bar", "baz"]);

  expect(await new WordSuggester(wordSuggestionService, 2).suggest("")).toEqual(
    ["foo", "bar"]
  );
});
