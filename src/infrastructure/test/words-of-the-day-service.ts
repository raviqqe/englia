import { type Mocked, vi } from "vitest";
import { WordsOfTheDayService } from "../words-of-the-day-service";

export const wordsOfTheDayService: Mocked<WordsOfTheDayService> = {
  fetch: vi.fn(async () => []),
};
