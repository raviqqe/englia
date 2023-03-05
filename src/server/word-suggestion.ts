import index from "../../data/index.json";
import words from "../../data/words.json";
import { WordSuggester } from "@/application/word-suggester";
import configuration from "@/configuration.json";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester";

export const initializeWordSuggester = (): WordSuggester =>
  new WordSuggester(
    new FuseWordSuggester(words, index),
    configuration.wordSuggestion.limit
  );
