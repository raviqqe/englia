import { type SummaryOptions, type WordDefinition } from "@dictionary/domain";

export interface SummaryGenerationService {
  generate: (
    word: string,
    definition: WordDefinition,
    options?: SummaryOptions,
  ) => AsyncIterable<string>;
}
