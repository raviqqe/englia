import {
  type WordList,
  type WordListInput,
  type WordListUpdate,
} from "@dictionary/domain";
import { type Mocked, vi } from "vitest";
import { type WordListRepository } from "../word-list-repository.js";

export const wordListRepository: Mocked<WordListRepository> = {
  containsWord: vi.fn(
    async (_id: string, _word: string): Promise<boolean> => false,
  ),
  count: vi.fn(async () => 0),
  countWords: vi.fn(async (_: string) => 0),
  create: vi.fn(async (_: WordListInput) => ""),
  createWord: vi.fn(async (_id: string, _word: string) => {}),
  delete: vi.fn(async (_: string) => {}),
  deleteWord: vi.fn(async (_id: string, _word: string) => {}),
  find: vi.fn(async (_: string): Promise<WordList | null> => null),
  list: vi.fn(async function* (): AsyncIterable<WordList[]> {}),
  listAllWords: vi.fn(async (_: string): Promise<string[]> => []),
  listWords: vi.fn(async function* (_: string): AsyncIterable<string[]> {}),
  update: vi.fn(async (_id: string, _update: Partial<WordListUpdate>) => {}),
};
