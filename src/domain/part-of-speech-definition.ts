export interface IPartOfSpeechDefinition {
  description: string;
  examples: string[];
  subDefinitions: IPartOfSpeechDefinition[];
}
