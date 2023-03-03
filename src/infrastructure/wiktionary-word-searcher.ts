import * as wiktionary from "./wiktionary/index.js";
import { type WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import { type IWordSearcher } from "./word-searcher.js";
import { type IWordDefinition } from "@/domain/index.js";

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parse(page) : null;
  }
}
