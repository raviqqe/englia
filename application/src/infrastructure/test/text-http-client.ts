import { type TextHttpClient } from "@dictionary/http";
import { type Mocked, vi } from "vitest";

export const textHttpClient: Mocked<TextHttpClient> = {
  fetch: vi.fn(async (_: string) => ""),
};
