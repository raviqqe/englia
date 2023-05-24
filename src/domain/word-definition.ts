import { type Attribute } from "./attribute";
import { type Etymology } from "./etymology";

export interface WordDefinition {
  etymologies: Etymology[];
}

const uncommonAttributeNames = ["archaic", "obsolete", "slang", "rare", "sex"];

export const isDefinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(({ name }) =>
    uncommonAttributeNames.some((attribute) => name.startsWith(attribute))
  );
