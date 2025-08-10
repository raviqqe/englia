import { getPartsOfSpeech } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class PartOfSpeechLister {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async list(word: string): Promise<string[]> {
    const definition = await this.dictionaryService.search(word);

    return definition ? getPartsOfSpeech(definition) : [];
  }
}
