import Fuse from "fuse.js";
import { IWordSuggestionService } from "./word-suggestion-service";

const options = { keys: [] };

interface IFuseIndex {
  keys: readonly string[];
  records: unknown;
}

export class FuseWordSuggestionService implements IWordSuggestionService {
  private readonly fuse: Fuse<string>;

  constructor(words: string[], index: IFuseIndex) {
    this.fuse = new Fuse(words, options, Fuse.parseIndex(index));
  }

  public static createIndex(words: string[]): IFuseIndex {
    return Fuse.createIndex(options.keys, words).toJSON();
  }

  // eslint-disable-next-line @typescript-eslint/require-await
  public async suggest(text: string): Promise<string[]> {
    return this.fuse.search(text).map(({ item }) => item);
  }
}
