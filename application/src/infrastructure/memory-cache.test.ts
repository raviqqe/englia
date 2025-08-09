import { beforeEach, expect, it, vi } from "vitest";
import type { Cache } from "./cache.js";
import { MemoryCache } from "./memory-cache.js";

let cache: Cache<unknown>;

beforeEach(() => {
  cache = new MemoryCache();
});

it("gets nothing", async () => {
  expect(await cache.get("")).toBe(undefined);
});

it("gets a value", async () => {
  await cache.set("foo", 42);

  expect(await cache.get("foo")).toBe(42);
});

it("gets or sets null", async () => {
  expect(await cache.getOrSet("foo", async () => null)).toBe(null);
  expect(await cache.get("foo")).toBe(null);
});

it("gets or sets a value", async () => {
  expect(await cache.getOrSet("foo", async () => 42)).toBe(42);
  expect(await cache.get("foo")).toBe(42);
});

it("gets or sets a falsy value", async () => {
  const getValue = vi.fn(async () => false);

  expect(await cache.getOrSet("foo", getValue)).toBe(false);
  expect(await cache.getOrSet("foo", getValue)).toBe(false);
  expect(getValue).toHaveBeenCalledOnce();
});
