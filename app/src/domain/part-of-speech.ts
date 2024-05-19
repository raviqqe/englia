import { type Attribute } from "./attribute.js";
import { type PartOfSpeechDefinition } from "./part-of-speech-definition.js";

export interface PartOfSpeech {
  attributes: Attribute[];
  partOfSpeech: string;
  definitions: PartOfSpeechDefinition[];
}
