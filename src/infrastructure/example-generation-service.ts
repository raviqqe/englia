export interface ExampleGenerationOptions {
  definition?: string;
  partOfSpeech?: string;
}

export interface ExampleGenerationService {
  generate: (
    word: string,
    options: ExampleGenerationOptions
  ) => AsyncIterable<string>;
}
