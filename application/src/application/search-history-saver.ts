import type {
  AuthenticationController,
  SearchHistoryRepository,
} from "~/infrastructure.js";

export class SearchHistorySaver {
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

  async save(word: string): Promise<void> {
    const repository = (await this.#authenticationController.isSignedIn())
      ? this.#remoteSearchHistoryRepository
      : this.#localSearchHistoryRepository;

    await repository.create(word);
  }
}
