import { Mocked, vi } from "vitest";
import { ISearchHistoryRepository } from "../search-history-repository.js";

export const remoteSearchHistoryRepository: Mocked<ISearchHistoryRepository> = {
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
  list: vi.fn(async function* () {}),
};
