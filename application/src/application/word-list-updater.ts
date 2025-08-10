import { sanitizeName, type WordListUpdate } from "@dictionary/domain";
import type {
  AuthenticationController,
  WordListRepository,
} from "~/infrastructure.js";

export class WordListUpdater {
  private readonly authenticationController: AuthenticationController;
  private readonly wordListRepository: WordListRepository;

  public constructor(
    authenticationController: AuthenticationController,
    wordListRepository: WordListRepository,
  ) {
    this.authenticationController = authenticationController;
    this.wordListRepository = wordListRepository;
  }

  public async update(
    id: string,
    update: Partial<WordListUpdate>,
  ): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    await this.wordListRepository.update(id, {
      ...update,
      ...(typeof update.name === "string"
        ? { name: sanitizeName(update.name) }
        : {}),
    });
  }
}
