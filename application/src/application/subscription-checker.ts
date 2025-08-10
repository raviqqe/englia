import type { CurrentUserRepository } from "~/infrastructure/current-user-repository.js";
import type { AuthenticationController } from "~/infrastructure.js";

export class SubscriptionChecker {
  private readonly authenticationController: AuthenticationController;
  private readonly currentUserRepository: CurrentUserRepository;

  public constructor(
    authenticationController: AuthenticationController,
    currentUserRepository: CurrentUserRepository,
  ) {
    this.authenticationController = authenticationController;
    this.currentUserRepository = currentUserRepository;
  }

  public async check(): Promise<boolean> {
    return (
      (await this.authenticationController.isSignedIn()) &&
      (await this.currentUserRepository.find()).subscribed
    );
  }
}
