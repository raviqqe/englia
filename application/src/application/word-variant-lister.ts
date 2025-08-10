import { listWordVariants, normalizeText } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class WordVariantLister {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async list(word: string): Promise<string[]> {
    word = normalizeText(word);

    if (!word) {
      return [];
    }

    const definition = await this.dictionaryService.search(word);

    if (!definition) {
      return [];
    }

    return listWordVariants(definition);
  }
}
