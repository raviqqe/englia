import Fuse from "fuse.js";

export class FuseWordSuggester {
  private readonly fuse: Fuse<string>;

  constructor(words: string[]) {
    this.fuse = new Fuse(words);
  }

  public async suggest(text: string): Promise<string[]> {
    return this.fuse.search(text).map(({ item }) => item);
  }
}
