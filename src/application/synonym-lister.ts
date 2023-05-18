import { type WordExistenceChecker } from "./word-existence-checker";
import { type Synonym } from "@/domain";
import { type ThesaurusService } from "@/infrastructure";

export class SynonymLister {
  constructor(
    private readonly service: ThesaurusService,
    private readonly existenceChecker: WordExistenceChecker
  ) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    for await (const synonym of this.service.list(word)) {
      if (await this.existenceChecker.check(synonym.word)) {
        yield synonym;
      }
    }
  }
}
