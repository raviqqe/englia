import { expect, it } from "vitest";
import { renderRouter } from "../utility/test.js";
import { Flashcard } from "./Flashcard.js";

it("renders", () => {
  expect(
    renderRouter(
      <Flashcard description="foo bar" partOfSpeech="noun" word="foo" />,
    ).container.firstChild,
  ).toMatchSnapshot();
});

it("prefetches a page in a viewport", () => {
  renderRouter(
    <Flashcard description="foo bar" partOfSpeech="noun" word="foo" />,
  );

  expect(IntersectionObserver).toHaveBeenCalledOnce();
});

it("does not prefetch a page in a viewport with another prefetch option", () => {
  renderRouter(
    <Flashcard
      description="foo bar"
      partOfSpeech="noun"
      prefetch="intent"
      word="foo"
    />,
  );

  expect(IntersectionObserver).not.toHaveBeenCalled();
});
