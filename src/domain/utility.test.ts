import { expect, it } from "vitest";
import { formatJson } from "./utility.js";

it("formats JSON objects deterministically", () => {
  expect(formatJson(null)).toBe(null);
  expect(formatJson(true)).toBe(true);
  expect(formatJson(42)).toBe(42);
  expect(formatJson("foo")).toBe("foo");

  // eslint-disable-next-line sort-keys
  expect(Object.keys(formatJson({ foo: null, bar: null }))).toEqual([
    "bar",
    "foo",
  ]);
  expect(Object.keys(formatJson({ bar: null, foo: null }))).toEqual([
    "bar",
    "foo",
  ]);

  expect(
    // eslint-disable-next-line sort-keys
    Object.keys(formatJson({ foo: { foo: null, bar: null } }.foo)),
  ).toEqual(["bar", "foo"]);
  expect(
    Object.keys(formatJson({ foo: { bar: null, foo: null } }.foo)),
  ).toEqual(["bar", "foo"]);
});
