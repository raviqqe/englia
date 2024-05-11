import { type Mocked, vi } from "vitest";
import { type SearchHistoryRepository } from "../search-history-repository.js";
import { SavedWord } from "@/domain.js";

export const remoteSearchHistoryRepository: Mocked<SearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* (): AsyncIterable<SavedWord[]> {}),
};
