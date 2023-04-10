export interface Attribute {
  name: string;
  values: AttributeValue[];
}

export interface AttributeValue {
  attributes: Attribute[];
  value: string;
}
