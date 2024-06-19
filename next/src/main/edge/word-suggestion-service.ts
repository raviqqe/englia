import { FuseWordSuggestionService } from "@dictionary/application/infrastructure";
import { type WordSuggestionService } from "@dictionary/application/infrastructure";
import index from "@/../data/index.json" with { type: "json" };
import words from "@/../data/words.json" with { type: "json" };

export const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);
