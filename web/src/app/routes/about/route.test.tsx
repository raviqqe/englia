import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import Route from "./route.js";

vi.mock("~/environment.js", () => ({
  apiAccessToken: "token",
  baseUrl: "https://foo.com",
}));

vi.mock("~/main/client/client-api-client.js", () => ({
  clientApiClient: { suggestWords: async () => [] },
}));

it("renders a single first-level heading", () => {
  renderRouter(<Route />);

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Discover, Grasp, Expand Vocabulary",
  );
});

it("renders a single link to get started", () => {
  renderRouter(<Route />);

  expect(screen.getByText("Get Started").getAttribute("href")).toBe(
    "/definition",
  );
});

it("renders a single search input", () => {
  renderRouter(<Route />);

  expect(screen.getByPlaceholderText(/Type/)).toBeTruthy();
});

it("renders a single search button", () => {
  renderRouter(<Route />);

  expect(screen.getByText("Search")).toBeTruthy();
});

it("renders a single link to view a word in a web app", () => {
  renderRouter(<Route />);

  expect(screen.getByText(/^view in .*$/i).getAttribute("href")).toBe(
    `/definition/${configuration.defaultWord}`,
  );
});

it("renders app badges once", () => {
  renderRouter(<Route />);

  expect(
    ["Web", "Android", "iOS", "Windows"].map(
      (name) => screen.getAllByRole("link", { name }).length,
    ),
  ).toEqual([1, 1, 1, 1]);
});

it("links to sections in a page", () => {
  renderRouter(<Route />);

  expect(
    screen
      .getAllByRole("link")
      .flatMap((link) => link.getAttribute("href")?.match(/#(.+)$/)?.[1] ?? [])
      .map((id) => !!document.getElementById(id)),
  ).toEqual([true, true, true]);
});

it("links to a feedback page", () => {
  renderRouter(<Route />);

  expect(
    screen.getByRole("link", { name: "Feedback" }).getAttribute("href"),
  ).toBe(configuration.feedbackUrl);
});

it("links to a GitHub repository", () => {
  renderRouter(<Route />);

  expect(
    screen.getByRole("link", { name: "GitHub" }).getAttribute("href"),
  ).toBe(configuration.repositoryUrl);
});

it("prefetches no word page in a viewport but a viewed word", () => {
  renderRouter(<Route />);

  expect(
    vi
      .mocked(IntersectionObserver)
      .mock.instances.flatMap((observer) =>
        vi
          .mocked(observer.observe)
          .mock.calls.map(([element]) => element.getAttribute("href")),
      )
      .filter((href) => href?.match(/^\/(about|definition)\//)),
  ).toEqual([`/definition/${configuration.defaultWord}`]);
});
