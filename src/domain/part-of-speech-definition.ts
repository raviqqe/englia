import { type Attribute } from "./attribute";

export interface PartOfSpeechDefinition {
  attributes: Attribute[];
  description: string;
  examples: string[];
  subDefinitions: PartOfSpeechDefinition[];
}
