import { capitalizeText } from "@raviqqe/hidash/dist/string";
import * as wiktionary from "./wiktionary";
import { type WiktionaryPageFetcher } from "./wiktionary-page-fetcher";
import { type WordSearcher } from "./word-searcher";
import { type WordDefinition } from "@/domain";

export class WiktionaryWordSearcher implements WordSearcher {
  constructor(private readonly wiktionaryPageFetcher: WiktionaryPageFetcher) {}

  public async search(word: string): Promise<WordDefinition | null> {
    return (
      (await this.searchWord(word)) ??
      (await this.searchWord(word.toLowerCase())) ??
      this.searchWord(capitalizeText(word.toLowerCase()))
    );
  }

  private async searchWord(word: string): Promise<WordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parseDefinition(page) : null;
  }
}
