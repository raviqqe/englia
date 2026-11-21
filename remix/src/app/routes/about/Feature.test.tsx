import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { Feature } from "./Feature.js";

it("renders", () => {
  expect(
    render(
      <Feature color="green" label="foo" visual="bar">
        baz
      </Feature>,
    ).container.firstChild,
  ).toMatchSnapshot();
});

it("renders a visual on the left", () => {
  expect(
    render(
      <Feature color="blue" label="foo" visual="bar" visualPosition="left">
        baz
      </Feature>,
    ).container.firstChild,
  ).toMatchSnapshot();
});
