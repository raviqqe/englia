import { type Mocked, vi } from "vitest";
import { type WordSuggester } from "../word-suggester.js";

export const wordSuggester: Mocked<WordSuggester> = {
  suggest: vi.fn(async (_: string) => []),
};
