import { describe, expect, it } from "vitest";
import { buildKey } from "./utility.js";

describe(buildKey.name, () => {
  it("builds a key with no namespace", () => {
    expect(buildKey([], "a")).toBe("a");
  });

  it("builds a key with namespaces", () => {
    expect(buildKey(["a", "b"], "c")).toBe("a:b:c");
  });

  it("replaces spaces", () => {
    expect(buildKey([], "a b c")).toBe("a_b_c");
  });
});
