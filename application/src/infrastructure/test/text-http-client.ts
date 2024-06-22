import { type Mocked, vi } from "vitest";
import { type TextHttpClient } from "@dictionary/http";

export const textHttpClient: Mocked<TextHttpClient> = {
  fetch: vi.fn(async (_: string) => ""),
};
