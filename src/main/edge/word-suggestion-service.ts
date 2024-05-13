import index from "@/../data/index.json" with { type: "json" };
import words from "@/../data/words.json" with { type: "json" };
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service.js";
import { type WordSuggestionService } from "@/infrastructure.js";

export const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);
