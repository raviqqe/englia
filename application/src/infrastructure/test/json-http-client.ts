import { type Mocked, vi } from "vitest";
import { type JsonHttpClient } from "@dictionary/http";

export const jsonHttpClient: Mocked<JsonHttpClient> = {
  fetch: vi.fn(async (_: string): Promise<unknown> => null),
};
