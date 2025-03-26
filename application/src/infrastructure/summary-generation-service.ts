export interface SummaryGenerationService {
  generate: (word: string, languageCode: string) => AsyncIterable<string>;
}
