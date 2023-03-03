import { type IAttribute } from "./attribute.js";
import { type IPartOfSpeechDefinition } from "./part-of-speech-definition.js";

export interface IPartOfSpeech {
  attributes: IAttribute[];
  partOfSpeech: string;
  definitions: IPartOfSpeechDefinition[];
}
