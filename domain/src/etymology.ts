import { type PartOfSpeech } from "./part-of-speech.js";

export interface Etymology {
  partsOfSpeech: PartOfSpeech[];
  pronunciation: string | null;
  word: string;
}
