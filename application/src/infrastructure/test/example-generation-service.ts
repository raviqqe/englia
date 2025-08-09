import { type Mocked, vi } from "vitest";
import type { ExampleGenerationService } from "../example-generation-service.js";
import type { ExampleOptions } from "~/application/example-lister.js";

export const exampleGenerationService: Mocked<ExampleGenerationService> = {
  generate: vi.fn(async function* (
    _word: string,
    _variants: string[],
    _options: ExampleOptions,
  ): AsyncIterable<string> {}),
};
