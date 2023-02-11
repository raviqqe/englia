import { wordSuggestionService } from "@/infrastructure/test";
import { it, expect } from "vitest";
import { WordSuggester } from "./word-suggester";

it("normalizes input", async () => {
  await new WordSuggester(wordSuggestionService).suggest("foo  bar");

  expect(wordSuggestionService.suggest).toHaveBeenCalledWith("foo bar");
});
