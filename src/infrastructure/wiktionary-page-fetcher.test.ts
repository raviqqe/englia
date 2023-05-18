import { expect, it } from "vitest";
import { jsonHttpClient } from "./test.js";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import appleJson from "@/../test/wiktionary/definition/json/apple.json.js";
import applePenJson from "@/../test/wiktionary/definition/json/applePen.json.js";

const fetcher = new WiktionaryPageFetcher(jsonHttpClient);

it("fetches a page", async () => {
  jsonHttpClient.get.mockResolvedValue(appleJson);

  expect(await fetcher.fetch("apple")).toBeTruthy();
});

it("fetches a nonexistent page", async () => {
  jsonHttpClient.get.mockResolvedValue(applePenJson);

  // spell-checker: disable-next-line
  expect(await fetcher.fetch("applepen")).toBeNull();
});
