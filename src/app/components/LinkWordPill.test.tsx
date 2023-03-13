import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { LinkWordPill } from "./LinkWordPill";

it("renders", () => {
  expect(
    render(<LinkWordPill word="foo" />).container.firstChild
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    render(<LinkWordPill word="foo bar" />).container.firstChild
  ).toMatchSnapshot();
});
