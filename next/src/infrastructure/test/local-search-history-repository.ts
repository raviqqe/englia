import { type Mocked, vi } from "vitest";
import { type SearchHistoryRepository } from "../search-history-repository.js";
import { type SavedWord } from "@dictionary/domain";

export const localSearchHistoryRepository: Mocked<SearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* (): AsyncIterable<SavedWord[]> {}),
};
