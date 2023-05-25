import { type Mocked, vi } from "vitest";
import { type JsonHttpClient } from "../http.js";

export const jsonHttpClient: Mocked<JsonHttpClient> = {
  get: vi.fn(async (_: string) => null),
};
