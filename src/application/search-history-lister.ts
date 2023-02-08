import { ISavedWord } from "@/domain/saved-word";
import {
  IAuthenticationController,
  ISearchHistoryRepository,
} from "@/infrastructure";
import { ICurrentUserRepository } from "@/infrastructure/current-user-repository";

export class SearchHistoryLister {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly currentUserRepository: ICurrentUserRepository,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository,
    private readonly searchHistoryLimit: number
  ) {}

  public async *list(): AsyncIterable<ISavedWord[]> {
    const signedIn = await this.authenticationController.isSignedIn();

    let limit =
      signedIn && (await this.currentUserRepository.get()).subscribed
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
