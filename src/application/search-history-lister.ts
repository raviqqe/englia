import { asyncChunkSlice, defer } from "@raviqqe/hidash";
import { type SubscriptionChecker } from "./subscription-checker";
import { type ISavedWord } from "@/domain";
import {
  type IAuthenticationController,
  type ISearchHistoryRepository,
} from "@/infrastructure";

export class SearchHistoryLister {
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

  public async *list(): AsyncIterable<ISavedWord[]> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    for await (const words of asyncChunkSlice(
      repository.list(),
      0,
      (await this.isUserSubscribed()) ? Infinity : this.limit
    )) {
      yield words;
    }
  }
}
