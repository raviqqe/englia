import { type SavedWord } from "@dictionary/domain";
import { flatSlice } from "@raviqqe/loscore/async";
import {
  type AuthenticationController,
  type SearchHistoryRepository,
} from "~/infrastructure.js";

export class SearchHistoryLister {
  constructor(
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
      (await this.authenticationController.isSignedIn())
        ? Infinity
        : this.limit,
    );
  }
}
