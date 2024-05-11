import { type Mocked, vi } from "vitest";
import { type JsonHttpClient } from "../http/json-http-client.js";

export const jsonHttpClient: Mocked<JsonHttpClient> = {
  fetch: vi.fn(async (_: string): Promise<unknown> => null),
};
