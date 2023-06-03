import { ThesaurusPrompter } from "./thesaurus-prompter.js";
import { expect, it } from "vitest";

const prompter = new ThesaurusPrompter(42);

it("builds a prompt", () => {
  expect(prompter.buildPrompt("good")).toMatchSnapshot();
});
