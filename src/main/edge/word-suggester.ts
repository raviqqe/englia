import { WordSuggester } from "@/application/word-suggester.js";
import configuration from "@/configuration.json";
import { wordSuggestionService } from "./word-suggestion-service.js";

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit,
);
