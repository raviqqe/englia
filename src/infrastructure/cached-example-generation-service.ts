import { type ExampleCache } from "./example-cache.js";
import {
  type ExampleGenerationOptions,
  type ExampleGenerationService,
} from "./example-generation-service.js";

export class CachedExampleGenerationService
  implements ExampleGenerationService
{
  constructor(
    private readonly service: ExampleGenerationService,
    private readonly cache: ExampleCache
  ) {}

  public async *generate(
    word: string,
    options: ExampleGenerationOptions
  ): AsyncIterable<string> {
    for await (const value of this.cache.getOrSet(word, options, () =>
      this.service.generate(word, options)
    )) {
      yield value;
    }
  }
}
