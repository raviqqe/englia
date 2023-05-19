import { listWordVariants, normalizeText } from "@/domain";
import { type WordSearcher } from "@/infrastructure";

export class WordVariantLister {
  constructor(private readonly wordSearcher: WordSearcher) {}

  public async list(word: string): Promise<string[]> {
    word = normalizeText(word);

    if (!word) {
      return [];
    }

    const definition = await this.wordSearcher.search(word);

    if (!definition) {
      return [];
    }

    return listWordVariants(definition);
  }
}
