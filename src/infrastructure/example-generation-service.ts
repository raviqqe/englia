export interface ExampleGenerationService {
  generate: (word: string, context: string | null) => AsyncIterable<string>;
}
