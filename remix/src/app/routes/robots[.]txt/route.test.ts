import { expect, it, vi } from "vitest";
import { loader } from "./route.js";

vi.mock("~/environment.js", () => ({ baseUrl: "https://foo.com" }));

it("renders policies", async () => {
  expect(await loader().text()).toMatchSnapshot();
});

it("sets a content type", () => {
  expect(loader().headers.get("content-type")).toBe("text/plain");
});
