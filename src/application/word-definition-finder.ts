import { getCanonicalForm, type WordDefinition } from "@/domain.js";
import {
  type DictionaryService,
  type WordEventRepository,
} from "@/infrastructure.js";

export class WordDefinitionFinder {
  constructor(
    private readonly dictionaryService: DictionaryService,
    private readonly eventRepository?: WordEventRepository,
  ) {}

  public async find(word: string): Promise<WordDefinition | null> {
    const definition = await this.dictionaryService.search(word);

    if (definition) {
      await this.eventRepository?.create(getCanonicalForm(definition));
    }

    return definition;
  }
}
