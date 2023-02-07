import { ISavedWord } from "@/domain/saved-word";
import {
  IAuthenticationController,
  ISearchHistoryRepository,
} from "@/infrastructure";

export class SearchHistoryLister {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository
  ) {}

  public async *list(): AsyncIterable<ISavedWord[]> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    for await (const words of repository.list()) {
      yield words;
    }
  }
}
