import { it, expect } from "vitest";
import { MemoryCache } from "./memory-cache";
import { jsonHttpClient } from "./test";
import {
  type WikipediaPage,
  WikipediaPageFetcher,
} from "./wikipedia-page-fetcher";

const fetcher = new WikipediaPageFetcher(
  jsonHttpClient,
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
