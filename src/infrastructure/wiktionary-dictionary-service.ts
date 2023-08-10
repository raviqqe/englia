import { capitalizeText } from "@raviqqe/hidash/string";
import { type DictionaryService } from "./dictionary-service.js";
import { type ServerWiktionaryPageFetcher } from "./server-wiktionary-page-fetcher.js";
import * as wiktionary from "./wiktionary.js";
import { normalizeText, type WordDefinition } from "@/domain.js";

export class WiktionaryDictionaryService implements DictionaryService {
  constructor(private readonly serverWiktionaryPageFetcher: ServerWiktionaryPageFetcher) {}

  public async search(word: string): Promise<WordDefinition | null> {
    word = normalizeText(word);

    if (!word) {
      return null;
    }

    return (
      (await this.searchWord(word)) ??
      (await this.searchWord(word.toLowerCase())) ??
      this.searchWord(capitalizeText(word.toLowerCase()))
    );
  }

  private async searchWord(word: string): Promise<WordDefinition | null> {
    const page = await this.serverWiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parseDefinition(page) : null;
  }
}
