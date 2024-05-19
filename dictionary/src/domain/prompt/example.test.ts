import { expect, it } from "vitest";
import { buildExamplePrompt } from "./example.js";

it("builds a prompt", () => {
  expect(buildExamplePrompt("find", [], {})).toMatchSnapshot();
});

it("builds a prompt with options", () => {
  expect(
    buildExamplePrompt("find", ["finds", "found"], {
      description: "To find something for the first time.",
      limit: 42,
      partOfSpeech: "verb",
    }),
  ).toMatchSnapshot();
});
