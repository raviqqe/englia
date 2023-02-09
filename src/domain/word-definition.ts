import { IPartOfSpeech } from "./part-of-speech";

export interface IWordDefinition {
  word: string;
  attributes: string | null;
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
