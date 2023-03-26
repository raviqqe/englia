export interface WordsOfTheDayService {
  fetch: () => Promise<string[]>;
}
