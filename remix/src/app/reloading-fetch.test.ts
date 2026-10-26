import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { reloadingFetch } from "./reloading-fetch.js";

const reload = vi.fn();
const request = new Request("https://englia.app/definition/foo.data");

beforeEach(() => {
  vi.stubGlobal("location", { reload });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it("returns a response", async () => {
  const response = new Response("foo");
  vi.spyOn(globalThis, "fetch").mockResolvedValue(response);

  expect(await reloadingFetch(request, { type: "manifest" })).toBe(response);
  expect(globalThis.fetch).toHaveBeenCalledWith(request);
  expect(reload).not.toHaveBeenCalled();
});

it("returns an error response", async () => {
  const response = new Response(null, { status: 500 });
  vi.spyOn(globalThis, "fetch").mockResolvedValue(response);

  expect(await reloadingFetch(request, { type: "manifest" })).toBe(response);
  expect(reload).not.toHaveBeenCalled();
});

it("reloads a page on a forbidden response", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(null, { status: 403 }),
  );
  const settle = vi.fn();

  void reloadingFetch(request, { type: "manifest" }).then(settle, settle);

  await vi.waitFor(() => expect(reload).toHaveBeenCalledOnce());
  await new Promise((resolve) => setTimeout(resolve));
  expect(settle).not.toHaveBeenCalled();
});
