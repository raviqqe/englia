import { expect, it } from "vitest";
import { GotJsonHttpClient } from "./http/index.js";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";

const timeout = 10000;
const fetcher = new WiktionaryPageFetcher(new GotJsonHttpClient());

it(
  "fetches a page",
  async () => {
    expect(await fetcher.fetch("apple")).toBeTruthy();
  },
  timeout
);

it(
  "fetches a nonexistent page",
  async () => {
    // spell-checker: disable-next-line
    expect(await fetcher.fetch("applepen")).toBeNull();
  },
  timeout
);
