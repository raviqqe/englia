export interface Attribute {
  name: string;
  values: AttributeValue[];
}

export interface AttributeValue {
  attributes: Attribute[];
  value: string;
}

export const stringifyAttributes = (attributes: Attribute[]): string | null =>
  attributes.length
    ? "(" + attributes.map(stringifyAttribute).join("; ") + ")"
    : null;

const stringifyAttribute = (attribute: Attribute): string =>
  attribute.name +
  (attribute.values.length
    ? ": " +
      attribute.values
        .map(({ attributes, value }) =>
          [stringifyAttributes(attributes), value].filter(Boolean).join(" "),
        )
        .join(", ")
    : "");
