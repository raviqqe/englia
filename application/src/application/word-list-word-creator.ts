import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListWordCreator {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  public constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async create(id: string, word: string): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    await this.wordListRepository.createWord(id, word);
    await this.wordListRepository.update(id, { time: new Date() });
  }
}
