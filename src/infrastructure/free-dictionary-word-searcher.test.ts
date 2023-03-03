import { expect, it } from "vitest";
import { FreeDictionaryWordSearcher } from "./free-dictionary-word-searcher.js";
import { GotJsonHttpClient } from "./http/index.js";

const searcher = new FreeDictionaryWordSearcher(new GotJsonHttpClient());

it("searches a word", async () => {
  expect(await searcher.search("apple")).toMatchSnapshot();
});

it("searches a nonexistent word", async () => {
  // spell-checker: disable-next-line
  expect(await searcher.search("applepen")).toBeNull();
});
