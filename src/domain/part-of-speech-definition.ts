import { type Attribute } from "./attribute";
import { Quotation } from "./quotation";

export interface PartOfSpeechDefinition {
  attributes: Attribute[];
  description: string;
  examples: string[];
  quotations: Quotation[];
  subDefinitions: PartOfSpeechDefinition[];
}
