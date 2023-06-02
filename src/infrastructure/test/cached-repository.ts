import { type CachedRepository } from "../cached-repository.js";
import { Mocked, vi } from "vitest";

export const cachedRepository: Mocked<CachedRepository> = {
  clear: vi.fn(async () => {}),
};
