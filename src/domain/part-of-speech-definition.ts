export interface PartOfSpeechDefinition {
  description: string;
  examples: string[];
  subDefinitions: PartOfSpeechDefinition[];
}
