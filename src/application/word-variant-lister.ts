import { getWordVariants, normalizeText } from "@/domain.js";
import { type WordSearcher } from "@/infrastructure.js";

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

    return getWordVariants(definition);
  }
}
