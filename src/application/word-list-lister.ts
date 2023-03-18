import { type SubscriptionChecker } from "./subscription-checker";
import {  type IWordList } from "@/domain";
import {
  type IAuthenticationController,
  type IWordListRepository,
} from "@/infrastructure";
import { defer } from "@raviqqe/hidash";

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

  public async *list(): AsyncIterable<IWordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    let limit = (await this.isUserSubscribed()) ? Infinity : this.limit;

    for await (let lists of this.wordListRepository.list()) {
      lists = lists.slice(0, limit);
      limit -= lists.length;

      yield lists;
    }
  }
}
