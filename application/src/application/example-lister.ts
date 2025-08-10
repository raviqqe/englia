import type {
  ExampleGenerationService,
  WordEventRepository,
} from "~/infrastructure.js";
import type { CanonicalFormFinder } from "./canonical-form-finder.js";
import type { WordVariantLister } from "./word-variant-lister.js";

export interface ExampleOptions {
  description?: string;
  partOfSpeech?: string;
}

export class ExampleLister {
  private readonly service: ExampleGenerationService;
  private readonly wordVariantLister: WordVariantLister;
  private readonly canonicalFormFinder: CanonicalFormFinder;
  private readonly eventRepository?: WordEventRepository;

  public constructor(
    service: ExampleGenerationService,
    wordVariantLister: WordVariantLister,
    canonicalFormFinder: CanonicalFormFinder,
    eventRepository?: WordEventRepository,
  ) {
    this.service = service;
    this.wordVariantLister = wordVariantLister;
    this.canonicalFormFinder = canonicalFormFinder;
    this.eventRepository = eventRepository;
  }

  public async *list(
    word: string,
    options: ExampleOptions = {},
  ): AsyncIterable<string> {
    const variants = await this.wordVariantLister.list(word);
    const canonicalForm = await this.canonicalFormFinder.find(word);

    if (!canonicalForm) {
      return;
    }

    void this.eventRepository?.create(canonicalForm);

    yield* this.service.generate(word, variants, options);
  }
}
