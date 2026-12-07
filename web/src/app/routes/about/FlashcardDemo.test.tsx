import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { FlashcardDemo } from "./FlashcardDemo.js";

it("renders a word", () => {
  renderRouter(<FlashcardDemo />);

  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe(
    configuration.about.flashcard.word,
  );
});

it("renders a description", () => {
  renderRouter(<FlashcardDemo />);

  expect(
    screen.getByText(configuration.about.flashcard.description),
  ).toBeTruthy();
});

it("prefetches no page in a viewport", () => {
  renderRouter(<FlashcardDemo />);

  expect(IntersectionObserver).not.toHaveBeenCalled();
});
