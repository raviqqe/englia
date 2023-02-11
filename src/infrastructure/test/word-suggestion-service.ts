import { IWordSuggestionService } from "../word-suggestion-service";
import { Mocked, vi } from "vitest";

export const wordSuggestionService: Mocked<IWordSuggestionService> = {
  suggest: vi.fn(async (_: string) => []),
};
