import {
  type AuthenticationController,
  type SearchHistoryRepository,
} from "@/infrastructure.js";

export class AccountDeleter {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly localSearchHistoryRepository: SearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: SearchHistoryRepository,
  ) {}

  public async delete(): Promise<void> {
    if (await this.authenticationController.isSignedIn()) {
      await this.remoteSearchHistoryRepository.delete();
      await this.authenticationController.deleteAccount();
    } else {
      await this.localSearchHistoryRepository.delete();
    }
  }
}
