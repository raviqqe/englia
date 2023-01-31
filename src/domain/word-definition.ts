import { IPartOfSpeech } from "./part-of-speech";

export interface IWordDefinition {
  word: string;
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
