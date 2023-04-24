import { it, expect } from "vitest";
import { GotJsonHttpClient } from "./http.js";
import { MemoryCache } from "./memory-cache.js";
import {
  type WikipediaPage,
  WikipediaPageFetcher,
} from "./wikipedia-page-fetcher.js";

const fetcher = new WikipediaPageFetcher(
  new GotJsonHttpClient(),
  new MemoryCache<WikipediaPage>()
);

it("checks an existent page", async () => {
  expect(await fetcher.fetch("apple")).toEqual({ title: "Apple" });
});

it("returns a correct title", async () => {
  expect(await fetcher.fetch("reports")).toEqual({ title: "Report" });
});

it("checks a nonexistent page", async () => {
  expect(await fetcher.fetch("apple pen")).toBe(null);
});
