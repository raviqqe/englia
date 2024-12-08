import { type ThesaurusWord } from "@dictionary/domain";
import { type CanonicalFormFinder } from "./canonical-form-finder.js";
import { type WordExistenceChecker } from "./word-existence-checker.js";
import { type ThesaurusService } from "~/infrastructure.js";

export class ThesaurusWordLister {
  constructor(
    private readonly service: ThesaurusService,
    private readonly existenceChecker: WordExistenceChecker,
    private readonly canonicalFormFinder: CanonicalFormFinder,
  ) {}

  public async *list(word: string): AsyncIterable<ThesaurusWord> {
    const canonicalForm = await this.canonicalFormFinder.find(word);

    if (!canonicalForm) {
      return;
    }

    for await (const synonym of this.service.list(word)) {
      if (await this.existenceChecker.check(synonym.word)) {
        yield synonym;
      }
    }
  }
}
