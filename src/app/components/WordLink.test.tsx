import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { WordLink } from "./WordLink";

it("renders a link", () => {
  expect(
    render(<WordLink>infinity</WordLink>).container.firstChild
  ).toMatchSnapshot();
});

it("renders a link with a word containing a space", () => {
  expect(
    render(<WordLink>infinity dictionary</WordLink>).container.firstChild
  ).toMatchSnapshot();
});

it("does not render a common word as a link", () => {
  expect(render(<WordLink>a</WordLink>).container.firstChild).toMatchSnapshot();
});

it("does not render a capitalized common word as a link", () => {
  expect(render(<WordLink>A</WordLink>).container.firstChild).toMatchSnapshot();
});

it("does not render a word not friendly with SEO as a link", () => {
  expect(
    render(<WordLink>this</WordLink>).container.firstChild
  ).toMatchSnapshot();
});

it("does not render a word not friendly with SEO as a link", () => {
  expect(
    render(<WordLink>this</WordLink>).container.firstChild
  ).toMatchSnapshot();
});
