import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { DefinitionAttributeList } from "./DefinitionAttributeList";

it("renders no attribute", () => {
  expect(
    render(<DefinitionAttributeList attributes={[]} />).container.firstChild
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(
      <DefinitionAttributeList attributes={[{ name: "foo", value: null }]} />
    ).container.firstChild
  ).toMatchSnapshot();
});

it("renders two attributes", () => {
  expect(
    render(
      <DefinitionAttributeList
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
    render(
      <DefinitionAttributeList attributes={[{ name: "foo", value: "bar" }]} />
    ).container.firstChild
  ).toMatchSnapshot();
});
