import { IMeaning } from "./meaning";

export interface IWordDefinition {
  word: string;
  phonetic: string;
  meanings: IMeaning[];
}
