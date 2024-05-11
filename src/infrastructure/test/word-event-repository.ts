import { type Mocked, vi } from "vitest";
import { type WordEventRepository } from "../word-event-repository.js";

export const wordEventRepository: Mocked<WordEventRepository> = {
  create: vi.fn(async (_: string) => {}),
  list: vi.fn(async (_: number): Promise<string[]> => []),
};
