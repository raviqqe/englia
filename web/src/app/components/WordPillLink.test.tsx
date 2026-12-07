import { expect, it } from "vitest";
import { renderRouter } from "../utility/test.js";
import { WordPillLink } from "./WordPillLink.js";

it("renders", () => {
  expect(
    renderRouter(<WordPillLink word="foo" />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders for synonyms", () => {
  expect(
    renderRouter(<WordPillLink type="synonym" word="foo" />).container
      .firstChild,
  ).toMatchSnapshot();
});

it("renders for antonyms", () => {
  expect(
    renderRouter(<WordPillLink type="antonym" word="foo" />).container
      .firstChild,
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    renderRouter(<WordPillLink word="foo bar" />).container.firstChild,
  ).toMatchSnapshot();
});

it("prefetches a page in a viewport", () => {
  renderRouter(<WordPillLink word="foo" />);

  expect(IntersectionObserver).toHaveBeenCalledOnce();
});

it("does not prefetch a page in a viewport with another prefetch option", () => {
  renderRouter(<WordPillLink prefetch="intent" word="foo" />);

  expect(IntersectionObserver).not.toHaveBeenCalled();
});
