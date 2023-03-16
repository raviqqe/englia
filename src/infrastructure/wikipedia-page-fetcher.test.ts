import { it, expect } from "vitest";
import { GotJsonHttpClient } from "./http";
import { MemoryCache } from "./memory-cache";
import { WikipediaPageFetcher } from "./wikipedia-page-fetcher";

const checker = new WikipediaPageFetcher(
  new GotJsonHttpClient(),
  new MemoryCache<boolean>()
);

it("checks an existent page", async () => {
  expect(await checker.check("apple")).toBe(true);
});

it("checks a nonexistent page", async () => {
  expect(await checker.check("apple pen")).toBe(false);
});
