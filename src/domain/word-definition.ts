import { type Attribute } from "./attribute";
import { type Etymology } from "./etymology";

export interface WordDefinition {
  etymologies: Etymology[];
}

const uncommonAttributeNames = ["obsolete", "rare", "sex"];

export const isDefiinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(({ name }) =>
    uncommonAttributeNames.some((attribute) => name.startsWith(attribute))
  );
