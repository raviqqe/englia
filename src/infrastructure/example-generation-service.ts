export interface ExampleGenerationService {
  generate: (
    word: string,
    context: string | null
  ) => Promise<ReadableStream<string>>;
}
