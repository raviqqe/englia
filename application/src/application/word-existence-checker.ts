import { normalizeText } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

// TODO Cache results.
export class WordExistenceChecker {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async check(word: string): Promise<boolean> {
    word = normalizeText(word);

    return !!(word && (await this.dictionaryService.search(word)));
  }
}
