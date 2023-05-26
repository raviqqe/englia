export interface WordSuggestionService {
  suggest: (input: string) => Promise<string[]>;
}
