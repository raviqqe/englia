export interface ExampleGenerationOptions {
  definition?: string;
  context?: string;
}

export interface ExampleGenerationService {
  generate: (
    word: string,
    options: ExampleGenerationOptions
  ) => AsyncIterable<string>;
}
