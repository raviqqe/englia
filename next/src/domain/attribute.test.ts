import { it, expect } from "vitest";
import { type Attribute, stringifyAttributes } from "./attribute.js";

for (const [attributes, text] of [
  [[], null],
  [[{ name: "foo", values: [] }], "(foo)"],
  [
    [
      { name: "foo", values: [] },
      { name: "bar", values: [] },
    ],
    "(foo; bar)",
  ],
  [[{ name: "foo", values: [{ attributes: [], value: "bar" }] }], "(foo: bar)"],
  [
    [
      {
        name: "foo",
        values: [
          { attributes: [], value: "bar" },
          { attributes: [], value: "baz" },
        ],
      },
    ],
    "(foo: bar, baz)",
  ],
  [
    [
      {
        name: "foo",
        values: [{ attributes: [{ name: "baz", values: [] }], value: "bar" }],
      },
    ],
    "(foo: (baz) bar)",
  ],
  [
    [
      {
        name: "foo",
        values: [
          {
            attributes: [
              { name: "baz", values: [{ attributes: [], value: "qux" }] },
            ],
            value: "bar",
          },
        ],
      },
    ],
    "(foo: (baz: qux) bar)",
  ],
] satisfies [Attribute[], string | null][]) {
  it(`stringify attributes of ${JSON.stringify(text)}`, () => {
    expect(stringifyAttributes(attributes)).toBe(text);
  });
}
