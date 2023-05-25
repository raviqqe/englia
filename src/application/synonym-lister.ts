import { type WordExistenceChecker } from "./word-existence-checker.js";
import { type Synonym } from "@/domain.js";
import { type ThesaurusService } from "@/infrastructure.js";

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
