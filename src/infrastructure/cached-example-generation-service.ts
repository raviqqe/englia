import { type ExampleCache } from "./example-cache.js";
import { type ExampleGenerationService } from "./example-generation-service.js";
import { type ExampleOptions } from "@/application/example-lister.js";

export class CachedExampleGenerationService
  implements ExampleGenerationService
{
  constructor(
    private readonly service: ExampleGenerationService,
    private readonly cache: ExampleCache
  ) {}

  public async *generate(
    word: string,
    options: ExampleOptions & { variants?: string[] }
  ): AsyncIterable<string> {
    yield* this.cache.getOrSet(word, {}, () =>
      this.service.generate(word, options)
    );
  }
}
