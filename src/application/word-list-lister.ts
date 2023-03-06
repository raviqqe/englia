import { type SubscriptionChecker } from "./subscription-checker";
import { defer, IWordList } from "@/domain";
import {
  type IAuthenticationController,
  type ISearchHistoryRepository,
} from "@/infrastructure";

export class WordListLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly authenticationController: IAuthenticationController,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository,
    private readonly limit: number
  ) {}

  public async *list(): AsyncIterable<IWordList[]> {
    if (await this.authenticationController.isSignedIn()) {
      throw new Error("User not signed in");
    }
    let limit = (await this.isUserSubscribed()) ? Infinity : this.limit;

    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    for await (let words of repository.list()) {
      words = words.slice(0, limit);
      limit -= words.length;

      yield words;
    }
  }
}
