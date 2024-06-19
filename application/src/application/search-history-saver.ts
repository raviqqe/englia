import {
  type AuthenticationController,
  type SearchHistoryRepository,
} from "@/infrastructure.js";

export class SearchHistorySaver {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly localSearchHistoryRepository: SearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: SearchHistoryRepository,
  ) {}

  public async save(word: string): Promise<void> {
    const repository = (await this.authenticationController.isSignedIn())
      ? this.remoteSearchHistoryRepository
      : this.localSearchHistoryRepository;

    await repository.create(word);
  }
}
