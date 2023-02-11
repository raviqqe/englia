import { Mocked, vi } from "vitest";
import { IWordSuggestionService } from "../word-suggestion-service";

export const wordSuggestionService: Mocked<IWordSuggestionService> = {
  suggest: vi.fn(async (_: string) => []),
};
