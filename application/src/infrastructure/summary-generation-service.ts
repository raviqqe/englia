import { type WordDefinition } from "@dictionary/domain";

export interface SummaryGenerationService {
  generate: (
    word: string,
    definition: WordDefinition,
    locale: string,
  ) => AsyncIterable<string>;
}
