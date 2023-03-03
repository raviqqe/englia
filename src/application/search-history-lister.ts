import { type SubscriptionChecker } from "./subscription-checker.js";
import { defer } from "@/domain/index.js";
import { type ISavedWord } from "@/domain/saved-word.js";
import {
  type IAuthenticationController,
  type ISearchHistoryRepository,
} from "@/infrastructure/index.js";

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
    let limit = (await this.isUserSubscribed())
      ? Infinity
      : this.searchHistoryLimit;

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
