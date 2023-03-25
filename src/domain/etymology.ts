import { type PartOfSpeech } from "./part-of-speech";

export interface Etymology {
  word: string;
  pronunciation: string | null;
  partsOfSpeech: PartOfSpeech[];
}
