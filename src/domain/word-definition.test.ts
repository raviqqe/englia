import { expect, it } from "vitest";
import { isDefiinitionCommon } from "./word-definition";
import { Attribute } from "./attribute";

const cases: [Attribute[], boolean][] = [
  [[], true] as [Attribute[], boolean],
  [[{ name: "foo", values: [] }], true],
  [[{ name: "obsolete", values: [] }], false],
  [
    [
      { name: "foo", values: [] },
      { name: "obsolete", values: [] },
    ],
    false,
  ],
];

for (const [attributes, common] of cases) {
  it(`checks if a definition is common for attributes of ${JSON.stringify(
    attributes
  )}`, () => {
    expect(isDefiinitionCommon(attributes)).toBe(common);
  });
}
