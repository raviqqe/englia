import { expect, it } from "vitest";
import { buildPrompt } from "./thesaurus.js";

it("builds a prompt", () => {
  expect(buildPrompt("find", 42)).toMatchSnapshot();
});
