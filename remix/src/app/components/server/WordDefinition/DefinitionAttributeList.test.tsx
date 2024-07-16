import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { DefinitionAttributeList } from "./DefinitionAttributeList.jsx";

it("renders no attribute", () => {
  expect(
    render(<DefinitionAttributeList attributes={[]} />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(
      <DefinitionAttributeList attributes={[{ name: "foo", values: [] }]} />,
    ).container.firstChild,
  ).toMatchSnapshot();
});

it("renders two attributes", () => {
  expect(
    render(
      <DefinitionAttributeList
        attributes={[
          { name: "foo", values: [] },
          { name: "bar", values: [] },
        ]}
      />,
    ).container.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute with a value", () => {
  expect(
    render(
      <DefinitionAttributeList
        attributes={[
          { name: "foo", values: [{ attributes: [], value: "bar" }] },
        ]}
      />,
    ).container.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute with values", () => {
  expect(
    render(
      <DefinitionAttributeList
        attributes={[
          {
            name: "foo",
            values: [
              { attributes: [], value: "bar" },
              { attributes: [], value: "baz" },
            ],
          },
        ]}
      />,
    ).container.firstChild,
  ).toMatchSnapshot();
});
