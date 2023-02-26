import { it, expect } from "vitest";
import { defer, formatJson, sleep } from "./utilities";

it("sleeps", async () => {
  await sleep(0);
});

it("defers a value", async () => {
  const callback = defer(async (x: number) => x);

  expect(await callback(1)).toBe(1);
  expect(await callback(2)).toBe(1);
  expect(await callback(3)).toBe(2);
  expect(await callback(4)).toBe(3);
});

it("formats JSON objects deterministically", () => {
  expect(formatJson(null)).toBe(null);
  expect(formatJson(true)).toBe(true);
  expect(formatJson(42)).toBe(42);
  expect(formatJson("foo")).toBe("foo");

  expect(Object.keys(formatJson({ foo: null, bar: null }))).toEqual([
    "bar",
    "foo",
  ]);
  expect(Object.keys(formatJson({ bar: null, foo: null }))).toEqual([
    "bar",
    "foo",
  ]);

  expect(
    Object.keys(formatJson({ foo: { foo: null, bar: null } }.foo))
  ).toEqual(["bar", "foo"]);
  expect(
    Object.keys(formatJson({ foo: { bar: null, foo: null } }.foo))
  ).toEqual(["bar", "foo"]);
});
