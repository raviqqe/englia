import { type Attribute } from "./attribute";
import { type Etymology } from "./etymology";

export interface WordDefinition {
  etymologies: Etymology[];
}

const uncommonAttributePrefixes = [
  "archaic",
  "obsolete",
  "slang",
  "rare",
  "sex",
];
const uncommonAttributeSuffixes = ["ology"];

export const isDefinitionCommon = (attributes: Attribute[]): boolean =>
  !attributes.some(
    ({ name }) =>
      uncommonAttributePrefixes.some((prefix) => name.startsWith(prefix)) ||
      uncommonAttributeSuffixes.some((suffix) => name.endsWith(suffix))
  );
