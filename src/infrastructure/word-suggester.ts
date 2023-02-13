export interface IWordSuggester {
  suggest: (input: string) => Promise<string[]>;
}
