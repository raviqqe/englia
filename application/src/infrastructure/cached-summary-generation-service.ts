import { isSummaryValid } from "@dictionary/domain";
import { type SummaryCache } from "./summary-cache.js";
import { type SummaryGenerationService } from "./summary-generation-service.js";
import { type SummaryOptions } from "~/application/summary-lister.js";

export class CachedSummaryGenerationService
  implements SummaryGenerationService
{
  constructor(
    private readonly service: SummaryGenerationService,
    private readonly cache: SummaryCache,
  ) {}

  public async *generate(
    definition: WordDefinitionf,
    options: SummaryOptions,
  ): AsyncIterable<string> {
    let text = "";

    for await (const delta of this.cache.getOrSet(word, options, () =>
      this.service.generate(word, variants, options),
    )) {
      text += delta;
      yield delta;
    }

    if (!isSummaryValid(text, [word, ...variants])) {
      await this.cache.delete(word, options);
    }
  }
}
