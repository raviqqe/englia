import { type IWordList } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";

export class WordListFinder {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly wordListRepository: IWordListRepository
  ) {}

  public async find(id: string): Promise<IWordList | null> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    return this.wordListRepository.find(id);
  }
}
