import { getDescriptions } from "@dictionary/domain";
import type { DictionaryService } from "~/infrastructure.js";

export class WordDescriptionLister {
  private readonly dictionaryService: DictionaryService;

  public constructor(dictionaryService: DictionaryService) {
    this.dictionaryService = dictionaryService;
  }

  public async list(
    word: string,
    { partOfSpeech }: { partOfSpeech?: string } = {},
  ): Promise<string[]> {
    const definition = await this.dictionaryService.search(word);

    return definition ? getDescriptions(definition, partOfSpeech) : [];
  }
}
