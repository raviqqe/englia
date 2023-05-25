import { capitalizeText } from "@raviqqe/hidash/string.js";
import { type DictionaryService } from "./dictionary-service.js";
import * as wiktionary from "./wiktionary.js";
import { type WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import { type WordDefinition } from "@/domain.js";

export class WiktionaryDictionaryService implements DictionaryService {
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
