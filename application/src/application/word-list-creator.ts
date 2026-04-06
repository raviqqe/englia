import { sanitizeName } from "@dictionary/domain";
import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListCreator {
  readonly #authenticationController: AuthenticationController;
  readonly #wordListRepository: WordListRepository;

  constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.#authenticationController = authenticationController;
    this.#wordListRepository = wordListRepository;
  }

  async create(name: string): Promise<void> {
    if (!(await this.#authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    await this.#wordListRepository.create({
      name: sanitizeName(name),
      time: new Date(),
    });
  }
}
