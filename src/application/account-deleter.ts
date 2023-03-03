import {
  type IAuthenticationController,
  type ISearchHistoryRepository,
} from "@/infrastructure/index.js";

export class AccountDeleter {
  constructor(
    private readonly authenticationController: IAuthenticationController,
    private readonly localSearchHistoryRepository: ISearchHistoryRepository,
    private readonly remoteSearchHistoryRepository: ISearchHistoryRepository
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
