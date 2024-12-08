import { getPartsOfSpeech } from "@dictionary/domain";
import { type DictionaryService } from "~/infrastructure.js";

export class PartOfSpeechLister {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async list(word: string): Promise<string[] | null> {
    const definition = await this.dictionaryService.search(word);

    return definition && getPartsOfSpeech(definition);
  }
}
