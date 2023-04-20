import { expect, it } from "vitest";
import { isDefiinitionCommon } from "./word-definition";
import { Attribute } from "./attribute";

const cases: [Attribute[], boolean][] = [
  [[], false] as [Attribute[], boolean],
  [[{ name: "obsolete", values: [] }], true],
];

for (const [attributes, common] of cases) {
  it("checks if a definition is common for attributes of ${JSON.stringify(attributes)}", () => {
    expect(isDefiinitionCommon(attributes)).toBe(common);
  });
}
