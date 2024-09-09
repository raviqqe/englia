import { expect, it } from "vitest";
import { canonicalizeJson } from "./utility.js";

it("formats JSON objects deterministically", () => {
  expect(canonicalizeJson(null)).toBe(null);
  expect(canonicalizeJson(true)).toBe(true);
  expect(canonicalizeJson(42)).toBe(42);
  expect(canonicalizeJson("foo")).toBe("foo");

  // eslint-disable-next-line sort-keys, perfectionist/sort-objects
  expect(Object.keys(canonicalizeJson({ foo: null, bar: null }))).toEqual([
    "bar",
    "foo",
  ]);
  expect(Object.keys(canonicalizeJson({ bar: null, foo: null }))).toEqual([
    "bar",
    "foo",
  ]);

  expect(
    // eslint-disable-next-line sort-keys, perfectionist/sort-objects
    Object.keys(canonicalizeJson({ foo: { foo: null, bar: null } }.foo)),
  ).toEqual(["bar", "foo"]);
  expect(
    Object.keys(canonicalizeJson({ foo: { bar: null, foo: null } }.foo)),
  ).toEqual(["bar", "foo"]);
});
