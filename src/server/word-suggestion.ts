import index from "../../data/fuse/index.json";
import words from "../../data/fuse/words.json";
import { WordSuggester } from "@/application/word-suggester";
import configuration from "@/configuration.json";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service";

export const initializeWordSuggester = (): WordSuggester =>
  new WordSuggester(
    new FuseWordSuggestionService(words, index),
    configuration.wordSuggestion.limit
  );
