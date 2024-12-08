import { normalizeText } from "@dictionary/domain";
import { type DictionaryService } from "~/infrastructure.js";

// TODO Cache results.
export class WordExistenceChecker {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async check(word: string): Promise<boolean> {
    word = normalizeText(word);

    return !!(word && (await this.dictionaryService.search(word)));
  }
}
