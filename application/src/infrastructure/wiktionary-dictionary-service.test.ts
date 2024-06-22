import { readFile } from "node:fs/promises";
import { WiktionaryPageFetcher } from "@dictionary/wiktionary/infrastructure";
import { expect, it, vi } from "vitest";
import { WiktionaryDictionaryService } from "./wiktionary-dictionary-service.js";
import { jsonHttpClient } from "@dictionary/http/test";

const appleHtml = await readFile(
  "test/wiktionary/definition/apple.html",
  "utf-8",
);
const fetcher = new WiktionaryPageFetcher(jsonHttpClient);
const searcher = new WiktionaryDictionaryService(fetcher);
const cases = ["apple", "Apple"];

for (const [searchWord, pageWord] of [
  ...cases.flatMap((one) =>
    cases.map((other): [string, string] => [one, other]),
  ),
  ["APPLE", "APPLE"] as const,
]) {
  it(`searches "${pageWord}" as "${searchWord}"`, async () => {
    vi.spyOn(fetcher, "fetch").mockImplementation(async (word: string) =>
      word === pageWord ? appleHtml : null,
    );

    expect(await searcher.search(searchWord)).toBeTruthy();
  });
}

it("searches a word in different cases", async () => {
  const fetchMock = vi.fn(async () => null);
  vi.spyOn(fetcher, "fetch").mockImplementation(fetchMock);

  expect(await searcher.search("APPle")).toBe(null);
  expect(fetchMock.mock.calls).toEqual([["APPle"], ["apple"], ["Apple"]]);
});

it("falls back to a different case if parsing fails", async () => {
  const fetchMock = vi.fn(async () => "<html></html>");
  vi.spyOn(fetcher, "fetch").mockImplementation(fetchMock);

  expect(await searcher.search("APPle")).toBe(null);
  expect(fetchMock.mock.calls).toEqual([["APPle"], ["apple"], ["Apple"]]);
});

it("searches a nonexistent word", async () => {
  vi.spyOn(fetcher, "fetch").mockResolvedValue(null);

  // spell-checker: disable-next-line
  expect(await searcher.search("applepen")).toBeNull();
});
