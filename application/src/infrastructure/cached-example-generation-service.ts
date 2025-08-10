import { areExamplesValid } from "@dictionary/domain";
import type { ExampleOptions } from "~/application/example-lister.js";
import type { ExampleCache } from "./example-cache.js";
import type { ExampleGenerationService } from "./example-generation-service.js";

export class CachedExampleGenerationService
  implements ExampleGenerationService
{
  private readonly service: ExampleGenerationService;
  private readonly cache: ExampleCache;

  public constructor(service: ExampleGenerationService, cache: ExampleCache) {
    this.service = service;
    this.cache = cache;
  }

  public async *generate(
    word: string,
    variants: string[],
    options: ExampleOptions,
  ): AsyncIterable<string> {
    let text = "";

    for await (const delta of this.cache.getOrSet(word, options, () =>
      this.service.generate(word, variants, options),
    )) {
      text += delta;
      yield delta;
    }

    if (!areExamplesValid(text, [word, ...variants])) {
      await this.cache.delete(word, options);
    }
  }
}
