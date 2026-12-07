import { expect, it } from "vitest";
import { renderRouter } from "../utility/test.js";
import { WordLink } from "./WordLink.js";

it("renders a link", () => {
  expect(
    renderRouter(<WordLink>infinity</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a link with a word containing a space", () => {
  expect(
    renderRouter(<WordLink>infinity dictionary</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a common word as a link", () => {
  expect(
    renderRouter(<WordLink>a</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a capitalized common word as a link", () => {
  expect(
    renderRouter(<WordLink>A</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("does not render a word not friendly with SEO as a link", () => {
  expect(
    renderRouter(<WordLink>this</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRouter(<WordLink highlighted>foo</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});
