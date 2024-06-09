import { type Attribute } from "./attribute.js";
import { type Quotation } from "./quotation.js";

export interface PartOfSpeechDefinition {
  attributes: Attribute[];
  description: string;
  examples: string[];
  quotations: Quotation[];
  subDefinitions: PartOfSpeechDefinition[];
}
