import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { WordLink } from "./WordLink";

it("renders a link", () => {
  expect(
    render(<WordLink>infinity</WordLink>).container.firstChild
  ).toMatchSnapshot();
});

it("does not render this as a link", () => {
  expect(
    render(<WordLink>this</WordLink>).container.firstChild
  ).toMatchSnapshot();
});
