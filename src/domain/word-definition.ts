import { IPartOfSpeech } from "./part-of-speech";

export interface IWordDefinition {
  word: string;
  attributes: string[];
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
