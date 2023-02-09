import { IAttribute } from "./attribute";
import { IPartOfSpeechDefinition } from "./part-of-speech-definition";

export interface IPartOfSpeech {
  attributes: IAttribute[];
  partOfSpeech: string;
  definitions: IPartOfSpeechDefinition[];
}
