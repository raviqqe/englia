import { IPartOfSpeechDefinition } from "./part-of-speech-definition";

export interface IPartOfSpeech {
  partOfSpeech: string;
  definitions: IPartOfSpeechDefinition[];
}
