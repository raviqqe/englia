import Fuse from "fuse.js";

export class FuseWordSuggester {
  private readonly fuse: Fuse<string>;

  constructor(words: string[], index: Fuse.FuseIndex<string>) {
    this.fuse = new Fuse(words, {}, index);
  }

  public async suggest(text: string): Promise<string[]> {
    return this.fuse.search(text).map(({ item }) => item);
  }

  public createIndex(words: string[]): Fuse.FuseIndex<string> {
    return Fuse.createIndex({}, words);
  }
}
