import type { ThesaurusWord } from "@dictionary/domain";
import type { ThesaurusService } from "~/infrastructure.js";
import type { CanonicalFormFinder } from "./canonical-form-finder.js";
import type { WordExistenceChecker } from "./word-existence-checker.js";

export class ThesaurusWordLister {
  private readonly service: ThesaurusService;
  private readonly existenceChecker: WordExistenceChecker;
  private readonly canonicalFormFinder: CanonicalFormFinder;

  public constructor(
    service: ThesaurusService,
    existenceChecker: WordExistenceChecker,
    canonicalFormFinder: CanonicalFormFinder,
  ) {
    this.service = service;
    this.existenceChecker = existenceChecker;
    this.canonicalFormFinder = canonicalFormFinder;
  }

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
