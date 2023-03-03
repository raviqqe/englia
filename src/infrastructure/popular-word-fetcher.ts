import { type ITextHttpClient } from "./http/index.js";
import { normalizeText } from "@/domain/index.js";

// TODO Use a bigger corpus.
const wordsUrl = "https://github.com/dolph/dictionary/raw/master/popular.txt";

export class PopularWordFetcher {
  constructor(private readonly client: ITextHttpClient) {}

  public async fetch(): Promise<string[]> {
    const body = await this.client.get(wordsUrl);

    return body.split("\n").map(normalizeText).filter(Boolean);
  }
}
