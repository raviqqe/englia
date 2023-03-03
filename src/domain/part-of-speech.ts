import { IAttribute } from "./attribute.js";
import { IPartOfSpeechDefinition } from "./part-of-speech-definition.js";

export interface IPartOfSpeech {
  attributes: IAttribute[];
  partOfSpeech: string;
  definitions: IPartOfSpeechDefinition[];
}
