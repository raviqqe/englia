import type {
  AuthenticationController,
  SearchHistoryRepository,
} from "~/infrastructure.js";

export class AccountDeleter {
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

  public async delete(): Promise<void> {
    if (await this.authenticationController.isSignedIn()) {
      await this.remoteSearchHistoryRepository.delete();
      await this.authenticationController.deleteAccount();
    } else {
      await this.localSearchHistoryRepository.delete();
    }
  }
}
