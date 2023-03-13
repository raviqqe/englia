import { readFile } from "node:fs/promises";
import { expect, it, Mocked, vi } from "vitest";
import { GotJsonHttpClient } from "./http";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher";
import { WiktionaryWordSearcher } from "./wiktionary-word-searcher";

const timeout = 10000;
const fetcher = new WiktionaryPageFetcher(new GotJsonHttpClient());
const searcher = new WiktionaryWordSearcher(fetcher);

it(
  "searches a word",
  async () => {
    expect(await searcher.search("apple")).toMatchSnapshot();
  },
  timeout
);

it(
  "searches a capitalized word",
  async () => {
    vi.spyOn(fetcher, "fetch").mockImplementation(async (word: string) =>
      word === "Apple" ? readFile("test/apple.html", "utf-8") : null
    );

    expect(await searcher.search("apple")).toBeTruthy();
  },
  timeout
);

it(
  "searches a word in lower case",
  async () => {
    vi.spyOn(fetcher, "fetch").mockImplementation(async (word: string) =>
      word === "Apple" ? readFile("test/apple.html", "utf-8") : null
    );

    expect(await searcher.search("Apple")).toBeTruthy();
  },
  timeout
);

it(
  "searches a nonexistent word",
  async () => {
    vi.spyOn(fetcher, "fetch").mockResolvedValue(null);

    // spell-checker: disable-next-line
    expect(await searcher.search("applepen")).toBeNull();
  },
  timeout
);
