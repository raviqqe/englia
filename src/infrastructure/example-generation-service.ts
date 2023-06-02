import { type ExampleOptions } from "@/application/example-lister.js";

export interface ExampleGenerationService {
  generate: (
    word: string,
    options: ExampleOptions & { variants?: string[] }
  ) => AsyncIterable<string>;
}
