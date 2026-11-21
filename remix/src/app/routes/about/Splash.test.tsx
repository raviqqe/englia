import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import { Splash } from "./Splash.js";

vi.mock("~/main/client/client-api-client.js", () => ({
  clientApiClient: { suggestWords: async () => [] },
}));

it("renders children", () => {
  renderRouter(<Splash>foo</Splash>);

  expect(screen.getByText("foo")).toBeTruthy();
});

it("links to a web app", () => {
  renderRouter(<Splash>foo</Splash>);

  expect(
    screen.getByRole("link", { name: "Open Web App" }).getAttribute("href"),
  ).toBe("/definition");
});

it("links to apps", () => {
  renderRouter(<Splash>foo</Splash>);

  expect(
    screen.getByRole("link", { name: /Available on/ }).getAttribute("href"),
  ).toBe("/#apps");
});

it("suggests words to search", () => {
  renderRouter(<Splash>foo</Splash>);

  expect(
    configuration.about.suggestedWords.map((word) =>
      screen.getByRole("link", { name: word }).getAttribute("href"),
    ),
  ).toEqual(configuration.about.suggestedWords.map((word) => `/about/${word}`));
});

it("separates suggested words with spaces", () => {
  renderRouter(<Splash>foo</Splash>);

  expect(screen.getByText(/^Try:/).textContent).toBe(
    `Try: ${configuration.about.suggestedWords.join(" ")}`,
  );
});
