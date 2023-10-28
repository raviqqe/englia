import index from "@/../data/index.json";
import words from "@/../data/words.json";
import { WordSuggestionService } from "@/infrastructure.js";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service.js";

export const wordSuggestionService: WordSuggestionService =
  new FuseWordSuggestionService(words, index);
