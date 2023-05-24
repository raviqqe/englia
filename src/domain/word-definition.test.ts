import { expect, it } from "vitest";
import { type Attribute } from "./attribute";
import { isDefinitionCommon } from "./word-definition";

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
  [[{ name: "biology", values: [] }], false],
];

for (const [attributes, common] of cases) {
  it(`checks if a definition is common for attributes of ${JSON.stringify(
    attributes
  )}`, () => {
    expect(isDefinitionCommon(attributes)).toBe(common);
  });
}
