import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure.js";

export class WordListWordCreator {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly wordListRepository: WordListRepository,
  ) {}

  public async create(id: string, word: string): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    await this.wordListRepository.createWord(id, word);
    await this.wordListRepository.update(id, { time: new Date() });
  }
}
