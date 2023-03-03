import { type Mocked, vi } from "vitest";
import { type IWordSuggester } from "../word-suggester.js";

export const wordSuggester: Mocked<IWordSuggester> = {
  suggest: vi.fn(async (_: string) => []),
};
