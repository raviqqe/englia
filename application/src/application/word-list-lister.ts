import { type WordList } from "@dictionary/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "~/infrastructure.js";

export class WordListLister {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  constructor(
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
