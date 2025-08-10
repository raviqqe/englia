import type {
  AuthenticationController,
  SearchHistoryRepository,
} from "~/infrastructure.js";

export class SearchHistorySaver {
  private readonly authenticationController: AuthenticationController;
  private readonly localSearchHistoryRepository: SearchHistoryRepository;
  private readonly remoteSearchHistoryRepository: SearchHistoryRepository;

  public constructor(
    authenticationController: AuthenticationController,
    localSearchHistoryRepository: SearchHistoryRepository,
    remoteSearchHistoryRepository: SearchHistoryRepository,
  ) {
    this.authenticationController = authenticationController;
    this.localSearchHistoryRepository = localSearchHistoryRepository;
    this.remoteSearchHistoryRepository = remoteSearchHistoryRepository;
  }

  public async save(word: string): Promise<void> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    await repository.create(word);
  }
}
