import { IMeaningDefinition } from "./meaning-definition";

export interface IMeaning {
  partOfSpeech: string;
  definitions: IMeaningDefinition[];
}
