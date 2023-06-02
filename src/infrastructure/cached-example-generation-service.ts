import { ExampleOptions } from "@/application/example-lister.js";
import { type ExampleCache } from "./example-cache.js";
import { type ExampleGenerationService } from "./example-generation-service.js";

export class CachedExampleGenerationService
  implements ExampleGenerationService
{
  constructor(
    private readonly service: ExampleGenerationService,
    private readonly cache: ExampleCache
  ) {}

  public async *generate(
    word: string,
    variants: string[],
    options: ExampleOptions
  ): AsyncIterable<string> {
    yield* this.cache.getOrSet(word, options, () =>
      this.service.generate(word, variants, options)
    );
  }
}
