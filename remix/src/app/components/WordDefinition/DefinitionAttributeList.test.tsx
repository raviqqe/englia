import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { DefinitionAttributeList } from "./DefinitionAttributeList.js";

it("renders no attribute", () => {
  expect(
    render(<DefinitionAttributeList attributes={[]} />).root.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(
      <DefinitionAttributeList attributes={[{ name: "foo", values: [] }]} />,
    ).root.firstChild,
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
    ).root.firstChild,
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
    ).root.firstChild,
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
    ).root.firstChild,
  ).toMatchSnapshot();
});
