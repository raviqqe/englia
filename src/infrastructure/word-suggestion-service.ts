export interface IWordSuggestionService {
  suggest: (input: string) => Promise<string[]>;
}
