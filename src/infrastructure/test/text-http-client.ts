import { Mocked, vi } from "vitest";
import { TextHttpClient } from "../http";

export const textHttpClient: Mocked<TextHttpClient> = {
  get: vi.fn(async (_: string) => ""),
};
