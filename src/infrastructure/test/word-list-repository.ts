import { type Mocked, vi } from "vitest";
import { type WordListRepository } from "../word-list-repository.js";
import { type WordListInput, type WordListUpdate } from "@/domain.js";

export const wordListRepository: Mocked<WordListRepository> = {
  containsWord: vi.fn(async (_id: string, _word: string) => false),
  count: vi.fn(async () => 0),
  countWords: vi.fn(async (_: string) => 0),
  create: vi.fn(async (_: WordListInput) => ""),
  createWord: vi.fn(async (_id: string, _word: string) => {}),
  delete: vi.fn(async (_: string) => {}),
  deleteWord: vi.fn(async (_id: string, _word: string) => {}),
  find: vi.fn(async (_: string) => null),
  list: vi.fn(async function* () {}),
  listWords: vi.fn(async function* (_: string) {}),
  listAllWords: vi.fn(async (_: string) => []),
  update: vi.fn(async (_id: string, _update: Partial<WordListUpdate>) => {}),
};
