import * as wiktionary from "./wiktionary/index.js";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import { IWordSearcher } from "./word-searcher.js";
import { IWordDefinition } from "@/domain/index.js";

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parse(page) : null;
  }
}
