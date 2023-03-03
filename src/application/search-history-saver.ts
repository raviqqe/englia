import {
  type IAuthenticationController,
  type ISearchHistoryRepository,
} from "@/infrastructure/index.js";

export class SearchHistorySaver {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository
  ) {}

  public async save(word: string): Promise<void> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    await repository.create(word);
  }
}
