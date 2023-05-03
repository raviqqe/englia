import { type Synonym } from "@/domain";
import { type ThesaurusService } from "@/infrastructure";

export class SynonymLister {
  constructor(private readonly service: ThesaurusService) {}

  public async *list(word: string): AsyncIterable<Synonym> {
    for await (const synonym of this.service.list(word)) {
      yield synonym;
    }
  }
}
