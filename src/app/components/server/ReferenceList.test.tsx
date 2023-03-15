import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { ReferenceList } from "./ReferenceList";

it("renders", () => {
  expect(
    render(<ReferenceList word="apple" />).container.firstChild
  ).toMatchSnapshot();
});

it("renders with a word containing a space", () => {
  expect(
    render(<ReferenceList word="apple pen" />).container.firstChild
  ).toMatchSnapshot();
});
