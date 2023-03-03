import { type Mocked, vi } from "vitest";
import { type ISearchHistoryRepository } from "../search-history-repository.js";

export const searchHistoryRepository: Mocked<ISearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* () {
    yield [];
  }),
};
