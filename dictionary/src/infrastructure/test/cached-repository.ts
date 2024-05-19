import { type Mocked, vi } from "vitest";
import { type CachedRepository } from "../cached-repository.js";

export const cachedRepository: Mocked<CachedRepository> = {
  clearCache: vi.fn(async () => {}),
};
