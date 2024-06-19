import { WordSuggester } from "@dictionary/application/application";
import { wordSuggestionService } from "./word-suggestion-service.js";
import configuration from "@/configuration.json";

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit.wordCount,
);
