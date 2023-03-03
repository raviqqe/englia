import { type IAttribute } from "./attribute";
import { type IPartOfSpeechDefinition } from "./part-of-speech-definition";

export interface IPartOfSpeech {
  attributes: IAttribute[];
  partOfSpeech: string;
  definitions: IPartOfSpeechDefinition[];
}
