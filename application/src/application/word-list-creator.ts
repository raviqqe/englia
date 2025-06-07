import { sanitizeName } from "@dictionary/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "~/infrastructure.js";

export class WordListCreator {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async create(name: string): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    await this.wordListRepository.create({
      name: sanitizeName(name),
      time: new Date(),
    });
  }
}
