export interface WordsOfTheDayFetcher {
  fetch: () => Promise<string[]>;
}
