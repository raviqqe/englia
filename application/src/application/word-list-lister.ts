import { type WordList } from "@dictionary/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "~/infrastructure.js";

export class WordListLister {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly wordListRepository: WordListRepository,
  ) {}

  public async *list(): AsyncIterable<WordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    yield* this.wordListRepository.list();
  }
}
