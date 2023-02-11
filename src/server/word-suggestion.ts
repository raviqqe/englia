import index from "../../data/fuse/index.json";
import words from "../../data/fuse/words.json";
import { WordSuggester } from "@/application/word-suggester";
import { FuseWordSuggestionService } from "@/infrastructure/fuse-word-suggestion-service";
import configuration from "@/configuration.json";

export const initializeWordSuggester = (): WordSuggester =>
  new WordSuggester(
    new FuseWordSuggestionService(words, index),
    configuration.wordSuggestionLimit
  );
