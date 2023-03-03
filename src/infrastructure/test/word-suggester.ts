import { Mocked, vi } from "vitest";
import { IWordSuggester } from "../word-suggester.js";

export const wordSuggester: Mocked<IWordSuggester> = {
  suggest: vi.fn(async (_: string) => []),
};
