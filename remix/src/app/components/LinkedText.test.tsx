import { it, expect } from "vitest";
import { LinkedText } from "./LinkedText.jsx";
import { renderRemix } from "~/app/utility/test.js";

it("renders a word", () => {
  expect(
    renderRemix(<LinkedText>infinity</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRemix(<LinkedText words={["foo"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word", () => {
  expect(
    renderRemix(<LinkedText words={["FOO"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word in text", () => {
  expect(
    renderRemix(<LinkedText words={["foo"]}>FOO</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a non-link", () => {
  expect(renderRemix(<LinkedText>,</LinkedText>).container).toMatchSnapshot();
});

it("renders a link and a non-link", () => {
  expect(
    renderRemix(<LinkedText>infinity,</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders two words", () => {
  expect(
    renderRemix(<LinkedText>infinity dictionary</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>foo bar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase in sentence", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>)
      .container,
  ).toMatchSnapshot();
});

it("renders two highlighted phrases", () => {
  expect(
    renderRemix(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>,
    ).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with no space", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>FooBar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with a dash", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>foo-bar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a variant not highlighted", () => {
  expect(
    renderRemix(<LinkedText words={["apple"]}>apples</LinkedText>).container,
  ).toMatchSnapshot();
});
