import { type WordSearcher } from "@/infrastructure";

// TODO Cache results.
export class WordExistenceChecker {
  constructor(private readonly searcher: WordSearcher) {}

  public async check(word: string): Promise<boolean> {
    return !!(await this.searcher.search(word));
  }
}
