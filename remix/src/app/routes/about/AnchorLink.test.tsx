import { fireEvent, screen } from "@testing-library/react";
import type { JSX } from "react";
import { useNavigationType } from "react-router";
import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { AnchorLink } from "./AnchorLink.js";

const NavigationType = (): JSX.Element => <p>{useNavigationType()}</p>;

it("links to an anchor", () => {
  renderRouter(<AnchorLink anchor="foo">bar</AnchorLink>);

  expect(screen.getByRole("link", { name: "bar" }).getAttribute("href")).toBe(
    "/#foo",
  );
});

it("renders a class name", () => {
  renderRouter(
    <AnchorLink anchor="foo" className="baz">
      bar
    </AnchorLink>,
  );

  expect(screen.getByRole("link", { name: "bar" }).className).toBe("baz");
});

it("replaces a history entry on a click", async () => {
  renderRouter(
    <>
      <AnchorLink anchor="foo">bar</AnchorLink>
      <NavigationType />
    </>,
  );

  fireEvent.click(screen.getByRole("link", { name: "bar" }));

  expect(await screen.findByText("REPLACE")).toBeTruthy();
});
