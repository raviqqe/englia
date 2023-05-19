import { listWordVariants, normalizeText } from "@/domain";
import { type DictionaryService } from "@/infrastructure";

export class WordVariantLister {
  constructor(private readonly dictionaryService: DictionaryService) {}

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
