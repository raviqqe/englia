import { Mocked, vi } from "vitest";
import { ISearchHistoryRepository } from "../search-history-repository";

export const searchHistoryRepository: Mocked<ISearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* () {
    yield [];
  }),
};
