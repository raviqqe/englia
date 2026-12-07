import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { WordDemo } from "./WordDemo.js";

it("links to definitions of featured words", () => {
  renderRouter(<WordDemo />);

  expect(
    configuration.about.featuredWords.map((word) =>
      screen.getByRole("link", { name: word }).getAttribute("href"),
    ),
  ).toEqual(
    configuration.about.featuredWords.map((word) => `/definition/${word}`),
  );
});

it("prefetches no page in a viewport", () => {
  renderRouter(<WordDemo />);

  expect(IntersectionObserver).not.toHaveBeenCalled();
});
