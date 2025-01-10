import { expect, it } from "vitest";
import { renderRemix } from "../utility/test.js";
import { WordLink } from "./WordLink.js";

it("renders a link", () => {
  expect(
    renderRemix(<WordLink>infinity</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});

it("renders a link with a word containing a space", () => {
  expect(
    renderRemix(<WordLink>infinity dictionary</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});

it("renders a common word as a link", () => {
  expect(
    renderRemix(<WordLink>a</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});

it("renders a capitalized common word as a link", () => {
  expect(
    renderRemix(<WordLink>A</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});

it("does not render a word not friendly with SEO as a link", () => {
  expect(
    renderRemix(<WordLink>this</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRemix(<WordLink highlighted>foo</WordLink>).root.firstChild,
  ).toMatchSnapshot();
});
