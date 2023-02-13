import { Mocked, vi } from "vitest";
import { IWordSuggester } from "../word-suggestion-service";

export const wordSuggestionService: Mocked<IWordSuggester> = {
  suggest: vi.fn(async (_: string) => []),
};
