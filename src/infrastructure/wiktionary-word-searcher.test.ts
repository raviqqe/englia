import { expect, it } from "vitest";
import { GotJsonHttpClient } from "./http/index.js";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher.js";
import { WiktionaryWordSearcher } from "./wiktionary-word-searcher.js";

const timeout = 10000;
const searcher = new WiktionaryWordSearcher(
  new WiktionaryPageFetcher(new GotJsonHttpClient())
);

it(
  "searches a word",
  async () => {
    expect(await searcher.search("apple")).toMatchSnapshot();
  },
  timeout
);

it(
  "searches a nonexistent word",
  async () => {
    // spell-checker: disable-next-line
    expect(await searcher.search("applepen")).toBeNull();
  },
  timeout
);
