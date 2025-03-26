import { type WordDefinition } from "@dictionary/domain";

export interface SummaryGenerationService {
  generate: (
    definition: WordDefinition,
    locale: string,
  ) => AsyncIterable<string>;
}
