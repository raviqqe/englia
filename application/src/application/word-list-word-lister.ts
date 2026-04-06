import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListWordLister {
  readonly #authenticationController: AuthenticationController;
  readonly #wordListRepository: WordListRepository;

  constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.#authenticationController = authenticationController;
    this.#wordListRepository = wordListRepository;
  }

  async *list(id: string): AsyncIterable<string[]> {
    const signedIn = await this.#authenticationController.isSignedIn();

    if (!signedIn) {
      throw new Error("User is not signed in");
    }

    yield* this.#wordListRepository.listWords(id);
  }
}
