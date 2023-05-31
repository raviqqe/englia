import { getCanonicalForm, type WordDefinition } from "@/domain.js";
import {
  type DictionaryService,
  type WordEventRepository,
} from "@/infrastructure.js";

export class WordDefinitionFinder {
  constructor(
    private readonly dictionaryService: DictionaryService,
    private readonly wordEventRepository?: WordEventRepository
  ) {}

  public async find(word: string): Promise<WordDefinition | null> {
    const definition = await this.dictionaryService.search(word);

    if (definition) {
      await this.wordEventRepository?.create(getCanonicalForm(definition));
    }

    return definition;
  }
}
