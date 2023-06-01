import { type CanonicalFormFinder } from "./canonical-form-finder.js";
import {
  type WordEventRepository,
  type ExampleGenerationService,
} from "@/infrastructure.js";

export interface ExampleOptions {
  description?: string;
  partOfSpeech?: string;
}

export class ExampleLister {
  constructor(
    private readonly service: ExampleGenerationService,
    private readonly canonicalFormFinder: CanonicalFormFinder,
    private readonly eventRepository: WordEventRepository
  ) {}

  public async *list(
    word: string,
    options: ExampleOptions = {}
  ): AsyncIterable<string> {
    const canonicalForm = await this.canonicalFormFinder.find(word);

    if (!canonicalForm) {
      return;
    }

    await this.eventRepository.create(canonicalForm);

    yield* this.service.generate(word, options);
  }
}
