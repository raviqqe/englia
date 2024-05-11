import { type Mocked, vi } from "vitest";
import { type SearchHistoryRepository } from "../search-history-repository.js";
import { type SavedWord } from "@/domain.js";

export const searchHistoryRepository: Mocked<SearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* (): AsyncIterable<SavedWord[]> {}),
};
