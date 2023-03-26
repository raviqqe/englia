export interface WordsOfTheDayFetcher {
  fetch: (limit: number) => Promise<string[]>;
}
