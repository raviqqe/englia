import { expect, it } from "vitest";
import { renderRouter } from "../utility/test.js";
import { WordPillLink } from "./WordPillLink.js";

it("renders", () => {
  expect(
    renderRouter(<WordPillLink word="foo" />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    renderRouter(<WordPillLink word="foo bar" />).container.firstChild,
  ).toMatchSnapshot();
});
