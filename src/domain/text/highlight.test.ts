import { highlight } from "@testing-library/react";
import { it, expect } from "vitest";

it("highlights a word", () => {
  expect(highlightWords(<LinkedText>infinity</LinkedText>)).toMatchSnapshot();
});

it("highlights a highlighted word", () => {
  expect(
    highlightWords(<LinkedText words={["foo"]}>foo</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a highlighted capitalized word", () => {
  expect(
    highlightWords(<LinkedText words={["FOO"]}>foo</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a highlighted capitalized word in text", () => {
  expect(
    highlightWords(<LinkedText words={["foo"]}>FOO</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a non-link", () => {
  expect(highlightWords(<LinkedText>,</LinkedText>)).toMatchSnapshot();
});

it("highlights a link and a non-link", () => {
  expect(highlightWords(<LinkedText>infinity,</LinkedText>)).toMatchSnapshot();
});

it("highlights two words", () => {
  expect(
    highlightWords(<LinkedText>infinity dictionary</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a highlighted phrase", () => {
  expect(
    highlightWords(<LinkedText words={["foo bar"]}>foo bar</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a highlighted phrase in sentence", () => {
  expect(
    highlightWords(
      <LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>
    )
  ).toMatchSnapshot();
});

it("highlights two highlighted phrases", () => {
  expect(
    highlightWords(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>
    )
  ).toMatchSnapshot();
});

it("highlights a highlighted phrase with no space", () => {
  expect(
    highlightWords(<LinkedText words={["foo bar"]}>FooBar</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a highlighted phrase with a dash", () => {
  expect(
    highlightWords(<LinkedText words={["foo bar"]}>foo-bar</LinkedText>)
  ).toMatchSnapshot();
});

it("highlights a variant not highlighted", () => {
  expect(
    highlightWords(<LinkedText words={["apple"]}>apples</LinkedText>)
  ).toMatchSnapshot();
});
