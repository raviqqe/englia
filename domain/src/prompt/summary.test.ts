import { expect, it } from "vitest";
import { buildSummaryPrompt } from "./summary.js";

it("builds a prompt", () => {
  expect(buildSummaryPrompt("find", { etymologies: [] })).toMatchSnapshot();
});

it("builds a prompt with options", () => {
  expect(
    buildSummaryPrompt(
      "find",
      { etymologies: [] },
      {
        locale: "en-GB",
        minimumCharacterCount: 64,
      },
    ),
  ).toMatchSnapshot();
});
