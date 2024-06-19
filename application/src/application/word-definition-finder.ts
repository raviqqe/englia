import { type WordDefinition } from "@dictionary/domain";
import { type DictionaryService } from "@/infrastructure.js";

export class WordDefinitionFinder {
  constructor(private readonly dictionaryService: DictionaryService) {}

  public async find(word: string): Promise<WordDefinition | null> {
    return this.dictionaryService.search(word);
  }
}
