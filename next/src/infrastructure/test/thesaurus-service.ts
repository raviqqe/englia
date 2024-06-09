import { type Mocked, vi } from "vitest";
import { type ThesaurusService } from "../thesaurus-service.js";
import { type ThesaurusWord } from "@dictionary/domain";

export const thesaurusService: Mocked<ThesaurusService> = {
  list: vi.fn(async function* (_: string): AsyncIterable<ThesaurusWord> {}),
};
