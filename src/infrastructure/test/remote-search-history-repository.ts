import { Mocked, vi } from "vitest";
import { ISearchHistoryRepository } from "../search-history-repository";

export const remoteSearchHistoryRepository: Mocked<ISearchHistoryRepository> = {
  list: vi.fn(async function* () {}),
  create: vi.fn(async (_: string) => {}),
  delete: vi.fn(async () => {}),
};
