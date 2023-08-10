export interface WiktionaryPageFetcher {
  fetch(word: string): Promise<string | null>;
}
