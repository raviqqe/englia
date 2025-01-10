import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { WordAttributeList } from "./WordAttributeList.js";

it("renders no attribute", () => {
  expect(
    render(<WordAttributeList attributes={[]} />).root.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(<WordAttributeList attributes={[{ name: "foo", values: [] }]} />)
      .root.firstChild,
  ).toMatchSnapshot();
});

it("renders two attributes", () => {
  expect(
    render(
      <WordAttributeList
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
      <WordAttributeList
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
      <WordAttributeList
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

it("renders an attribute with a value with an attribute", () => {
  expect(
    render(
      <WordAttributeList
        attributes={[
          {
            name: "foo",
            values: [
              {
                attributes: [{ name: "bar", values: [] }],
                value: "baz",
              },
            ],
          },
        ]}
      />,
    ).root.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute with a value with attributes", () => {
  expect(
    render(
      <WordAttributeList
        attributes={[
          {
            name: "foo",
            values: [
              {
                attributes: [
                  { name: "bar", values: [] },
                  { name: "baz", values: [] },
                ],
                value: "blah",
              },
            ],
          },
        ]}
      />,
    ).root.firstChild,
  ).toMatchSnapshot();
});
