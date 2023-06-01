import { type Mocked, vi } from "vitest";
import { ExampleGenerationService } from "../example-generation-service.js";
import { ExampleOptions } from "@/application/example-lister.js";

export const exampleGenerationService: Mocked<ExampleGenerationService> = {
  generate: vi.fn(async function* (_word: string, _options: ExampleOptions) {}),
};
