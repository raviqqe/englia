import { type PartOfSpeech } from "./part-of-speech.js";

export interface Etymology {
  word: string;
  pronunciation: string | null;
  partsOfSpeech: PartOfSpeech[];
}
