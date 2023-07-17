import { expect, it } from "vitest";
import { listWordVariants } from "./variant.js";

it("gets a variant", () => {
  expect(
    listWordVariants({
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
                  quotations: [],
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
    }),
  ).toEqual(["foo"]);
});

it("gets variants", () => {
  expect(
    listWordVariants({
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
                  quotations: [],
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
    }),
  ).toEqual(["foo", "bar"]);
});
