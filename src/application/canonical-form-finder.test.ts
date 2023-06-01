import { expect, it } from "vitest";
import { dictionaryService } from "@/infrastructure/test.js";
import { CanonicalFormFinder } from "./canonical-form-finder.js";

const finder = new CanonicalFormFinder(dictionaryService);

it("finds a canonical form", async () => {
  dictionaryService.search.mockResolvedValue({
    etymologies: [{ partsOfSpeech: [], pronunciation: null, word: "foo" }],
  });

  expect(await finder.find("FOO")).toBe("foo");
});

it("finds no canonical form if any definition is not found", async () => {
  expect(await finder.find("FOO")).toBe(null);
});
