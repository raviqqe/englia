import type { WordList } from "@dictionary/domain";
import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListFinder {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  public constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async find(id: string): Promise<WordList | null> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    return this.wordListRepository.find(id);
  }
}
