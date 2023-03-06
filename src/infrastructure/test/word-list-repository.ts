import { IWordListInput, IWordListUpdate } from "@/domain";
import { type Mocked, vi } from "vitest";
import { IWordListRepository } from "../word-list-repository";

export const wordListRepository: Mocked<IWordListRepository> = {
  find: vi.fn(async (_: string) => null),
  create: vi.fn(async (_: IWordListInput) => ""),
  update: vi.fn(async (_: string, __: Partial<IWordListUpdate>) => {}),
  list: vi.fn(async function* () {}),
  delete: vi.fn(async (_: string) => {}),
  count: vi.fn(async () => 0),
  listWords: vi.fn(async function* (_: string) {}),
  createWord: vi.fn(async (_: string, __: string) => {}),
  deleteWord: vi.fn(async (_: string, __: string) => {}),
};
