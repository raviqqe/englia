import * as wiktionary from "./wiktionary";
import { IWordSearcher } from "./word-searcher";
import { IWordDefinition } from "@/domain";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher";

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parse(page) : null;
  }
}
