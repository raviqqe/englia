import { expect, it, vi } from "vitest";
import { FetchHttpClient } from "./fetch-http-client.js";
import { HttpError } from "./http-error.js";

it("fetches a URL", async () => {
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response());

  await new FetchHttpClient().fetch("https://foo.com");

  expect(fetch).toHaveBeenCalledWith("https://foo.com", { headers: {} });
});

it("attaches default headers to a request", async () => {
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response());

  await new FetchHttpClient({ authorization: "Bearer token" }).fetch(
    "https://foo.com",
  );

  expect(fetch).toHaveBeenCalledWith("https://foo.com", {
    headers: { authorization: "Bearer token" },
  });
});

it("overrides default headers with request headers", async () => {
  const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response());

  await new FetchHttpClient({ authorization: "Bearer token" }).fetch(
    "https://foo.com",
    { headers: { authorization: "Bearer other" } },
  );

  expect(fetch).toHaveBeenCalledWith("https://foo.com", {
    headers: { authorization: "Bearer other" },
  });
});

it("throws an error on an error status", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(null, { status: 404 }),
  );

  await expect(new FetchHttpClient().fetch("https://foo.com")).rejects.toThrow(
    HttpError,
  );
});
