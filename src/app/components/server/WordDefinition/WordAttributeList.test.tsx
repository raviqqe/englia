import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { WordAttributeList } from "./WordAttributeList";

it("renders no attribute", () => {
  expect(
    render(<WordAttributeList attributes={[]} />).container.firstChild
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(<WordAttributeList attributes={[{ name: "foo", value: null }]} />)
      .container.firstChild
  ).toMatchSnapshot();
});

it("renders two attributes", () => {
  expect(
    render(
      <WordAttributeList
        attributes={[
          { name: "foo", value: null },
          { name: "bar", value: null },
        ]}
      />
    ).container.firstChild
  ).toMatchSnapshot();
});

it("renders an attribute with a value", () => {
  expect(
    render(<WordAttributeList attributes={[{ name: "foo", value: "bar" }]} />)
      .container.firstChild
  ).toMatchSnapshot();
});
