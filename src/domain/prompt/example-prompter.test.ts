import { expect, it } from "vitest";
import { ExamplePrompter } from "./example-prompter.js";

const prompter = new ExamplePrompter(42);

it("builds a prompt", () => {
  expect(prompter.build("find", [], {})).toMatchSnapshot();
});
