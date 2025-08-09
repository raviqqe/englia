import { jsonHttpClient } from "@dictionary/http/test";
import { expect, it } from "vitest";
import appleJson from "../../test/definition/json/apple.json" with {
  type: "json",
};
import applePenJson from "../../test/definition/json/applePen.json" with {
  type: "json",
};
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";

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
