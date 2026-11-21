import { expect, it } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { LinkedText } from "./LinkedText.js";

it("renders a word", () => {
  expect(
    renderRouter(<LinkedText>infinity</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted word", () => {
  expect(
    renderRouter(<LinkedText words={["foo"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word", () => {
  expect(
    renderRouter(<LinkedText words={["FOO"]}>foo</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted capitalized word in text", () => {
  expect(
    renderRouter(<LinkedText words={["foo"]}>FOO</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a non-link", () => {
  expect(renderRouter(<LinkedText>,</LinkedText>).container).toMatchSnapshot();
});

it("renders a link and a non-link", () => {
  expect(
    renderRouter(<LinkedText>infinity,</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders two words", () => {
  expect(
    renderRouter(<LinkedText>infinity dictionary</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase", () => {
  expect(
    renderRouter(<LinkedText words={["foo bar"]}>foo bar</LinkedText>)
      .container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase in sentence", () => {
  expect(
    renderRouter(<LinkedText words={["foo bar"]}>apple foo bar pen</LinkedText>)
      .container,
  ).toMatchSnapshot();
});

it("renders two highlighted phrases", () => {
  expect(
    renderRouter(
      <LinkedText words={["foo bar", "baz blah"]}>foo bar baz blah</LinkedText>,
    ).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with no space", () => {
  expect(
    renderRouter(<LinkedText words={["foo bar"]}>FooBar</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted phrase with a dash", () => {
  expect(
    renderRouter(<LinkedText words={["foo bar"]}>foo-bar</LinkedText>)
      .container,
  ).toMatchSnapshot();
});

it("renders a variant not highlighted", () => {
  expect(
    renderRouter(<LinkedText words={["apple"]}>apples</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a word with links disabled", () => {
  expect(
    renderRouter(<LinkedText linkDisabled>infinity</LinkedText>).container,
  ).toMatchSnapshot();
});

it("renders a highlighted word in text with links disabled", () => {
  expect(
    renderRouter(
      <LinkedText linkDisabled words={["foo"]}>
        apple foo pen
      </LinkedText>,
    ).container,
  ).toMatchSnapshot();
});
