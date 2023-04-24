import defaultFuse from "fuse.js";
import { type WordSuggester } from "./word-suggester.js";
import { defaultImport } from "default-import";

const Fuse = defaultImport(defaultFuse);

const options = { keys: [] };

interface FuseIndex {
  keys: readonly string[];
  records: unknown;
}

export class FuseWordSuggester implements WordSuggester {
  private readonly fuse: defaultFuse.default<string>;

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
