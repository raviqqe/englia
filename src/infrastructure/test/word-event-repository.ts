import { type Mocked, vi } from "vitest";
import { WordEventRepository } from "../word-event-repository.js";

export const wordEventRepository: Mocked<WordEventRepository> = {
  list: vi.fn(async (_: number) => []),
  create: vi.fn(async (_: string) => {}),
};
