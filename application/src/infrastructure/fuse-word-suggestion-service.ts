import Fuse, { type FuseIndexRecords } from "fuse.js";
import type { WordSuggestionService } from "./word-suggestion-service.js";

const options = { keys: [] };

interface FuseIndex {
  readonly keys: readonly string[];
  readonly records: FuseIndexRecords;
}

export class FuseWordSuggestionService implements WordSuggestionService {
  private readonly fuse: Fuse<string>;

  constructor(words: string[], index: FuseIndex) {
    this.fuse = new Fuse(words, options, Fuse.parseIndex(index));
  }

  public static createIndex(words: string[]): FuseIndex {
    return Fuse.createIndex(options.keys, words).toJSON();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async suggest(text: string): Promise<string[]> {
    return this.fuse.search(text).map(({ item }) => item);
  }
}
