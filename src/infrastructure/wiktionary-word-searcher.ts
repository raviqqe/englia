import { capitalizeText } from "@raviqqe/hidash";
import * as wiktionary from "./wiktionary";
import { type WiktionaryPageFetcher } from "./wiktionary-page-fetcher";
import { type IWordSearcher } from "./word-searcher";
import {  type IWordDefinition } from "@/domain";

export class WiktionaryWordSearcher implements IWordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<IWordDefinition | null> {
    const page =
      (await this.wiktionaryPageFetcher.fetch(word)) ??
      (await this.wiktionaryPageFetcher.fetch(word.toLowerCase())) ??
      (await this.wiktionaryPageFetcher.fetch(
        capitalizeText(word.toLowerCase())
      ));

    return page ? wiktionary.parseDefinition(page) : null;
  }
}
