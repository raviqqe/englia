import { type WordList } from "@/domain.js";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure.js";

export class WordListLister {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly wordListRepository: WordListRepository
  ) {}

  public async *list(): AsyncIterable<WordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    for await (const lists of this.wordListRepository.list()) {
      yield lists;
    }
  }
}
