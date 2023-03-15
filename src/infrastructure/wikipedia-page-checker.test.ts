import { it, expect } from "vitest";
import { GotJsonHttpClient } from "./http";
import { MemoryCache } from "./memory-cache";
import { WikipediaPageChecker } from "./wikipedia-page-checker";

const checker = new WikipediaPageChecker(
  new GotJsonHttpClient(),
  new MemoryCache<{ ok: boolean }>()
);

it("checks an existent page", async () => {
  expect(await checker.check("apple")).toBe(true);
});

it("checks a nonexistent page", async () => {
  expect(await checker.check("apple pen")).toBe(false);
});
