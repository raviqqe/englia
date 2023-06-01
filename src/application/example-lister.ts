import { type CanonicalFormFinder } from "./canonical-form-finder.js";
import { type WordExistenceChecker } from "./word-existence-checker.js";
import {
  type WordEventRepository,
  type ThesaurusService,
} from "@/infrastructure.js";

export class ExampleLister {
  constructor(
    private readonly service: ThesaurusService,
    private readonly existenceChecker: WordExistenceChecker,
    private readonly canonicalFormFinder: CanonicalFormFinder,
    private readonly eventRepository: WordEventRepository
  ) {}

  public async *list(word: string): AsyncIterable<string> {
    const canonicalForm = await this.canonicalFormFinder.find(word);

    if (!canonicalForm) {
      return;
    }

    await this.eventRepository.create(canonicalForm);

    for await (const synonym of this.service.list(word)) {
      if (await this.existenceChecker.check(synonym.word)) {
        yield synonym;
      }
    }
  }
}
