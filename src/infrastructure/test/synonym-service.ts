import { type Mocked, vi } from "vitest";
import { type SynonymService } from "../synonym-service.js";

export const synonymService: Mocked<SynonymService> = {
  list: vi.fn(async function* (_: string) {}),
};
