import type { WordList } from "@dictionary/domain";
import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListLister {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  public constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async *list(): AsyncIterable<WordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    yield* this.wordListRepository.list();
  }
}
