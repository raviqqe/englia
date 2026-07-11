import Fuse, { type FuseIndex } from "fuse.js";
import type { WordSuggestionService } from "./word-suggestion-service.js";

const options = { keys: [] };

type SerializedIndex = ReturnType<FuseIndex<string>["toJSON"]>;

export class FuseWordSuggestionService implements WordSuggestionService {
  readonly #fuse: Fuse<string>;

  constructor(words: string[], index: SerializedIndex) {
    this.#fuse = new Fuse(words, options, Fuse.parseIndex(index));
  }

  static createIndex(words: string[]): SerializedIndex {
    return Fuse.createIndex(options.keys, words).toJSON();
  }

  async suggest(text: string): Promise<string[]> {
    return this.#fuse.search(text).map(({ item }) => item);
  }
}
