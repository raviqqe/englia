import { type Mocked, vi } from "vitest";
import { type SummaryGenerationService } from "../summary-generation-service.js";
import { WordDefinition } from "@dictionary/domain";

export const summaryGenerationService: Mocked<SummaryGenerationService> = {
  generate: vi.fn(async function* (
    _word: string,
    _definition: WordDefinition,
    _locale: string,
  ): AsyncIterable<string> {}),
};
