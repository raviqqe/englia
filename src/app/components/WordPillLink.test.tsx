import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { WordPillLink } from "./WordPillLink.jsx";

it("renders", () => {
  expect(
    render(<WordPillLink word="foo" />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a link of synonyms", () => {
  expect(
    render(<WordPillLink type="synonym" word="foo" />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    render(<WordPillLink word="foo bar" />).container.firstChild,
  ).toMatchSnapshot();
});
