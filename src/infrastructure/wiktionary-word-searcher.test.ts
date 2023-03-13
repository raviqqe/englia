import { readFile } from "node:fs/promises";
import { expect, it, vi } from "vitest";
import { GotJsonHttpClient } from "./http";
import { WiktionaryPageFetcher } from "./wiktionary-page-fetcher";
import { WiktionaryWordSearcher } from "./wiktionary-word-searcher";

const appleHtml = await readFile("test/apple.html", "utf-8");
const fetcher = new WiktionaryPageFetcher(new GotJsonHttpClient());
const searcher = new WiktionaryWordSearcher(fetcher);

it("searches a word", async () => {
  expect(await searcher.search("apple")).toMatchSnapshot();
});

it("searches a capitalized word", async () => {
  vi.spyOn(fetcher, "fetch").mockImplementation(async (word: string) =>
    word === "Apple" ? readFile("test/apple.html", "utf-8") : null
  );

  expect(await searcher.search("apple")).toBeTruthy();
});

it("searches a word in lower case", async () => {
  vi.spyOn(fetcher, "fetch").mockImplementation(async (word: string) =>
    word === "apple" ? readFile("test/apple.html", "utf-8") : null
  );

  expect(await searcher.search("Apple")).toBeTruthy();
});

it("searches a nonexistent word", async () => {
  vi.spyOn(fetcher, "fetch").mockResolvedValue(null);

  // spell-checker: disable-next-line
  expect(await searcher.search("applepen")).toBeNull();
});
