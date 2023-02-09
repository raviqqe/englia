import { IAttribute } from "./attribute";
import { IPartOfSpeech } from "./part-of-speech";

export interface IWordDefinition {
  word: string;
  attributes: IAttribute[];
  pronunciation: string | null;
  partsOfSpeech: IPartOfSpeech[];
}
