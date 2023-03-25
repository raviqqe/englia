export interface WordSuggester {
  suggest: (input: string) => Promise<string[]>;
}
