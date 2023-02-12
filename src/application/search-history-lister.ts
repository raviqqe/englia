import { defer } from "@/domain";
import { ISavedWord } from "@/domain/saved-word";
import {
  IAuthenticationController,
  ISearchHistoryRepository,
} from "@/infrastructure";
import { SubscriptionChecker } from "./subscription-checker";

export class SearchHistoryLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check()
  );

  constructor(
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly authenticationController: IAuthenticationController,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository,
    private readonly searchHistoryLimit: number
  ) {}

  public async *list(): AsyncIterable<ISavedWord[]> {
    const signedIn = await this.authenticationController.isSignedIn();

    let limit = (await this.isUserSubscribed())
      ? Infinity
      : this.searchHistoryLimit;

    const repository = signedIn
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    for await (let words of repository.list()) {
      words = words.slice(0, limit);
      limit -= words.length;

      yield words;
    }
  }
}
