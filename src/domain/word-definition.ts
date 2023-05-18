import { type Attribute } from "./attribute.js";
import { type Etymology } from "./etymology.js";

export interface WordDefinition {
  etymologies: Etymology[];
}

const uncommonAttributeNames = ["obsolete", "rare", "sex"];

export const isDefinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(({ name }) =>
    uncommonAttributeNames.some((attribute) => name.startsWith(attribute))
  );
