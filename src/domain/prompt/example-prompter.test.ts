import { expect, it } from "vitest";
import { ExamplePrompter } from "./example-prompter.js";

const prompter = new ExamplePrompter(42);

it("builds a prompt", () => {
  expect(prompter.build("find", [], {})).toMatchSnapshot();
});

it("builds a prompt with options", () => {
  expect(
    prompter.build("find", ["finds", "found"], {
      description: "To find something for the first time.",
      partOfSpeech: "verb",
    })
  ).toMatchSnapshot();
});
