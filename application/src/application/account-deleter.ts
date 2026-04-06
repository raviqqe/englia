import type {
  AuthenticationController,
  SearchHistoryRepository,
} from "~/infrastructure.js";

export class AccountDeleter {
  readonly #authenticationController: AuthenticationController;
  readonly #localSearchHistoryRepository: SearchHistoryRepository;
  readonly #remoteSearchHistoryRepository: SearchHistoryRepository;

  constructor(
    authenticationController: AuthenticationController,
    localSearchHistoryRepository: SearchHistoryRepository,
    remoteSearchHistoryRepository: SearchHistoryRepository,
  ) {
    this.#authenticationController = authenticationController;
    this.#localSearchHistoryRepository = localSearchHistoryRepository;
    this.#remoteSearchHistoryRepository = remoteSearchHistoryRepository;
  }

  async delete(): Promise<void> {
    if (await this.#authenticationController.isSignedIn()) {
      await this.#remoteSearchHistoryRepository.delete();
      await this.#authenticationController.deleteAccount();
    } else {
      await this.#localSearchHistoryRepository.delete();
    }
  }
}
