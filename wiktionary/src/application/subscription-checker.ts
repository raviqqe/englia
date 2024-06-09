import { type CurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { type AuthenticationController } from "@/infrastructure.js";

export class SubscriptionChecker {
  constructor(
    private readonly authenticationController: AuthenticationController,
    private readonly currentUserRepository: CurrentUserRepository,
  ) {}

  public async check(): Promise<boolean> {
    return (
      (await this.authenticationController.isSignedIn()) &&
      (await this.currentUserRepository.find()).subscribed
    );
  }
}
