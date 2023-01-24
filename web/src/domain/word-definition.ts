import { IMeaning } from "./meaning";

export interface IWordDefinition {
  word: string;
  phonetic: string | null;
  meanings: IMeaning[];
}
