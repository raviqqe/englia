import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { LinkedText } from "./LinkedText";

it("renders a link", () => {
  expect(render(<LinkedText>infinity</LinkedText>).container).toMatchSnapshot();
});

it("renders a highlighted link", () => {
  expect(
    render(<LinkedText words={["foo"]}>foo</LinkedText>).container
  ).toMatchSnapshot();
});

it("renders a non-link", () => {
  expect(render(<LinkedText>,</LinkedText>).container).toMatchSnapshot();
});

it("renders a link and a non-link", () => {
  expect(
    render(<LinkedText>infinity,</LinkedText>).container
  ).toMatchSnapshot();
});

it("renders two links", () => {
  expect(
    render(<LinkedText>infinity dictionary</LinkedText>).container
  ).toMatchSnapshot();
});

it("renders a highlighted phrase", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>foo bar</LinkedText>).container
  ).toMatchSnapshot();
});

it("renders a highlighted phrase in sentence", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>)
      .container
  ).toMatchSnapshot();
});

it("renders two highlighted phrases", () => {
  expect(
    render(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>
    ).container
  ).toMatchSnapshot();
});
