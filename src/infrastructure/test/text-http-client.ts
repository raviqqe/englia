import { type Mocked, vi } from "vitest";
import { type TextHttpClient } from "../http";

export const textHttpClient: Mocked<TextHttpClient> = {
  get: vi.fn(async (_: string) => ""),
};
