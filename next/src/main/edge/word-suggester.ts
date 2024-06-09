import { wordSuggestionService } from "./word-suggestion-service.js";
import { WordSuggester } from "@/application/word-suggester.js";
import configuration from "@/configuration.json";

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit.wordCount,
);
