import { type Mocked, vi } from "vitest";
import { type ThesaurusService } from "../thesaurus-service";

export const thesaurusService: Mocked<ThesaurusService> = {
  list: vi.fn(async function* (_: string) {}),
};
