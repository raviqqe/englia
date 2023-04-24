import { type WordList } from "@/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure";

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
