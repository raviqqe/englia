import { type ExampleCache } from "./example-cache.js";
import { type ExampleGenerationService } from "./example-generation-service.js";
import { type ExampleOptions } from "@/application/example-lister.js";
import { areExamplesValid } from "@dictionary/domain";

export class CachedExampleGenerationService
  implements ExampleGenerationService
{
  constructor(
    private readonly service: ExampleGenerationService,
    private readonly cache: ExampleCache,
  ) {}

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
