import { IPartOfSpeech } from "./part-of-speech.js";

export interface IEtymology {
  word: string;
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
