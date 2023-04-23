import { Mocked, vi } from "vitest";
import { JsonHttpClient } from "../http";

export const jsonHttpClient: Mocked<JsonHttpClient> = {
  get: vi.fn(async (_: string) => null),
};
