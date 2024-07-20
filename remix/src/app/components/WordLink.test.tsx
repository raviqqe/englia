import { it, expect } from "vitest";
import { renderRemix } from "../utility/test.jsx";
import { WordLink } from "./WordLink.jsx";

it("renders a link", () => {
  expect(
    renderRemix(<WordLink>infinity</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a link with a word containing a space", () => {
  expect(
    renderRemix(<WordLink>infinity dictionary</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a common word as a link", () => {
  expect(
    renderRemix(<WordLink>a</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a capitalized common word as a link", () => {
  expect(
    renderRemix(<WordLink>A</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("does not render a word not friendly with SEO as a link", () => {
  expect(
    renderRemix(<WordLink>this</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRemix(<WordLink highlighted>foo</WordLink>).container.firstChild,
  ).toMatchSnapshot();
});
