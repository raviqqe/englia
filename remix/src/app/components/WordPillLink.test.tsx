import { it, expect } from "vitest";
import { renderRemix } from "../utility/test.js";
import { WordPillLink } from "./WordPillLink.js";

it("renders", () => {
  expect(
    renderRemix(<WordPillLink word="foo" />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    renderRemix(<WordPillLink word="foo bar" />).container.firstChild,
  ).toMatchSnapshot();
});
