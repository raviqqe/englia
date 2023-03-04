import { type IAttribute } from "./attribute";

export interface IPartOfSpeechDefinition {
  attributes: IAttribute[];
  description: string;
  examples: string[];
  subDefinitions: IPartOfSpeechDefinition[];
}
