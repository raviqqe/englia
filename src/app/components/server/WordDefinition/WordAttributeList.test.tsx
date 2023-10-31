import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { WordAttributeList } from "./WordAttributeList.jsx";

it("renders no attribute", () => {
  expect(
    render(<WordAttributeList attributes={[]} />).container.firstChild,
  ).toMatchSnapshot();
});

it("renders an attribute", () => {
  expect(
    render(<WordAttributeList attributes={[{ name: "foo", values: [] }]} />)
      .container.firstChild,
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
    ).container.firstChild,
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
    ).container.firstChild,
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
    ).container.firstChild,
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
    ).container.firstChild,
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
    ).container.firstChild,
  ).toMatchSnapshot();
});
