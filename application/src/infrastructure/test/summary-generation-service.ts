import { type SummaryOptions, type WordDefinition } from "@dictionary/domain";
import { type Mocked, vi } from "vitest";
import { type SummaryGenerationService } from "../summary-generation-service.js";

export const summaryGenerationService: Mocked<SummaryGenerationService> = {
  generate: vi.fn(async function* (
    _word: string,
    _definition: WordDefinition,
    _options: SummaryOptions,
  ): AsyncIterable<string> {}),
};
