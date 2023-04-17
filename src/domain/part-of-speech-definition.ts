import { type Attribute } from "./attribute";

export interface PartOfSpeechDefinition {
  attributes: Attribute[];
  description: string;
  // TODO Rename this field quotations.
  examples: string[];
  subDefinitions: PartOfSpeechDefinition[];
}
