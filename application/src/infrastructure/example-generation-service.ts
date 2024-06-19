import { type ExampleOptions } from "@/application/example-lister.js";

export interface ExampleGenerationService {
  generate: (
    word: string,
    variants: string[],
    options: ExampleOptions,
  ) => AsyncIterable<string>;
}
