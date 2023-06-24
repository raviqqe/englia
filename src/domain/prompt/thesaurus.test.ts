import { expect, it } from "vitest";
import { buildSynonymPrompt } from "./thesaurus.js";

it("builds a prompt", () => {
  expect(buildSynonymPrompt("find", 42)).toMatchSnapshot();
});
