import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListWordLister {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  public constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async *list(id: string): AsyncIterable<string[]> {
    const signedIn = await this.authenticationController.isSignedIn();

    if (!signedIn) {
      throw new Error("User is not signed in");
    }

    yield* this.wordListRepository.listWords(id);
  }
}
