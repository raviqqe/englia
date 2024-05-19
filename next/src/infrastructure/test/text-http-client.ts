import { type Mocked, vi } from "vitest";
import { type TextHttpClient } from "../http/text-http-client.js";

export const textHttpClient: Mocked<TextHttpClient> = {
  fetch: vi.fn(async (_: string) => ""),
};
