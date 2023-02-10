import { expect, it } from "vitest";
import { removeAnnotations } from "./utilities";

it("removes an annotation", () => {
  expect(removeAnnotations("foo [bar] baz")).toBe("foo baz");
});
