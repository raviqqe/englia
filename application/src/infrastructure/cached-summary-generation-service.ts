import {
  isSummaryValid,
  type SummaryOptions,
  type WordDefinition,
} from "@dictionary/domain";
import { type SummaryCache } from "./summary-cache.js";
import { type SummaryGenerationService } from "./summary-generation-service.js";

export class CachedSummaryGenerationService
  implements SummaryGenerationService
{
  constructor(
    private readonly service: SummaryGenerationService,
    private readonly cache: SummaryCache,
    private readonly minimumCharacterCount: number,
  ) {}

  public async *generate(
    word: string,
    definition: WordDefinition,
    options: SummaryOptions = {},
  ): AsyncIterable<string> {
    let text = "";

    for await (const delta of this.cache.getOrSet(word, options, () =>
      this.service.generate(word, definition, options),
    )) {
      text += delta;
      yield delta;
    }

    if (!isSummaryValid(text, this.minimumCharacterCount)) {
      await this.cache.delete(word, options);
    }
  }
}
