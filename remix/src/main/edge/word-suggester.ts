import { WordSuggester } from "@dictionary/application/application";
import * as configuration from "@dictionary/application/configuration";
import { wordSuggestionService } from "./word-suggestion-service.js";

export const wordSuggester = new WordSuggester(
  wordSuggestionService,
  configuration.wordSuggestion.limit.wordCount,
);
