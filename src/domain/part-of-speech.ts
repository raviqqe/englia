import { type Attribute } from "./attribute";
import { type PartOfSpeechDefinition } from "./part-of-speech-definition";

export interface PartOfSpeech {
  attributes: Attribute[];
  partOfSpeech: string;
  definitions: PartOfSpeechDefinition[];
}
