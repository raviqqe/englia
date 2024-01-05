import { beforeEach, it, expect, vi } from "vitest";
import { MemoryCache } from "./memory-cache.js";
import { IterableCache } from "./iterable-cache.js";
import { toArray } from "@raviqqe/loscore/async";

let cache: IterableCache<unknown>;

beforeEach(() => {
  cache = new IterableCache(new MemoryCache());
});

it("gets nothing", async () => {
  const list = vi.fn(async function* () {});

  expect(await toArray(cache.getOrSet("foo", list))).toEqual([]);
});

it("gets values", async () => {
  const list = vi.fn(async function* () {
    yield 1;
    yield 2;
    yield 3;
  });

  expect(await toArray(cache.getOrSet("foo", list))).toEqual([1, 2, 3]);
});

it("gets values twice", async () => {
  const list = vi.fn(async function* () {});

  expect(await toArray(cache.getOrSet("foo", list))).toEqual([]);
  expect(await toArray(cache.getOrSet("foo", list))).toEqual([]);
  expect(list).toHaveBeenCalledTimes(1);
});

it("gets values of different keys", async () => {
  const list = vi.fn(async function* () {});

  expect(await toArray(cache.getOrSet("foo", list))).toEqual([]);
  expect(await toArray(cache.getOrSet("bar", list))).toEqual([]);
  expect(list).toHaveBeenCalledTimes(2);
});

it("gets values of valid values", async () => {
  const list = vi.fn(async function* () {
    yield 1;
  });
  const test = (values: unknown[]) => values.length;

  expect(await toArray(cache.getOrSet("foo", list, test))).toEqual([1]);
  expect(await toArray(cache.getOrSet("foo", list, test))).toEqual([1]);
  expect(list).toHaveBeenCalledTimes(1);
});

it("gets values of invalid values", async () => {
  const list = vi.fn(async function* () {});
  const test = (values: unknown[]) => values.length;

  expect(await toArray(cache.getOrSet("foo", list, test))).toEqual([]);
  expect(await toArray(cache.getOrSet("foo", list, test))).toEqual([]);
  expect(list).toHaveBeenCalledTimes(2);
});
