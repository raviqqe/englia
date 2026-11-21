import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { ExampleDemo } from "./ExampleDemo.js";

it("renders a title", () => {
  renderRouter(<ExampleDemo />);

  expect(screen.getByRole("heading").textContent).toBe(
    `Examples of "${configuration.about.example.word}"`,
  );
});

it("renders examples", () => {
  renderRouter(<ExampleDemo />);

  expect(
    screen.getAllByRole("listitem").map(({ textContent }) => textContent),
  ).toEqual(configuration.about.example.examples);
});

it("links no word", () => {
  renderRouter(<ExampleDemo />);

  expect(screen.queryAllByRole("link")).toEqual([]);
});
