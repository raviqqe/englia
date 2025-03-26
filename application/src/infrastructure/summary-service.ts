import { type WordDefinition } from "@dictionary/domain";

export interface SummaryGenerationService {
  generate: (
    definition: WordDefinition,
    languageCode: string,
  ) => AsyncIterable<string>;
}
