import type { SavedWord } from "@dictionary/domain";
import { flatSlice } from "@raviqqe/loscore/async";
import type {
  AuthenticationController,
  SearchHistoryRepository,
} from "~/infrastructure.js";

export class SearchHistoryLister {
  private readonly authenticationController: AuthenticationController;
  private readonly localSearchHistoryRepository: SearchHistoryRepository;
  private readonly remoteSearchHistoryRepository: SearchHistoryRepository;
  private readonly limit: number;

  public constructor(
    authenticationController: AuthenticationController,
    localSearchHistoryRepository: SearchHistoryRepository,
    remoteSearchHistoryRepository: SearchHistoryRepository,
    limit: number,
  ) {
    this.authenticationController = authenticationController;
    this.localSearchHistoryRepository = localSearchHistoryRepository;
    this.remoteSearchHistoryRepository = remoteSearchHistoryRepository;
    this.limit = limit;
  }

  public async *list(): AsyncIterable<SavedWord[]> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    yield* flatSlice(
      repository.list(),
      0,
      (await this.authenticationController.isSignedIn())
        ? Number.POSITIVE_INFINITY
        : this.limit,
    );
  }
}
