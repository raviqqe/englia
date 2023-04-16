import { expect, it } from "vitest";
import { getVariants } from "./variant";

it("gets a variant", () => {
  expect(
    getVariants({
      etymologies: [
        {
          partsOfSpeech: [
            {
              attributes: [
                { name: "", values: [{ attributes: [], value: "foo" }] },
              ],
              definitions: [
                {
                  attributes: [],
                  description: "",
                  examples: [],
                  subDefinitions: [],
                },
              ],
              partOfSpeech: "",
            },
          ],
          pronunciation: null,
          word: "",
        },
      ],
    })
  ).toEqual(["foo"]);
});

it("gets variants", () => {
  expect(
    getVariants({
      etymologies: [
        {
          partsOfSpeech: [
            {
              attributes: [
                { name: "", values: [{ attributes: [], value: "foo" }] },
                { name: "", values: [{ attributes: [], value: "bar" }] },
              ],
              definitions: [
                {
                  attributes: [],
                  description: "",
                  examples: [],
                  subDefinitions: [],
                },
              ],
              partOfSpeech: "",
            },
          ],
          pronunciation: null,
          word: "",
        },
      ],
    })
  ).toEqual(["foo", "bar"]);
});
