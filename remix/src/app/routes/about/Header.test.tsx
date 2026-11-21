import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { Header } from "./Header.js";

it("links to features", () => {
  renderRouter(<Header />);

  expect(
    screen.getByRole("link", { name: "Features" }).getAttribute("href"),
  ).toBe("/#features");
});

it("links to apps", () => {
  renderRouter(<Header />);

  expect(screen.getByRole("link", { name: "Apps" }).getAttribute("href")).toBe(
    "/#apps",
  );
});

it("links to a web app", () => {
  renderRouter(<Header />);

  expect(
    screen.getByRole("link", { name: "Get Started" }).getAttribute("href"),
  ).toBe("/definition");
});
