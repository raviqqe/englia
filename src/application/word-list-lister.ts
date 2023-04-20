import { flatSlice, defer } from "@raviqqe/hidash/dist/promise";
import { type SubscriptionChecker } from "./subscription-checker";
import { type WordList } from "@/domain";
import {
  type AuthenticationController,
  type WordListRepository,
} from "@/infrastructure";

export class WordListLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly wordListRepository: WordListRepository,
    private readonly limit: number
  ) {}

  public async *list(): AsyncIterable<WordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    for await (const lists of flatSlice(
      this.wordListRepository.list(),
      0,
      (await this.isUserSubscribed()) ? Infinity : this.limit
    )) {
      yield lists;
    }
  }
}
