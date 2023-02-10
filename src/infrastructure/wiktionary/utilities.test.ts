import { expect, it } from "vitest";
import { removeAnnotations } from "./utilities";

it("removes an annotation", () => {
  expect(removeAnnotations("foo [bar] baz")).toBe("foo  baz");
});

it("removes an annotation without square brackets", () => {
  expect(removeAnnotations("foo [bar]] baz")).toBe("foo ] baz");
});

it("removes annotations", () => {
  expect(removeAnnotations("foo [bar] [baz] blah")).toBe("foo   blah");
});
