import { it, expect } from "vitest";
import { GotJsonHttpClient } from "./http";
import { MemoryCache } from "./memory-cache";
import {
  type IWikipediaPage,
  WikipediaPageFetcher,
} from "./wikipedia-page-fetcher";

const fetcher = new WikipediaPageFetcher(
  new GotJsonHttpClient(),
  new MemoryCache<IWikipediaPage>()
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
