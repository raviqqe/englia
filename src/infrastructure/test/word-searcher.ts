import { type Mocked, vi } from "vitest";
import { type WordSearcher } from "../word-searcher";

export const wordSearcher: Mocked<WordSearcher> = {
  search: vi.fn(async (_: string) => null),
};
