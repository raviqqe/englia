import { expect, it } from "vitest";
import { FreeDictionaryWordSearcher } from "./free-dictionary-word-searcher";
import { GotJsonHttpClient } from "./got-json-http-client";

it("searches a word", async () => {
  expect(
    await new FreeDictionaryWordSearcher(new GotJsonHttpClient()).search(
      "apple"
    )
  ).toMatchSnapshot();
});
