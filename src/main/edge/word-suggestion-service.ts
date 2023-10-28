import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service.js";
import { type WordSuggestionService } from "@/infrastructure.js";

export const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);
