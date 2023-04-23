import { expect, it } from "vitest";
import { FreeDictionaryWordSearcher } from "./free-dictionary-word-searcher";
import { HttpError } from "./http";
import { jsonHttpClient } from "./test";
import apple from "@/../test/free-dictionary-api/apple.json";

const searcher = new FreeDictionaryWordSearcher(jsonHttpClient);

it("searches a word", async () => {
  jsonHttpClient.get.mockResolvedValue(apple);

  expect(await searcher.search("apple")).toMatchSnapshot();
});

it("searches a nonexistent word", async () => {
  jsonHttpClient.get.mockRejectedValue(new HttpError(new Error(), 404));

  // spell-checker: disable-next-line
  expect(await searcher.search("applepen")).toBeNull();
});
