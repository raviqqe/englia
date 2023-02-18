import { normalizeText } from "@/domain";
import got from "got";

// TODO Use a bigger corpus.
const wordsUrl = "https://github.com/dolph/dictionary/raw/master/popular.txt";

export class PopularWordFetcher {
  public async fetch(): Promise<string[]> {
    const response = await got.get(wordsUrl);

    return response.body.split("\n").map(normalizeText).filter(Boolean);
  }
}
