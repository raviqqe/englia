import { expect, it } from "vitest";
import { jsonHttpClient } from "@dictionary/http/test";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import appleJson from "../test/wiktionary/definition/json/apple.json";
import applePenJson from "../test/wiktionary/definition/json/applePen.json";

const fetcher = new WiktionaryPageFetcher(jsonHttpClient);

it("fetches a page", async () => {
  jsonHttpClient.fetch.mockResolvedValue(appleJson);

  expect(await fetcher.fetch("apple")).toBeTruthy();
});

it("fetches a nonexistent page", async () => {
  jsonHttpClient.fetch.mockResolvedValue(applePenJson);

  // spell-checker: disable-next-line
  expect(await fetcher.fetch("applepen")).toBeNull();
});
