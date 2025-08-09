import { type Mocked, vi } from "vitest";
import type { WordSuggestionService } from "../word-suggestion-service.js";

export const wordSuggestionService: Mocked<WordSuggestionService> = {
  suggest: vi.fn(async (_: string): Promise<string[]> => []),
};
