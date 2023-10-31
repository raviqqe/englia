import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { LinkedText } from "./LinkedText.jsx";

it("renders a word", () => {
  expect(render(<LinkedText>infinity</LinkedText>).container).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    render(<LinkedText words={["foo"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word", () => {
  expect(
    render(<LinkedText words={["FOO"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word in text", () => {
  expect(
    render(<LinkedText words={["foo"]}>FOO</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a non-link", () => {
  expect(render(<LinkedText>,</LinkedText>).container).toMatchSnapshot();
});

it("renders a link and a non-link", () => {
  expect(
    render(<LinkedText>infinity,</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders two words", () => {
  expect(
    render(<LinkedText>infinity dictionary</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>foo bar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase in sentence", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>)
      .container,
  ).toMatchSnapshot();
});

it("renders two highlighted phrases", () => {
  expect(
    render(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>,
    ).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with no space", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>FooBar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with a dash", () => {
  expect(
    render(<LinkedText words={["foo bar"]}>foo-bar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a variant not highlighted", () => {
  expect(
    render(<LinkedText words={["apple"]}>apples</LinkedText>).container,
  ).toMatchSnapshot();
});
