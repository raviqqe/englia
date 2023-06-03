import { expect, it } from "vitest";
import { ThesaurusPrompter } from "./thesaurus-prompter.js";

const prompter = new ThesaurusPrompter(42);

it("builds a prompt", () => {
  expect(prompter.buildPrompt("find")).toMatchSnapshot();
});
