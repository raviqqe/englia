import configuration from "@dictionary/application/configuration";
import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderRouter } from "~/app/utility/test.js";
import Route from "./route.js";

vi.mock("~/main/client/client-api-client.js", () => ({
  clientApiClient: { suggestWords: async () => [] },
}));

it("renders a single first-level heading", () => {
  renderRouter(<Route />);

  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Discover, Grasp, Expand Vocabulary",
  );
});

describe("elements that integration tests find by their texts", () => {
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
      .filter((path) => path?.match(/^\/(about|definition)\//)),
  ).toEqual([`/definition/${configuration.defaultWord}`]);
});
