import Fuse from "fuse.js";
import { IWordSuggestionService } from "./word-suggestion-service";

const options = { keys: [] };

export class FuseWordSuggestionService implements IWordSuggestionService {
  private readonly fuse: Fuse<string>;

  constructor(words: string[], index: object) {
    this.fuse = new Fuse(words, options, Fuse.parseIndex(index));
  }

  public async suggest(text: string): Promise<string[]> {
    return this.fuse.search(text).map(({ item }) => item);
  }

  public static createIndex(words: string[]): object {
    return Fuse.createIndex(options.keys, words).toJSON();
  }
}
