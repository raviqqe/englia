import { type WordList } from "@dictionary/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure.js";

export class WordListFinder {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly wordListRepository: WordListRepository,
  ) {}

  public async find(id: string): Promise<WordList | null> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    return this.wordListRepository.find(id);
  }
}
