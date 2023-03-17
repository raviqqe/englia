import { type Mocked, vi } from "vitest";
import { type IWordListRepository } from "../word-list-repository";
import { type IWordListInput, type IWordListUpdate } from "@/domain";

export const wordListRepository: Mocked<IWordListRepository> = {
  count: vi.fn(async () => 0),
  countWords: vi.fn(async (_: string) => 0),
  create: vi.fn(async (_: IWordListInput) => ""),
  createWord: vi.fn(async (_: string, __: string) => {}),
  delete: vi.fn(async (_: string) => {}),
  deleteWord: vi.fn(async (_: string, __: string) => {}),
  find: vi.fn(async (_: string) => null),
  list: vi.fn(async function* () {}),
  listWords: vi.fn(async function* (_: string) {}),
  sampleWord: vi.fn(async (_: string) => "apple"),
  update: vi.fn(async (_: string, __: Partial<IWordListUpdate>) => {}),
};
