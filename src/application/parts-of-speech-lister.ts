import { getPartsOfSpeech } from "@/domain.js";
import { type DictionaryService } from "@/infrastructure.js";

export class PartsOfSpeechLister {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async list(word: string): Promise<string[]> {
    const definition = await this.dictionaryService.search(word);

    return definition ? getPartsOfSpeech(definition) : [];
  }
}
