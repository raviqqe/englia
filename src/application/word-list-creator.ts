import { type SubscriptionChecker } from "./subscription-checker";
import {  sanitizeName } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";
import { defer } from "@raviqqe/hidash";

export class WordListCreator {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly wordListRepository: IWordListRepository,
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
        `A number of word lists is limited to ${this.limit} for a free plan`
      );
    }

    await this.wordListRepository.create({
      name: sanitizeName(name),
      time: new Date(),
    });
  }
}
