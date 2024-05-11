import { type Mocked, vi } from "vitest";
import { type DictionaryService } from "../dictionary-service.js";
import { WordDefinition } from "@/domain.js";

export const dictionaryService: Mocked<DictionaryService> = {
  search: vi.fn(async (_: string): Promise<WordDefinition | null> => null),
};
