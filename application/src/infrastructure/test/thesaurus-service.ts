import type { ThesaurusWord } from "@dictionary/domain";
import { type Mocked, vi } from "vitest";
import type { ThesaurusService } from "../thesaurus-service.js";

export const thesaurusService: Mocked<ThesaurusService> = {
  list: vi.fn(async function* (_: string): AsyncIterable<ThesaurusWord> {}),
};
