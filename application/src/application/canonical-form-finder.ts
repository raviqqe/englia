import { getCanonicalForm } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class CanonicalFormFinder {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async find(word: string): Promise<string | null> {
    const definition = await this.dictionaryService.search(word);

    return definition ? getCanonicalForm(definition) : null;
  }
}
