import { expect, it } from "vitest";
import { GotJsonHttpClient } from "./got-json-http-client";
import { WiktionaryWordSearcher } from "./wiktionary-word-searcher";

const searcher = new WiktionaryWordSearcher(new GotJsonHttpClient());

it("searches a word", async () => {
  expect(await searcher.search("apple")).toMatchSnapshot();
});

it("searches a nonexistent word", async () => {
  expect(await searcher.search("applepen")).toBeNull();
});
