import { sanitizeName, type IWordListUpdate } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";

export class WordListUpdater {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly wordListRepository: IWordListRepository
  ) {}

  public async update(
    id: string,
    update: Partial<IWordListUpdate>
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
