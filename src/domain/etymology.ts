import { IPartOfSpeech } from "./part-of-speech";

export interface IEtymology {
  word: string;
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
