import { type SavedWord } from "@dictionary/domain";
import { flatSlice, defer } from "@raviqqe/loscore/async";
import { type SubscriptionChecker } from "./subscription-checker.js";
import {
  type AuthenticationController,
  type SearchHistoryRepository,
} from "@/infrastructure.js";

export class SearchHistoryLister {
  private readonly isUserSubscribed = defer(() =>
    this.subscriptionChecker.check(),
  );

  constructor(
    private readonly subscriptionChecker: SubscriptionChecker,
    private readonly authenticationController: AuthenticationController,
    private readonly localSearchHistoryRepository: SearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: SearchHistoryRepository,
    private readonly limit: number,
  ) {}

  public async *list(): AsyncIterable<SavedWord[]> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    yield* flatSlice(
      repository.list(),
      0,
      (await this.isUserSubscribed()) ? Infinity : this.limit,
    );
  }
}
