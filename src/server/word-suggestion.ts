import index from "../../data/fuse/index.json";
import words from "../../data/fuse/words.json";
import { WordSuggester } from "@/application/word-suggester.js";
import configuration from "@/configuration.json.js";
import { FuseWordSuggester } from "@/infrastructure/fuse-word-suggester.js";

export const initializeWordSuggester = (): WordSuggester =>
  new WordSuggester(
    new FuseWordSuggester(words, index),
    configuration.wordSuggestion.limit
  );
