import { type Mocked, vi } from "vitest";
import { type DictionaryService } from "../dictionary-service.js";

export const dictionaryService: Mocked<DictionaryService> = {
  search: vi.fn(async (_: string) => null),
};
