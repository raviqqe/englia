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

  public async list(): Promise<AsyncIterator<ISavedWord[], void>> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    return repository.list();
  }
}
