import { asyncChunkSlice, defer } from "@raviqqe/hidash";
import { type SubscriptionChecker } from "./subscription-checker";
import { type IWordList } from "@/domain";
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

  public async *list(): AsyncIterable<IWordList[]> {
    if (!(await this.authenticationController.isSignedIn())) {
      throw new Error("User is not signed in.");
    }

    for await (const lists of asyncChunkSlice(
      this.wordListRepository.list(),
      0,
      (await this.isUserSubscribed()) ? Infinity : this.limit
    )) {
      yield lists;
    }
  }
}
