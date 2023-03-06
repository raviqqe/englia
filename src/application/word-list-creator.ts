import { type SubscriptionChecker } from "./subscription-checker";
import { defer, type IWordListInput } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";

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

  public async create(input: IWordListInput): Promise<void> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in");
    } else if (
      !(await this.isUserSubscribed()) &&
      (await this.wordListRepository.count()) >= this.limit
    ) {
      throw new Error(
        `A number of word lists is limited to ${this.limit} for a free plan`
      );
    } else if (!input.name.trim().length) {
      throw new Error("List name is empty");
    }

    await this.wordListRepository.create(input);
  }
}
