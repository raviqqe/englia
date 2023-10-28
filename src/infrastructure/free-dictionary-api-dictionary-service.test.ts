import { expect, it } from "vitest";
import { FreeDictionaryApiDictionaryService } from "./free-dictionary-api-dictionary-service.js";
import { HttpError } from "./http/http-error.js";
import { jsonHttpClient } from "./test.js";
import apple from "@/../test/free-dictionary-api/apple.json";

const searcher = new FreeDictionaryApiDictionaryService(jsonHttpClient);

it("searches a word", async () => {
  jsonHttpClient.get.mockResolvedValue(apple);

  expect(await searcher.search("apple")).toMatchSnapshot();
});

it("searches a nonexistent word", async () => {
  jsonHttpClient.get.mockRejectedValue(new HttpError(new Error(), 404));

  // spell-checker: disable-next-line
  expect(await searcher.search("applepen")).toBeNull();
});
