import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Headline } from "./Headline.js";

it("renders a second-level heading", () => {
  render(<Headline>foo</Headline>);

  expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("foo");
});

it("renders a first-level heading as a primary headline", () => {
  render(<Headline primary>foo</Headline>);

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("foo");
});
