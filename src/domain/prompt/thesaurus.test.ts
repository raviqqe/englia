import { expect, it } from "vitest";
import { buildThesaurusPrompt } from "./thesaurus.js";

it("builds a synonym prompt", () => {
  expect(buildThesaurusPrompt("find", 42, false)).toMatchSnapshot();
});

it("builds an antonym prompt", () => {
  expect(buildThesaurusPrompt("find", 42, true)).toMatchSnapshot();
});
