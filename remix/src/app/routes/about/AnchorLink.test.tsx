import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { AnchorLink } from "./AnchorLink.js";

it("links to an anchor", () => {
  render(<AnchorLink anchor="foo">bar</AnchorLink>);

  expect(screen.getByRole("link", { name: "bar" }).getAttribute("href")).toBe(
    "#foo",
  );
});

it("renders a class name", () => {
  render(
    <AnchorLink anchor="foo" className="baz">
      bar
    </AnchorLink>,
  );

  expect(screen.getByRole("link", { name: "bar" }).className).toBe("baz");
});

it("replaces a history entry on a click", () => {
  render(<AnchorLink anchor="foo">bar</AnchorLink>);

  const { length } = window.history;

  expect(fireEvent.click(screen.getByRole("link", { name: "bar" }))).toBe(
    false,
  );
  expect(window.location.hash).toBe("#foo");
  expect(window.history.length).toBe(length);
});

it("leaves a click with a modifier key to a browser", () => {
  render(<AnchorLink anchor="foo">bar</AnchorLink>);

  expect(
    fireEvent.click(screen.getByRole("link", { name: "bar" }), {
      metaKey: true,
    }),
  ).toBe(true);
});
