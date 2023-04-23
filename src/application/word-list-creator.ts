import { defer } from "@raviqqe/hidash/promise.js";
import { type SubscriptionChecker } from "./subscription-checker";
import { sanitizeName } from "@/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure";

export class WordListCreator {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly wordListRepository: WordListRepository,
    private readonly limit: number
  ) {}

  public async create(name: string): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    } else if (
      !(await this.isUserSubscribed()) &&
      (await this.wordListRepository.count()) >= this.limit
    ) {
      throw new Error(
        `The number of word lists is limited to ${this.limit} for a guest account.`
      );
    }

    await this.wordListRepository.create({
      name: sanitizeName(name),
      time: new Date(),
    });
  }
}
