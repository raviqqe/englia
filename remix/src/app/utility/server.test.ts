import { expect, it, vi } from "vitest";
import { limitRate } from "./server.js";

vi.mock("~/environment.js", () => ({
  apiAccessToken: "token",
  baseUrl: "https://foo.com",
}));

const createLimiter = (success: boolean) => ({
  limit: vi.fn(async () => ({ success })),
});

it("handles a request under a rate limit", async () => {
  const handle = vi.fn(async () => new Response("foo"));
  const request = new Request("https://foo.com/api/foo");

  const response = await limitRate(createLimiter(true), request, handle);

  expect(response.status).toBe(200);
  expect(await response.text()).toBe("foo");
  expect(handle).toHaveBeenCalledWith(request);
});

it("rejects a request over a rate limit", async () => {
  const handle = vi.fn(async () => new Response("foo"));

  expect(
    (
      await limitRate(
        createLimiter(false),
        new Request("https://foo.com/api/foo"),
        handle,
      )
    ).status,
  ).toBe(429);
  expect(handle).not.toHaveBeenCalled();
});

it("limits requests per client IP address", async () => {
  const limiter = createLimiter(true);

  await limitRate(
    limiter,
    new Request("https://foo.com/api/foo", {
      headers: { "cf-connecting-ip": "192.0.2.1" },
    }),
    async () => new Response(),
  );

  expect(limiter.limit).toHaveBeenCalledWith({ key: "192.0.2.1" });
});

it("limits requests without any client IP address", async () => {
  const limiter = createLimiter(true);

  await limitRate(
    limiter,
    new Request("https://foo.com/api/foo"),
    async () => new Response(),
  );

  expect(limiter.limit).toHaveBeenCalledWith({ key: "" });
});
