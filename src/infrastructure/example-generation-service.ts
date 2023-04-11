export interface ExampleGenerationService {
  generate: (word: string, context: string) => Promise<ReadableStream>;
}
