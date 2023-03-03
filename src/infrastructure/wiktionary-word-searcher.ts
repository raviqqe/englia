import * as wiktionary from "./wiktionary/index";
import { type WiktionaryPageFetcher } from "./wiktionary-page-fetcher";
import { type IWordSearcher } from "./word-searcher";
import { type IWordDefinition } from "@/domain/index";

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parse(page) : null;
  }
}
