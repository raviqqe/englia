import { WordSuggester } from "@dictionary/application/application";
import { wordSuggestionService } from "./word-suggestion-service.js";
import configuration from "@dictionary/application/configuration";

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit.wordCount,
);
