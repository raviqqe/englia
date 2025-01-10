import { expect, it } from "vitest";
import { LinkedText } from "./LinkedText.js";
import { renderRemix } from "~/app/utility/test.js";

it("renders a word", () => {
  expect(
    renderRemix(<LinkedText>infinity</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRemix(<LinkedText words={["foo"]}>foo</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word", () => {
  expect(
    renderRemix(<LinkedText words={["FOO"]}>foo</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word in text", () => {
  expect(
    renderRemix(<LinkedText words={["foo"]}>FOO</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a non-link", () => {
  expect(renderRemix(<LinkedText>,</LinkedText>).root).toMatchSnapshot();
});

it("renders a link and a non-link", () => {
  expect(
    renderRemix(<LinkedText>infinity,</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders two words", () => {
  expect(
    renderRemix(<LinkedText>infinity dictionary</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>foo bar</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase in sentence", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>)
      .root,
  ).toMatchSnapshot();
});

it("renders two highlighted phrases", () => {
  expect(
    renderRemix(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>,
    ).root,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with no space", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>FooBar</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with a dash", () => {
  expect(
    renderRemix(<LinkedText words={["foo bar"]}>foo-bar</LinkedText>).root,
  ).toMatchSnapshot();
});

it("renders a variant not highlighted", () => {
  expect(
    renderRemix(<LinkedText words={["apple"]}>apples</LinkedText>).root,
  ).toMatchSnapshot();
});
