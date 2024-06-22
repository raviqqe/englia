import { type JsonHttpClient } from "@dictionary/http";
import { type Mocked, vi } from "vitest";

export const jsonHttpClient: Mocked<JsonHttpClient> = {
  fetch: vi.fn(async (_: string): Promise<unknown> => null),
};
