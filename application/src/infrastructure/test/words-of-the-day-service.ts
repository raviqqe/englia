import { type Mocked, vi } from "vitest";
import type { WordsOfTheDayService } from "../words-of-the-day-service.js";

export const wordsOfTheDayService: Mocked<WordsOfTheDayService> = {
  fetch: vi.fn(async (): Promise<string[]> => []),
};
