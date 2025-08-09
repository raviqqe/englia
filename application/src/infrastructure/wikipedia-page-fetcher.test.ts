import { jsonHttpClient } from "@dictionary/http/test";
import { expect, it } from "vitest";
import { MemoryCache } from "./memory-cache.js";
import { WikipediaPageFetcher } from "./wikipedia-page-fetcher.js";
import appleJson from "~/../test/wikipedia/apple.json" with { type: "json" };
import applePenJson from "~/../test/wikipedia/applePen.json" with {
  type: "json",
};
import reportsJson from "~/../test/wikipedia/reports.json" with {
  type: "json",
};

const fetcher = new WikipediaPageFetcher(jsonHttpClient, new MemoryCache());

it("checks an existent page", async () => {
  jsonHttpClient.fetch.mockResolvedValue(appleJson);

  expect(await fetcher.fetch("apple")).toEqual({ title: "Apple" });
});

it("returns a correct title", async () => {
  jsonHttpClient.fetch.mockResolvedValue(reportsJson);

  expect(await fetcher.fetch("reports")).toEqual({ title: "Report" });
});

it("checks a nonexistent page", async () => {
  jsonHttpClient.fetch.mockResolvedValue(applePenJson);

  expect(await fetcher.fetch("apple pen")).toBe(null);
});
