import { type SubscriptionChecker } from "./subscription-checker";
import { defer, type IWordList } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";

export class WordListLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly wordListRepository: IWordListRepository,
    private readonly limit: number
  ) {}

  public async find(id: string): AsyncIterable<IWordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    }

    return this.wordListRepository.find(id);
  }
}
