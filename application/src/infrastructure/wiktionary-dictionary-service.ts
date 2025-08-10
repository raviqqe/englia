import { normalizeText, type WordDefinition } from "@dictionary/domain";
import * as wiktionary from "@dictionary/wiktionary";
import type { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { capitalize } from "@raviqqe/loscore";
import type { DictionaryService } from "./dictionary-service.js";

export class WiktionaryDictionaryService implements DictionaryService {
  private readonly wiktionaryPageFetcher: WiktionaryPageFetcher;

  public constructor(wiktionaryPageFetcher: WiktionaryPageFetcher) {
    this.wiktionaryPageFetcher = wiktionaryPageFetcher;
  }

  public async search(word: string): Promise<WordDefinition | null> {
    word = normalizeText(word);

    if (!word) {
      return null;
    }

    return (
      (await this.searchWord(word)) ??
      (await this.searchWord(word.toLowerCase())) ??
      this.searchWord(capitalize(word.toLowerCase()))
    );
  }

  private async searchWord(word: string): Promise<WordDefinition | null> {
    const page = await this.wiktionaryPageFetcher.fetch(word);

    return page ? wiktionary.parseDefinition(page) : null;
  }
}
